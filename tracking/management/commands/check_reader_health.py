from django.core.management.base import BaseCommand

from tracking.services import mark_offline_readers


class Command(BaseCommand):
    help = "Mark readers offline when their last heartbeat is older than 90 seconds."

    def handle(self, *args, **options):
        count = mark_offline_readers()
        self.stdout.write(f"Readers marked offline: {count}")
