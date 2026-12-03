import csv
import io
from pathlib import Path

import django_filters
from django.db import transaction
from django.db.models import Count, Q
from django.http import FileResponse, HttpResponse
from django.utils import timezone
from django.contrib.auth import update_session_auth_hash
from django.contrib.auth.hashers import check_password
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from tracking.auditing import record_audit, snapshot_object
from tracking.models import (
    Asset,
    AssetAction,
    AuditLog,
    Movement,
    MovementReport,
    PlantRole,
    Reader,
    User,
    Zone,
)
from tracking.permissions import (
    AssetAccess,
    AssetOperationAccess,
    CanDeactivateAssets,
    CanDownloadReports,
    CanGenerateReports,
    CanImportAssets,
    CanManageRoles,
    CanManageUsers,
    CanViewAlerts,
    CanViewAuditLog,
    CanViewReports,
    CanViewRoles,
    ReaderAccess,
    ZoneAccess,
)
from tracking.rbac import user_can
from tracking.realtime import notify_dashboard_update
from tracking.scoping import is_super_admin, visible_assets, zones_for
from tracking.serializers import (
    AssetCheckInSerializer,
    AssetSerializer,
    AuditLogSerializer,
    MovementReportSerializer,
    MovementSerializer,
    PasswordChangeSerializer,
    PlantRoleSerializer,
    ReaderManagementSerializer,
    ReaderSerializer,
    UserManagementSerializer,
    UserSerializer,
    ZoneManagementSerializer,
    ZoneSerializer,
)
from tracking.services import build_daily_report, report_csv


def notify_on_commit(zone_ids=(), plant_ids=()):
    zones = {zone_id for zone_id in zone_ids if zone_id is not None}
    plants = {plant_id for plant_id in plant_ids if plant_id is not None}
    transaction.on_commit(
        lambda: notify_dashboard_update(zone_ids=zones, plant_ids=plants)
    )


class AssetFilter(django_filters.FilterSet):
    zone = django_filters.CharFilter(field_name="last_zone__code", lookup_expr="iexact")
    category = django_filters.CharFilter(lookup_expr="iexact")
    assigned_to = django_filters.CharFilter(lookup_expr="icontains")
    active = django_filters.BooleanFilter(field_name="is_active")

    class Meta:
        model = Asset
        fields = ["zone", "category", "assigned_to", "unseen_alert", "active"]


