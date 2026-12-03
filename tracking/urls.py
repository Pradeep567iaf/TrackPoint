from django.urls import include, path
from rest_framework.routers import DefaultRouter

from tracking.auth_views import csrf_token, session_login, session_logout
from tracking.views import (
    AssetViewSet,
    AuditLogViewSet,
    MeView,
    MovementReportViewSet,
    PlantRoleViewSet,
    ReaderViewSet,
    UserViewSet,
    ZoneViewSet,
)

router = DefaultRouter()
router.register("assets", AssetViewSet, basename="asset")
router.register("zones", ZoneViewSet, basename="zone")
router.register("readers", ReaderViewSet, basename="reader")
router.register("reports", MovementReportViewSet, basename="report")
router.register("users", UserViewSet, basename="user")
router.register("roles", PlantRoleViewSet, basename="plant-role")
router.register("audit-logs", AuditLogViewSet, basename="audit-log")

urlpatterns = [
    path("auth/csrf/", csrf_token, name="csrf_token"),
    path("auth/login/", session_login, name="session_login"),
    path("auth/logout/", session_logout, name="session_logout"),
    path("me/", MeView.as_view({"get": "list"}), name="me"),
    path("", include(router.urls)),
]
