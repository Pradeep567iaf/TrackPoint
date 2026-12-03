from pathlib import Path

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.http import FileResponse, HttpResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from tracking.models import MovementReport
from tracking.rbac import user_can
from tracking.scoping import is_super_admin, zones_for
from tracking.services import build_daily_report, report_csv


def dashboard(request):
    return render(request, "tracking/react_dashboard.html")


@login_required
@require_POST
def generate_report_view(request):
    if not user_can(request.user, "reports.generate"):
        messages.error(request, "Your role is not allowed to generate reports.")
        return redirect("dashboard")
    report = build_daily_report(request.POST.get("date") or None, default="today")
    messages.success(request, f"Report for {report.report_date} is ready ({report.row_count} movements).")
    return redirect("dashboard")


@login_required
def download_report_view(request, pk):
    report = get_object_or_404(MovementReport, pk=pk)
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
