from django.contrib.auth.views import LoginView, LogoutView
from django.urls import path

from tracking.dashboard import dashboard, download_report_view, generate_report_view

urlpatterns = [
    path("accounts/login/", LoginView.as_view(template_name="registration/login.html"), name="login"),
    path("accounts/logout/", LogoutView.as_view(), name="logout"),
    path("dashboard/", dashboard, name="dashboard"),
    path("dashboard/reports/generate/", generate_report_view, name="report_generate"),
    path("dashboard/reports/<int:pk>/download/", download_report_view, name="report_download"),
]