class AssetViewSet(viewsets.ModelViewSet):
    serializer_class = AssetSerializer
    permission_classes = [AssetAccess]
    filterset_class = AssetFilter
    search_fields = ["name", "tag_id", "assigned_to", "category"]
    ordering_fields = ["name", "tag_id", "last_seen_at", "category"]

    def get_queryset(self):
        queryset = visible_assets(self.request.user)
        if not (
            user_can(self.request.user, "assets.view_inactive")
            and self.request.query_params.get("include_inactive") == "true"
        ):
            queryset = queryset.filter(is_active=True)
        return queryset

    def _validate_asset_zone(self, serializer):
        user = self.request.user
        if is_super_admin(user):
            return

        instance = serializer.instance
        if instance and instance.is_checked_out:
            if "last_zone" in serializer.validated_data:
                raise ValidationError(
                    {"last_zone_id": "Use manual check-in to change a checked-out asset's zone."}
                )
            if not zones_for(user).filter(pk=instance.checked_out_from_zone_id).exists():
                raise ValidationError({"last_zone_id": "Asset must belong to your authorized scope."})
            return

        zone = serializer.validated_data.get(
            "last_zone",
            instance.last_zone if instance else None,
        )
        if zone is None or not zones_for(user).filter(pk=zone.pk).exists():
            raise ValidationError({"last_zone_id": "Choose a zone in your authorized scope."})

    def perform_create(self, serializer):
        self._validate_asset_zone(serializer)
        asset = serializer.save()
        record_audit(request=self.request, action="asset.created", obj=asset, before=None)
        notify_on_commit((asset.last_zone_id, asset.checked_out_from_zone_id))

    def perform_update(self, serializer):
        self._validate_asset_zone(serializer)
        before = snapshot_object(serializer.instance)
        previous_zone = serializer.instance.last_zone
        with transaction.atomic():
            asset = serializer.save()
            if (
                self.request.user.role == self.request.user.Role.ZONE_MANAGER
                and previous_zone
                and asset.last_zone_id != previous_zone.pk
            ):
                Movement.objects.create(
                    asset=asset,
                    from_zone=previous_zone,
                    to_zone=asset.last_zone,
                    moved_at=timezone.now(),
                )
            record_audit(request=self.request, action="asset.updated", obj=asset, before=before)
            notify_on_commit(
                (previous_zone.pk if previous_zone else None, asset.last_zone_id, asset.checked_out_from_zone_id)
            )

    def perform_destroy(self, instance):
        record_audit(
            request=self.request,
            action="asset.deleted",
            obj=instance,
            before=snapshot_object(instance),
            after=None,
        )
        super().perform_destroy(instance)
        notify_on_commit((instance.last_zone_id, instance.checked_out_from_zone_id))

    @action(
        detail=True,
        methods=["post"],
        permission_classes=[AssetOperationAccess],
        url_path="check-in",
    )
    def check_in(self, request, pk=None):
        asset = self.get_object()
        serializer = AssetCheckInSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        zone = serializer.validated_data["zone"]
        if not zones_for(request.user).filter(pk=zone.pk).exists():
            raise ValidationError({"zone_id": "You can only check assets into your assigned zones."})

        now = timezone.now()
        with transaction.atomic():
            before = snapshot_object(asset)
            previous_zone = asset.last_zone
            if previous_zone and previous_zone.pk != zone.pk:
                Movement.objects.create(
                    asset=asset,
                    from_zone=previous_zone,
                    to_zone=zone,
                    moved_at=now,
                )
            asset.last_zone = zone
            asset.last_seen_at = now
            asset.unseen_alert = False
            asset.alert_acknowledged_at = None
            asset.is_checked_out = False
            asset.checked_out_from_zone = None
            asset.save(
                update_fields=[
                    "last_zone",
                    "last_seen_at",
                    "unseen_alert",
                    "alert_acknowledged_at",
                    "is_checked_out",
                    "checked_out_from_zone",
                    "updated_at",
                ]
            )
            AssetAction.objects.create(
                asset=asset,
                action=AssetAction.Type.CHECK_IN,
                zone=zone,
                actor=request.user,
            )
            record_audit(
                request=request,
                action="asset.checked_in",
                obj=asset,
                zone=zone,
                before=before,
            )
            notify_on_commit(
                (previous_zone.pk if previous_zone else None, zone.pk, asset.checked_out_from_zone_id)
            )
        return Response(AssetSerializer(asset).data)

    @action(
        detail=True,
        methods=["post"],
        permission_classes=[AssetOperationAccess],
        url_path="check-out",
    )
    def check_out(self, request, pk=None):
        asset = self.get_object()
        if asset.is_checked_out or asset.last_zone is None:
            raise ValidationError({"detail": "This asset is already checked out."})

        now = timezone.now()
        checkout_zone = asset.last_zone
        with transaction.atomic():
            before = snapshot_object(asset)
            asset.last_zone = None
            asset.last_seen_at = now
            asset.unseen_alert = False
            asset.alert_acknowledged_at = None
            asset.is_checked_out = True
            asset.checked_out_from_zone = checkout_zone
            asset.save(
                update_fields=[
                    "last_zone",
                    "last_seen_at",
                    "unseen_alert",
                    "alert_acknowledged_at",
                    "is_checked_out",
                    "checked_out_from_zone",
                    "updated_at",
                ]
            )
            AssetAction.objects.create(
                asset=asset,
                action=AssetAction.Type.CHECK_OUT,
                zone=checkout_zone,
                actor=request.user,
            )
            record_audit(
                request=request,
                action="asset.checked_out",
                obj=asset,
                zone=checkout_zone,
                before=before,
            )
            notify_on_commit((checkout_zone.pk,))
        return Response(AssetSerializer(asset).data)

    @action(
        detail=True,
        methods=["post"],
        permission_classes=[AssetOperationAccess],
        url_path="acknowledge-alert",
    )
    def acknowledge_alert(self, request, pk=None):
        asset = self.get_object()
        if not asset.unseen_alert:
            raise ValidationError({"detail": "This asset has no active unseen alert."})

        now = timezone.now()
        with transaction.atomic():
            before = snapshot_object(asset)
            asset.unseen_alert = False
            asset.alert_acknowledged_at = now
            asset.save(update_fields=["unseen_alert", "alert_acknowledged_at", "updated_at"])
            AssetAction.objects.create(
                asset=asset,
                action=AssetAction.Type.ALERT_ACKNOWLEDGED,
                zone=asset.last_zone,
                actor=request.user,
            )
            record_audit(
                request=request,
                action="alert.acknowledged",
                obj=asset,
                before=before,
            )
            notify_on_commit((asset.last_zone_id, asset.checked_out_from_zone_id))
        return Response(AssetSerializer(asset).data)

    @action(
        detail=False,
        methods=["post"],
        permission_classes=[CanImportAssets],
        parser_classes=[MultiPartParser, FormParser],
        url_path="import",
    )
    def import_csv(self, request):
        upload = request.FILES.get("file")
        if upload is None:
            raise ValidationError({"file": "Upload a CSV file using the 'file' field."})
        if upload.size > 5 * 1024 * 1024:
            raise ValidationError({"file": "CSV files must be 5 MB or smaller."})
        try:
            content = upload.read().decode("utf-8-sig")
        except UnicodeDecodeError as exc:
            raise ValidationError({"file": "CSV must use UTF-8 encoding."}) from exc

        reader = csv.DictReader(io.StringIO(content))
        headers = [header.strip().lower() for header in (reader.fieldnames or []) if header]
        required_headers = {"name", "tag_id", "category"}
        if not required_headers.issubset(headers):
            missing = sorted(required_headers - set(headers))
            raise ValidationError({"file": f"Missing required CSV columns: {', '.join(missing)}."})
        if len(headers) != len(set(headers)):
            raise ValidationError({"file": "CSV column names must be unique."})

        zones = {zone.code.lower(): zone for zone in zones_for(request.user)}
        seen_tags = set()
        serializers = []
        errors = []
        for row_number, raw_row in enumerate(reader, start=2):
            if row_number > 5002:
                errors.append({"row": row_number, "errors": "A CSV can contain at most 5,000 assets."})
                break
            row = {
                (key or "").strip().lower(): (value or "").strip()
                for key, value in raw_row.items()
            }
            if not any(row.values()):
                continue
            tag_id = row.get("tag_id", "")
            if tag_id in seen_tags:
                errors.append({"row": row_number, "errors": {"tag_id": ["Duplicate tag in CSV."]}})
                continue
            seen_tags.add(tag_id)
            if Asset.objects.filter(tag_id=tag_id).exists():
                errors.append({"row": row_number, "errors": {"tag_id": ["This tag already exists."]}})
                continue
            data = {
                "name": row.get("name", ""),
                "tag_id": tag_id,
                "category": row.get("category", ""),
                "assigned_to": row.get("assigned_to", ""),
            }
            zone_code = row.get("zone", "").lower()
            if zone_code:
                zone = zones.get(zone_code)
                if zone is None:
                    errors.append(
                        {"row": row_number, "errors": {"zone": ["Choose a zone in your authorized scope."]}}
                    )
                    continue
                data["last_zone_id"] = zone.pk
            elif not is_super_admin(request.user):
                errors.append(
                    {"row": row_number, "errors": {"zone": ["A zone in your authorized scope is required."]}}
                )
                continue
            serializer = AssetSerializer(data=data)
            if serializer.is_valid():
                serializers.append(serializer)
            else:
                errors.append({"row": row_number, "errors": serializer.errors})

        if errors:
            raise ValidationError({"rows": errors})
        if not serializers:
            raise ValidationError({"file": "CSV contains no asset rows."})

        with transaction.atomic():
            assets = [serializer.save() for serializer in serializers]
            for asset in assets:
                record_audit(request=request, action="asset.imported", obj=asset, before=None)
            notify_on_commit(
                zone_ids=(
                    zone_id
                    for asset in assets
                    for zone_id in (asset.last_zone_id, asset.checked_out_from_zone_id)
                )
            )
        return Response(
            {"created": len(assets), "assets": AssetSerializer(assets, many=True).data},
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=["post"], permission_classes=[CanDeactivateAssets])
    def deactivate(self, request, pk=None):
        asset = self.get_object()
        before = snapshot_object(asset)
        asset.is_active = False
        asset.save(update_fields=["is_active", "updated_at"])
        record_audit(request=request, action="asset.deactivated", obj=asset, before=before)
        notify_on_commit((asset.last_zone_id, asset.checked_out_from_zone_id))
        return Response(AssetSerializer(asset).data)

    @action(detail=True, methods=["get"])
    def movements(self, request, pk=None):
        asset = self.get_object()
        queryset = asset.movements.select_related("asset", "from_zone", "to_zone").order_by("-moved_at")
        if not is_super_admin(request.user):
            scope = zones_for(request.user)
            queryset = queryset.filter(Q(from_zone__in=scope) | Q(to_zone__in=scope))
        page = self.paginate_queryset(queryset)
        serializer = MovementSerializer(page if page is not None else queryset, many=True)
        if page is not None:
            return self.get_paginated_response(serializer.data)
        return Response(serializer.data)


