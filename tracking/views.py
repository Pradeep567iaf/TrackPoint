from pathlib import Path

import django_filters
from django.db.models import Count
from django.http import FileResponse, HttpResponse
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from tracking.models import Asset, Movement, MovementReport, Reader, Zone
from tracking.permissions import AssetAccess, IsAdmin
from tracking.scoping import is_admin, visible_assets, zones_for
from tracking.serializers import (
    AssetSerializer,
    MovementReportSerializer,
    MovementSerializer,
    ReaderSerializer,
    UserSerializer,
    ZoneSerializer,
)
from tracking.services import build_daily_report, report_csv


class AssetFilter(django_filters.FilterSet):
    zone = django_filters.CharFilter(field_name="last_zone__code", lookup_expr="iexact")
    category = django_filters.CharFilter(lookup_expr="iexact")
    assigned_to = django_filters.CharFilter(lookup_expr="icontains")

    class Meta:
        model = Asset
        fields = ["zone", "category", "assigned_to", "unseen_alert"]


class AssetViewSet(viewsets.ModelViewSet):
    serializer_class = AssetSerializer
    permission_classes = [AssetAccess]
    filterset_class = AssetFilter
    search_fields = ["name", "tag_id", "assigned_to", "category"]
    ordering_fields = ["name", "tag_id", "last_seen_at", "category"]

    def get_queryset(self):
        return visible_assets(self.request.user)

    @action(detail=True, methods=["get"])
    def movements(self, request, pk=None):
        asset = self.get_object()
        queryset = asset.movements.select_related("asset", "from_zone", "to_zone").order_by("-moved_at")
        page = self.paginate_queryset(queryset)
        serializer = MovementSerializer(page if page is not None else queryset, many=True)
        if page is not None:
            return self.get_paginated_response(serializer.data)
        return Response(serializer.data)


class ZoneViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    serializer_class = ZoneSerializer
    lookup_field = "code"

    def get_queryset(self):
        return zones_for(self.request.user)

    @action(detail=False, methods=["get"])
    def summary(self, request):
        zones = self.get_queryset().annotate(
            asset_count=Count("assets", distinct=True),
            reader_count=Count("readers", distinct=True),
        )
        payload = []
        for zone in zones:
            payload.append(
                {
                    "id": zone.id,
                    "code": zone.code,
                    "name": zone.name,
                    "asset_count": zone.asset_count,
                    "reader_count": zone.reader_count,
                    "readers_online": zone.readers.filter(is_online=True).count(),
                }
            )
        return Response(payload)


class ReaderViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    serializer_class = ReaderSerializer
    lookup_field = "reader_id"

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


class MovementReportViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    serializer_class = MovementReportSerializer
    queryset = MovementReport.objects.all()

    @action(detail=False, methods=["post"], permission_classes=[IsAdmin])
    def generate(self, request):
        try:
            report = build_daily_report(request.data.get("date"), default="today")
        except ValueError as exc:
            raise ValidationError({"date": str(exc)}) from exc
        return Response(MovementReportSerializer(report).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["get"])
    def download(self, request, pk=None):
        report = self.get_object()
        if is_admin(request.user):
            return FileResponse(
                report.file.open("rb"),
                as_attachment=True,
                filename=Path(report.file.name).name,
            )
        content = report_csv(report, zones_for(request.user))
        response = HttpResponse(content, content_type="text/csv")
        response["Content-Disposition"] = f'attachment; filename="movements-{report.report_date}.csv"'
        return response


class MeView(mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    serializer_class = UserSerializer

    def list(self, request):
        return Response(UserSerializer(request.user).data)
