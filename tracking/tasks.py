from celery import shared_task


@shared_task
def mark_offline_readers():
    from tracking.services import mark_offline_readers as refresh

    return refresh()


@shared_task
def flag_unseen_assets():
    from tracking.services import flag_unseen_assets as refresh

    return refresh()


@shared_task
def generate_daily_movement_report():
    from tracking.services import build_daily_report

    report = build_daily_report(default="yesterday")
    return report.id