class ZoneViewSet(viewsets.ModelViewSet):
    serializer_class = ZoneSerializer
    lookup_field = "code"
    permission_classes = [ZoneAccess]

    def get_queryset(self):
        return zones_for(self.request.user)

    def get_serializer_class(self):
        if self.action in {"create", "update", "partial_update"}:
            return ZoneManagementSerializer
        return ZoneSerializer

    def perform_create(self, serializer):
        zone = serializer.save()
        record_audit(request=self.request, action="zone.created", obj=zone, zone=zone, before=None)
        notify_on_commit((zone.pk,), (zone.plant_id,))

    def perform_update(self, serializer):
        before = snapshot_object(serializer.instance)
        zone = serializer.save()
        record_audit(request=self.request, action="zone.updated", obj=zone, zone=zone, before=before)
        notify_on_commit((zone.pk,), (before["plant"], zone.plant_id))

    def perform_destroy(self, instance):
        record_audit(
            request=self.request,
            action="zone.deleted",
            obj=instance,
            zone=instance,
            before=snapshot_object(instance),
            after=None,
        )
        old_plant_id = instance.plant_id
        zone_id = instance.pk
        super().perform_destroy(instance)
        notify_on_commit((zone_id,), (old_plant_id,))

    @action(detail=False, methods=["get"])
    def summary(self, request):
        zones = self.get_queryset().annotate(
            asset_count=Count("assets", filter=Q(assets__is_active=True), distinct=True),
            reader_count=Count("readers", distinct=True),
        )
        payload = []
        for zone in zones:
            readers = list(zone.readers.all())
            payload.append(
                {
                    "id": zone.id,
                    "code": zone.code,
                    "name": zone.name,
                    "asset_count": zone.asset_count,
                    "reader_count": zone.reader_count,
                    "readers_online": sum(reader.compute_online() for reader in readers),
                    "assets": list(
                        Asset.objects.filter(last_zone=zone, is_active=True)
                        .order_by("name")
                        .values("id", "name", "tag_id")[:5]
                    ),
                }
            )
        return Response(payload)


class AlertViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    serializer_class = AssetSerializer
    permission_classes = [CanViewAlerts]

    def get_queryset(self):
        return visible_assets(self.request.user).filter(unseen_alert=True, is_active=True)


class ReaderViewSet(viewsets.ModelViewSet):
    serializer_class = ReaderSerializer
    lookup_field = "reader_id"
    permission_classes = [ReaderAccess]

    def get_queryset(self):
        queryset = Reader.objects.select_related("zone").filter(zone__in=zones_for(self.request.user))
        zone = self.request.query_params.get("zone")
        if zone:
            queryset = queryset.filter(zone__code__iexact=zone)
        status_filter = self.request.query_params.get("status")
        if status_filter == "online":
            queryset = queryset.filter(is_online=True)
        elif status_filter == "offline":
            queryset = queryset.filter(is_online=False)
        return queryset

    def get_serializer_class(self):
        if self.action in {"create", "update", "partial_update"}:
            return ReaderManagementSerializer
        return ReaderSerializer

    def perform_create(self, serializer):
        reader = serializer.save()
        record_audit(request=self.request, action="reader.created", obj=reader, before=None)
        notify_on_commit((reader.zone_id,))

    def perform_update(self, serializer):
        before = snapshot_object(serializer.instance)
        reader = serializer.save()
        record_audit(request=self.request, action="reader.updated", obj=reader, before=before)
        notify_on_commit((before["zone"], reader.zone_id))

    def perform_destroy(self, instance):
        record_audit(
            request=self.request,
            action="reader.deleted",
            obj=instance,
            before=snapshot_object(instance),
            after=None,
        )
        zone_id = instance.zone_id
        super().perform_destroy(instance)
        notify_on_commit((zone_id,))


class MovementReportViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    serializer_class = MovementReportSerializer
    queryset = MovementReport.objects.all()
    permission_classes = [CanViewReports]

    def get_permissions(self):
        if getattr(self, "action", None) == "generate":
            return [CanGenerateReports()]
        if getattr(self, "action", None) == "download":
            return [CanDownloadReports()]
        return super().get_permissions()

    @action(detail=False, methods=["post"], permission_classes=[CanGenerateReports])
    def generate(self, request):
        try:
            report = build_daily_report(request.data.get("date"), default="today")
        except ValueError as exc:
            raise ValidationError({"date": str(exc)}) from exc
        return Response(MovementReportSerializer(report).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["get"], permission_classes=[CanDownloadReports])
    def download(self, request, pk=None):
        report = self.get_object()
        if is_super_admin(request.user):
            return FileResponse(
                report.file.open("rb"),
                as_attachment=True,
                filename=Path(report.file.name).name,
            )
        content = report_csv(report, zones_for(request.user))
        response = HttpResponse(content, content_type="text/csv")
        response["Content-Disposition"] = f'attachment; filename="movements-{report.report_date}.csv"'
        return response


class UserViewSet(viewsets.ModelViewSet):
    serializer_class = UserManagementSerializer
    permission_classes = [CanManageUsers]

    def get_queryset(self):
        if is_super_admin(self.request.user):
            return User.objects.all()
        if self.request.user.plant_id is None:
            return User.objects.none()
        return User.objects.filter(plant_id=self.request.user.plant_id).exclude(
            role=User.Role.SUPER_ADMIN
        ).order_by("username")

    def perform_create(self, serializer):
        user = serializer.save()
        record_audit(request=self.request, action="user.created", obj=user, before=None)

    def perform_update(self, serializer):
        before = snapshot_object(serializer.instance)
        user = serializer.save()
        if before["role"] != user.role or before["custom_role"] != user.custom_role_id:
            action = "user.role_changed"
        elif before["custom_role_permissions"] != list(user.custom_role.permissions if user.custom_role_id else []):
            action = "user.permissions_changed"
        elif before["zones"] != list(user.zones.order_by("code").values_list("code", flat=True)):
            action = "user.zone_assignments_changed"
        else:
            action = "user.updated"
        record_audit(request=self.request, action=action, obj=user, before=before)

    def perform_destroy(self, instance):
        record_audit(
            request=self.request,
            action="user.deleted",
            obj=instance,
            before=snapshot_object(instance),
            after=None,
        )
        super().perform_destroy(instance)

    @action(detail=True, methods=["post"], url_path="force-password-reset")
    def force_password_reset(self, request, pk=None):
        user = self.get_object()
        before = snapshot_object(user)
        user.must_reset_password = True
        user.save(update_fields=["must_reset_password"])
        record_audit(
            request=request,
            action="user.password_reset_required",
            obj=user,
            before=before,
        )
        return Response(UserManagementSerializer(user).data)

    @action(detail=True, methods=["post"])
    def unlock(self, request, pk=None):
        user = self.get_object()
        if not user.is_locked:
            raise ValidationError({"detail": "This account is not locked."})
        before = snapshot_object(user)
        user.is_locked = False
        user.failed_login_attempts = 0
        user.is_active = True
        user.save(update_fields=["is_locked", "failed_login_attempts", "is_active"])
        record_audit(request=request, action="user.unlocked", obj=user, before=before)
        return Response(UserManagementSerializer(user).data)

