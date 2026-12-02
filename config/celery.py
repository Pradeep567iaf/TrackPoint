import os

from celery import Celery
from celery.schedules import crontab

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

app = Celery("config")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.conf.beat_schedule = {
    "daily-movement-report": {
        "task": "tracking.tasks.generate_daily_movement_report",
        "schedule": crontab(hour=0, minute=10),
    },
    "reader-health": {
        "task": "tracking.tasks.mark_offline_readers",
        "schedule": 30.0,
    },
    "unseen-assets": {
        "task": "tracking.tasks.flag_unseen_assets",
        "schedule": 60.0,
    },
}
app.autodiscover_tasks()
