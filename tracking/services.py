import csv
import logging
import threading
from datetime import datetime, time, timedelta
from io import BytesIO, StringIO

from django.conf import settings
from django.core.files.base import ContentFile
from django.db import transaction
from django.db.models import F, Q
from django.utils import timezone
from django.utils.dateparse import parse_date
from openpyxl import Workbook

from tracking.models import Asset, Movement, MovementReport, Reader, ScanEvent
from tracking.realtime import notify_dashboard_update

logger = logging.getLogger("tracking")
_db_lock = threading.Lock()


def parse_ts(value):
    if value is None or value == "":
        return timezone.now()
    if isinstance(value, datetime):
        dt = value
    else:
        text = str(value).strip().replace("Z", "+00:00")
        dt = datetime.fromisoformat(text)
    if timezone.is_naive(dt):
        dt = timezone.make_aware(dt, timezone.utc)
    return dt


def ingest_scan(*, reader_id, tag_id, rssi, ts):
    ts = parse_ts(ts)
    tag_id = str(tag_id).strip()
    rssi_value = int(round(float(rssi)))
    with _db_lock:
        with transaction.atomic():
            reader = Reader.objects.select_related("zone").filter(reader_id=reader_id).first()
            if reader is None:
                logger.warning("scan ignored, unknown reader %s", reader_id)
                return {"status": "unknown_reader"}

            window = timedelta(seconds=settings.DEDUP_WINDOW_SECONDS)
            duplicate = ScanEvent.objects.filter(
                reader=reader,
                tag_id=tag_id,
                ts__gte=ts - window,
                ts__lte=ts + window,
            ).exists()
            if duplicate:
                logger.info("duplicate scan ignored %s at %s", tag_id, reader_id)
                return {"status": "duplicate"}

            asset = Asset.objects.filter(tag_id=tag_id, is_active=True).first()
            previous_zone_id = asset.last_zone_id if asset is not None else None
            event = ScanEvent.objects.create(
                reader=reader,
                asset=asset,
                tag_id=tag_id,
                zone=reader.zone,
                rssi=rssi_value,
                ts=ts,
            )
            movement = None
            if asset is not None and (asset.last_seen_at is None or ts >= asset.last_seen_at):
                if asset.last_zone_id and asset.last_zone_id != reader.zone_id:
                    movement = Movement.objects.create(
                        asset=asset,
                        from_zone_id=asset.last_zone_id,
                        to_zone=reader.zone,
                        moved_at=ts,
                        scan_event=event,
                    )
                    logger.info(
                        "movement %s %s -> %s",
                        tag_id,
                        movement.from_zone.code,
                        reader.zone.code,
                    )
                asset.last_zone = reader.zone
                asset.last_seen_at = ts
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
                    ]
                )
            transaction.on_commit(
                lambda: notify_dashboard_update(
                    zone_ids={reader.zone_id, previous_zone_id}
                )
            )
            return {
                "status": "created",
                "event_id": event.id,
                "movement_id": movement.id if movement else None,
            }


def ingest_heartbeat(*, reader_id, ts=None):
    ts = parse_ts(ts)
    with _db_lock:
        zone_id = Reader.objects.filter(reader_id=reader_id).values_list("zone_id", flat=True).first()
        updated = Reader.objects.filter(reader_id=reader_id).update(last_heartbeat=ts, is_online=True)
    if not updated:
        logger.warning("heartbeat ignored, unknown reader %s", reader_id)
        return {"status": "unknown_reader"}
    notify_dashboard_update(zone_ids={zone_id})
    return {"status": "ok"}


def mark_offline_readers():
    cutoff = timezone.now() - timedelta(seconds=settings.HEARTBEAT_TIMEOUT_SECONDS)
    with _db_lock:
        offline_query = Reader.objects.filter(
            Q(last_heartbeat__isnull=True) | Q(last_heartbeat__lt=cutoff),
            is_online=True,
        )
        online_query = Reader.objects.filter(last_heartbeat__gte=cutoff, is_online=False)
        zone_ids = set(offline_query.values_list("zone_id", flat=True))
        zone_ids.update(online_query.values_list("zone_id", flat=True))
        offline = offline_query.update(is_online=False)
        online = online_query.update(is_online=True)
    if offline or online:
        notify_dashboard_update(zone_ids=zone_ids)
    return offline