class PlantRoleViewSet(viewsets.ModelViewSet):
    serializer_class = PlantRoleSerializer
    permission_classes = [CanManageRoles]

    def get_permissions(self):
        if getattr(self, "action", None) in {"list", "retrieve"}:
            return [CanViewRoles()]
        return [CanManageRoles()]

    def get_queryset(self):
        if is_super_admin(self.request.user):
            return PlantRole.objects.select_related("plant")
        if self.request.user.plant_id is None:
            return PlantRole.objects.none()
        return PlantRole.objects.filter(plant_id=self.request.user.plant_id)

    def perform_create(self, serializer):
        role = serializer.save()
        record_audit(request=self.request, action="role.created", obj=role, before=None)

    def perform_update(self, serializer):
        before = snapshot_object(serializer.instance)
        role = serializer.save()
        permissions_changed = before["permissions"] != role.permissions
        record_audit(
            request=self.request,
            action="role.permissions_changed" if permissions_changed else "role.updated",
            obj=role,
            before=before,
        )

    def perform_destroy(self, instance):
        if instance.users.exists():
            raise ValidationError({"detail": "Remove this role from users before deleting it."})
        record_audit(
            request=self.request,
            action="role.deleted",
            obj=instance,
            before=snapshot_object(instance),
            after=None,
        )
        super().perform_destroy(instance)


class AuditLogFilter(django_filters.FilterSet):
    created_after = django_filters.DateFilter(field_name="created_at", lookup_expr="date__gte")
    created_before = django_filters.DateFilter(field_name="created_at", lookup_expr="date__lte")

    class Meta:
        model = AuditLog
        fields = ["action", "object_type", "actor__username", "zone__code"]


class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AuditLogSerializer
    permission_classes = [CanViewAuditLog]
    filterset_class = AuditLogFilter

    def get_queryset(self):
        queryset = AuditLog.objects.select_related("plant", "zone", "actor")
        if is_super_admin(self.request.user):
            return queryset
        return queryset.filter(plant_id=self.request.user.plant_id)


class MeView(mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def list(self, request):
        return Response(UserSerializer(request.user).data)


class PasswordChangeView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = PasswordChangeSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        user = request.user
        if not user.must_reset_password and not check_password(
            serializer.validated_data.get("current_password", ""),
            user.password,
        ):
            raise ValidationError({"current_password": "Current password is incorrect."})
        before = snapshot_object(user)
        user.set_password(serializer.validated_data["new_password"])
        user.must_reset_password = False
        user.save(update_fields=["password", "must_reset_password"])
        update_session_auth_hash(request, user)
        record_audit(
            request=request,
            action="user.password_changed",
            obj=user,
            before=before,
        )
        return Response(UserSerializer(user).data)
