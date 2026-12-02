from django.urls import include, path
from rest_framework.routers import DefaultRouter

from tracking.views import AssetViewSet, MeView, MovementReportViewSet, ReaderViewSet, ZoneViewSet

router = DefaultRouter()
router.register("assets", AssetViewSet, basename="asset")
router.register("zones", ZoneViewSet, basename="zone")
router.register("readers", ReaderViewSet, basename="reader")
router.register("reports", MovementReportViewSet, basename="report")

urlpatterns = [
    path("me/", MeView.as_view({"get": "list"}), name="me"),
    path("", include(router.urls)),
]
