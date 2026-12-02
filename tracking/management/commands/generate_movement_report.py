from django.core.management.base import BaseCommand

from tracking.services import build_daily_report


class Command(BaseCommand):
    help = "Build the daily movement workbook (Excel)."

    def add_arguments(self, parser):
        parser.add_argument("--date", default="", help="YYYY-MM-DD. Defaults to today.")
        parser.add_argument("--yesterday", action="store_true", help="Report on yesterday instead of today.")

    def handle(self, *args, **options):
        default = "yesterday" if options["yesterday"] else "today"
        report = build_daily_report(options["date"] or None, default=default)
        self.stdout.write(self.style.SUCCESS(f"Wrote {report.file.path} ({report.row_count} rows)"))
