from pathlib import Path

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.db.models import Count
from django.http import FileResponse, HttpResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from tracking.models import Movement, MovementReport, Reader
from tracking.scoping import is_admin, visible_assets, zones_for
from tracking.services import build_daily_report, refresh_runtime_state, report_csv


@login_required
def dashboard(request):
    refresh_runtime_state()
    zones = zones_for(request.user)
    summary = []
    for zone in zones.annotate(asset_count=Count("assets", distinct=True)):
        summary.append(
            {
                "zone": zone,
                "asset_count": zone.asset_count,
                "online": zone.readers.filter(is_online=True).count(),
                "readers": zone.readers.count(),
            }
        )
    context = {
        "summary": summary,
        "readers": Reader.objects.select_related("zone").filter(zone__in=zones),
        "unseen": visible_assets(request.user).filter(unseen_alert=True),
        "movements": (
            Movement.objects.select_related("asset", "from_zone", "to_zone")
            .filter(asset__in=visible_assets(request.user))
            .order_by("-moved_at")[:20]
        ),
        "reports": MovementReport.objects.all()[:14],
        "is_admin": is_admin(request.user),
        "asset_count": visible_assets(request.user).count(),
    }
    return render(request, "tracking/dashboard.html", context)


@login_required
@require_POST
def generate_report_view(request):
    if not is_admin(request.user):
        messages.error(request, "Only an admin can generate the full daily report.")
        return redirect("dashboard")
    report = build_daily_report(request.POST.get("date") or None, default="today")
    messages.success(request, f"Report for {report.report_date} is ready ({report.row_count} movements).")
    return redirect("dashboard")


@login_required
def download_report_view(request, pk):
    report = get_object_or_404(MovementReport, pk=pk)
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
