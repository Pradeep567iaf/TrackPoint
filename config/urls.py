from django.contrib import admin
from django.urls import include, path
from django.views.generic import RedirectView
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from tracking.serializers import TokenObtainPairWithRoleSerializer

urlpatterns = [
    path("", RedirectView.as_view(pattern_name="dashboard", permanent=False)),
    path("admin/", admin.site.urls),
    path(
        "api/auth/token/",
        TokenObtainPairView.as_view(
            serializer_class=TokenObtainPairWithRoleSerializer,
            permission_classes=[AllowAny],
        ),
        name="token_obtain_pair",
    ),
    path(
        "api/auth/token/refresh/",
        TokenRefreshView.as_view(permission_classes=[AllowAny]),
        name="token_refresh",
    ),
    path("api/", include("tracking.urls")),
    path("", include("tracking.dashboard_urls")),
]