def flag_unseen_assets():
    cutoff = timezone.now() - timedelta(minutes=settings.UNSEEN_THRESHOLD_MINUTES)
    with _db_lock:
        unseen_query = Asset.objects.filter(
            Q(last_seen_at__isnull=True) | Q(last_seen_at__lt=cutoff),
            unseen_alert=False,
            is_active=True,
            is_checked_out=False,
        ).filter(
            Q(alert_acknowledged_at__isnull=True)
            | Q(last_seen_at__gt=F("alert_acknowledged_at"))
        )
        cleared_query = Asset.objects.filter(unseen_alert=True, is_active=True).filter(
            Q(is_checked_out=True) | Q(last_seen_at__gte=cutoff)
        )
        zone_ids = set(unseen_query.values_list("last_zone_id", flat=True))
        for last_zone_id, checked_out_zone_id in cleared_query.values_list(
            "last_zone_id", "checked_out_from_zone_id"
        ):
            zone_ids.update((last_zone_id, checked_out_zone_id))
        zone_ids.discard(None)
        unseen = unseen_query.update(unseen_alert=True)
        cleared = cleared_query.update(unseen_alert=False)
    if unseen or cleared:
        notify_dashboard_update(zone_ids=zone_ids)
    return unseen


def refresh_runtime_state():
    mark_offline_readers()
    flag_unseen_assets()


def _report_day(report_date, default):
    if report_date in (None, ""):
        today = timezone.localdate()
        return today - timedelta(days=1) if default == "yesterday" else today
    if hasattr(report_date, "year") and not isinstance(report_date, str):
        return report_date
    parsed = parse_date(str(report_date))
    if parsed is None:
        raise ValueError(f"Invalid report date: {report_date}")
    return parsed


def movements_for_day(day):
    start = timezone.make_aware(datetime.combine(day, time.min))
    end = start + timedelta(days=1)
    return (
        Movement.objects.filter(moved_at__gte=start, moved_at__lt=end)
        .select_related("asset", "from_zone", "to_zone")
        .order_by("moved_at")
    )


def build_daily_report(report_date=None, default="today"):
    day = _report_day(report_date, default)
    rows = list(movements_for_day(day))
    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Movements"
    sheet.append(["Moved at", "Asset", "Tag", "Category", "From zone", "To zone", "Assigned to"])
    for movement in rows:
        sheet.append(
            [
                timezone.localtime(movement.moved_at).strftime("%Y-%m-%d %H:%M:%S"),
                movement.asset.name,
                movement.asset.tag_id,
                movement.asset.get_category_display(),
                movement.from_zone.code,
                movement.to_zone.code,
                movement.asset.assigned_to,
            ]
        )
    buffer = BytesIO()
    workbook.save(buffer)
    report, _created = MovementReport.objects.get_or_create(report_date=day)
    filename = f"movements-{day.isoformat()}.xlsx"
    report.file.save(filename, ContentFile(buffer.getvalue()), save=False)
    report.row_count = len(rows)
    report.save()
    logger.info("movement report %s rows=%s", day, len(rows))
    return report


def report_csv(report, zones):
    day = report.report_date
    movements = movements_for_day(day)
    if zones is not None:
        movements = movements.filter(Q(from_zone__in=zones) | Q(to_zone__in=zones))
    buffer = StringIO()
    writer = csv.writer(buffer)
    writer.writerow(["Moved at", "Asset", "Tag", "Category", "From zone", "To zone", "Assigned to"])
    for movement in movements:
        writer.writerow(
            [
                timezone.localtime(movement.moved_at).strftime("%Y-%m-%d %H:%M:%S"),
                movement.asset.name,
                movement.asset.tag_id,
                movement.asset.get_category_display(),
                movement.from_zone.code,
                movement.to_zone.code,
                movement.asset.assigned_to,
            ]
        )
    return buffer.getvalue()
