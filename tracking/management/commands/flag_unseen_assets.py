from django.core.management.base import BaseCommand

from tracking.services import flag_unseen_assets


class Command(BaseCommand):
    help = "Flag assets that have not been seen within the configured window."

    def handle(self, *args, **options):
        count = flag_unseen_assets()
        self.stdout.write(f"Assets flagged unseen: {count}")
