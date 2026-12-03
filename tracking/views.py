import csv
import io
from pathlib import Path

import django_filters
from django.db import transaction
from django.db.models import Count, Q
from django.http import FileResponse, HttpResponse
from django.utils import timezone
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response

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
    PlantRoleSerializer,
    ReaderManagementSerializer,
    ReaderSerializer,
    UserManagementSerializer,
    UserSerializer,
    ZoneManagementSerializer,
    ZoneSerializer,
)
from tracking.services import build_daily_report, report_csv


def record_audit(request, action, obj, zone=None, details=None):
    zone = zone or getattr(obj, "zone", None) or getattr(obj, "last_zone", None)
    plant = getattr(obj, "plant", None) or (zone.plant if zone else None)
    AuditLog.objects.create(
        plant=plant or getattr(request.user, "plant", None),
        zone=zone,
        actor=request.user,
        action=action,
        object_type=obj.__class__.__name__,
        object_id=str(obj.pk),
        details=details or {},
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
        record_audit(self.request, "asset.created", asset)
        transaction.on_commit(notify_dashboard_update)

    def perform_update(self, serializer):
        self._validate_asset_zone(serializer)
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
            record_audit(self.request, "asset.updated", asset)
            transaction.on_commit(notify_dashboard_update)

    def perform_destroy(self, instance):
        record_audit(self.request, "asset.deleted", instance)
        super().perform_destroy(instance)
        transaction.on_commit(notify_dashboard_update)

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
            record_audit(request, "asset.checked_in", asset, zone=zone)
            transaction.on_commit(notify_dashboard_update)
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
            record_audit(request, "asset.checked_out", asset, zone=checkout_zone)
            transaction.on_commit(notify_dashboard_update)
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
            asset.unseen_alert = False
            asset.alert_acknowledged_at = now
            asset.save(update_fields=["unseen_alert", "alert_acknowledged_at", "updated_at"])
            AssetAction.objects.create(
                asset=asset,
                action=AssetAction.Type.ALERT_ACKNOWLEDGED,
                zone=asset.last_zone,
                actor=request.user,
            )
            record_audit(request, "alert.acknowledged", asset)
            transaction.on_commit(notify_dashboard_update)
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
                record_audit(request, "asset.imported", asset)
            transaction.on_commit(notify_dashboard_update)
        return Response(
            {"created": len(assets), "assets": AssetSerializer(assets, many=True).data},
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=["post"], permission_classes=[CanDeactivateAssets])
    def deactivate(self, request, pk=None):
        asset = self.get_object()
        asset.is_active = False
        asset.save(update_fields=["is_active", "updated_at"])
        record_audit(request, "asset.deactivated", asset)
        transaction.on_commit(notify_dashboard_update)
        return Response(AssetSerializer(asset).data)

    @action(detail=True, methods=["get"])
    def movements(self, request, pk=None):
        asset = self.get_object()
        queryset = asset.movements.select_related("asset", "from_zone", "to_zone").order_by("-moved_at")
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
        record_audit(self.request, "zone.created", zone)

    def perform_update(self, serializer):
        zone = serializer.save()
        record_audit(self.request, "zone.updated", zone)

    def perform_destroy(self, instance):
        record_audit(self.request, "zone.deleted", instance)
        super().perform_destroy(instance)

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
        record_audit(self.request, "reader.created", reader)

    def perform_update(self, serializer):
        reader = serializer.save()
        record_audit(self.request, "reader.updated", reader)

    def perform_destroy(self, instance):
        record_audit(self.request, "reader.deleted", instance)
        super().perform_destroy(instance)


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
        record_audit(self.request, "user.created", user)

    def perform_update(self, serializer):
        user = serializer.save()
        record_audit(self.request, "user.updated", user)

    def perform_destroy(self, instance):
        record_audit(self.request, "user.deleted", instance)
        super().perform_destroy(instance)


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
        record_audit(self.request, "role.created", role)

    def perform_update(self, serializer):
        role = serializer.save()
        record_audit(self.request, "role.updated", role)

    def perform_destroy(self, instance):
        if instance.users.exists():
            raise ValidationError({"detail": "Remove this role from users before deleting it."})
        record_audit(self.request, "role.deleted", instance)
        super().perform_destroy(instance)


class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AuditLogSerializer
    permission_classes = [CanViewAuditLog]

    def get_queryset(self):
        queryset = AuditLog.objects.select_related("plant", "zone", "actor")
        if is_super_admin(self.request.user):
            return queryset
        return queryset.filter(plant_id=self.request.user.plant_id)


class MeView(mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    serializer_class = UserSerializer

    def list(self, request):
        return Response(UserSerializer(request.user).data)
