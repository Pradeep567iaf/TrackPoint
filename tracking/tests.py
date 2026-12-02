import tempfile
from datetime import timedelta
from pathlib import Path

from django.contrib.auth import get_user_model
from django.test import TestCase, override_settings
from django.utils import timezone
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from tracking.models import Asset, MovementReport, Reader, ScanEvent, Zone
from tracking.services import (
    build_daily_report,
    flag_unseen_assets,
    ingest_heartbeat,
    ingest_scan,
    mark_offline_readers,
)

MEDIA_ROOT = Path(tempfile.mkdtemp())
User = get_user_model()


def auth(user):
    token = RefreshToken.for_user(user)
    return {"HTTP_AUTHORIZATION": f"Bearer {token.access_token}"}


class FactoryMixin:
    def setUp(self):
        self.stores = Zone.objects.create(name="Stores", code="STORES")
        self.assembly = Zone.objects.create(name="Assembly", code="ASSEMBLY")
        self.shipping = Zone.objects.create(name="Shipping", code="SHIPPING")
        self.stores_reader = Reader.objects.create(reader_id="RDR-STORES", zone=self.stores, name="Stores")
        self.assembly_reader = Reader.objects.create(reader_id="RDR-ASSEMBLY", zone=self.assembly, name="Assembly")
        Reader.objects.create(reader_id="RDR-SHIPPING", zone=self.shipping, name="Shipping")
        self.asset = Asset.objects.create(
            name="Steel Coil A",
            tag_id="TAG-001",
            category=Asset.Category.RAW,
            assigned_to="Stores team",
            last_zone=self.stores,
            last_seen_at=timezone.now(),
        )
        self.admin = User.objects.create_user("admin", password="Admin#12345", role=User.Role.ADMIN)
        self.supervisor = User.objects.create_user("supervisor", password="Super#12345", role=User.Role.SUPERVISOR)
        self.supervisor.zones.set([self.stores, self.assembly])
        self.operator = User.objects.create_user("operator", password="Oper#12345", role=User.Role.OPERATOR)
        self.operator.zones.set([self.shipping])


class IngestTests(FactoryMixin, TestCase):
    def test_duplicate_read_inside_window_is_ignored(self):
        start = timezone.now()
        first = ingest_scan(reader_id="RDR-STORES", tag_id="TAG-001", rssi=-50, ts=start)
        second = ingest_scan(reader_id="RDR-STORES", tag_id="TAG-001", rssi=-48, ts=start + timedelta(seconds=3))
        third = ingest_scan(reader_id="RDR-STORES", tag_id="TAG-001", rssi=-47, ts=start + timedelta(seconds=11))
        self.assertEqual(first["status"], "created")
        self.assertEqual(second["status"], "duplicate")
        self.assertEqual(third["status"], "created")
        self.assertEqual(ScanEvent.objects.filter(tag_id="TAG-001").count(), 2)

    def test_zone_change_creates_one_movement(self):
        start = timezone.now()
        self.asset.last_seen_at = start - timedelta(minutes=1)
        self.asset.save(update_fields=["last_seen_at"])
        result = ingest_scan(reader_id="RDR-ASSEMBLY", tag_id="TAG-001", rssi=-55, ts=start)
        same_zone = ingest_scan(reader_id="RDR-ASSEMBLY", tag_id="TAG-001", rssi=-54, ts=start + timedelta(seconds=12))
        self.assertIsNotNone(result["movement_id"])
        self.assertIsNone(same_zone["movement_id"])
        self.asset.refresh_from_db()
        self.assertEqual(self.asset.last_zone, self.assembly)
        self.assertEqual(self.asset.movements.count(), 1)
        movement = self.asset.movements.get()
        self.assertEqual(movement.from_zone, self.stores)
        self.assertEqual(movement.to_zone, self.assembly)

    def test_reader_without_heartbeat_is_offline(self):
        ingest_heartbeat(reader_id="RDR-STORES", ts=timezone.now() - timedelta(seconds=120))
        ingest_heartbeat(reader_id="RDR-ASSEMBLY", ts=timezone.now())
        mark_offline_readers()
        self.stores_reader.refresh_from_db()
        self.assembly_reader.refresh_from_db()
        self.assertFalse(self.stores_reader.is_online)
        self.assertTrue(self.assembly_reader.is_online)
        self.assertEqual(self.stores_reader.compute_online(), False)

    def test_unseen_asset_is_flagged(self):
        self.asset.last_seen_at = timezone.now() - timedelta(minutes=11)
        self.asset.save(update_fields=["last_seen_at"])
        flag_unseen_assets()
        self.asset.refresh_from_db()
        self.assertTrue(self.asset.unseen_alert)
        ingest_scan(reader_id="RDR-STORES", tag_id="TAG-001", rssi=-40, ts=timezone.now())
        self.asset.refresh_from_db()
        self.assertFalse(self.asset.unseen_alert)


class ApiTests(FactoryMixin, TestCase):
    def setUp(self):
        super().setUp()
        self.client = APIClient()

    def test_operator_is_read_only_and_zone_scoped(self):
        self.client.credentials(**auth(self.operator))
        listing = self.client.get("/api/assets/")
        self.assertEqual(listing.status_code, 200)
        self.assertEqual(listing.data["count"], 0)
        created = self.client.post(
            "/api/assets/",
            {"name": "New tote", "tag_id": "TAG-100", "category": "FG", "assigned_to": "QA"},
            format="json",
        )
        self.assertEqual(created.status_code, 403)
        readers = self.client.get("/api/readers/")
        self.assertEqual([row["reader_id"] for row in readers.data["results"]], ["RDR-SHIPPING"])

    def test_supervisor_can_register_an_asset_and_filter_by_zone(self):
        self.client.credentials(**auth(self.supervisor))
        created = self.client.post(
            "/api/assets/",
            {"name": "New tote", "tag_id": "TAG-100", "category": "FG", "assigned_to": "QA"},
            format="json",
        )
        self.assertEqual(created.status_code, 201)
        listing = self.client.get("/api/assets/", {"zone": "STORES", "category": "RAW"})
        self.assertEqual(listing.status_code, 200)
        self.assertEqual(listing.data["results"][0]["tag_id"], "TAG-001")
        summary = self.client.get("/api/zones/summary/")
        codes = {row["code"] for row in summary.data}
        self.assertEqual(codes, {"STORES", "ASSEMBLY"})

    def test_movement_history_follows_the_asset(self):
        start = timezone.now()
        self.asset.last_seen_at = start - timedelta(minutes=1)
        self.asset.save(update_fields=["last_seen_at"])
        ingest_scan(reader_id="RDR-ASSEMBLY", tag_id="TAG-001", rssi=-60, ts=start)
        self.client.credentials(**auth(self.admin))
        history = self.client.get(f"/api/assets/{self.asset.id}/movements/")
        self.assertEqual(history.status_code, 200)
        self.assertEqual(history.data["results"][0]["to_zone"]["code"], "ASSEMBLY")


@override_settings(MEDIA_ROOT=str(MEDIA_ROOT))
class ReportAndDashboardTests(FactoryMixin, TestCase):
    def test_daily_report_contains_todays_movement(self):
        start = timezone.now()
        self.asset.last_seen_at = start - timedelta(minutes=1)
        self.asset.save(update_fields=["last_seen_at"])
        ingest_scan(reader_id="RDR-ASSEMBLY", tag_id="TAG-001", rssi=-61, ts=start)
        report = build_daily_report(default="today")
        self.assertEqual(report.row_count, 1)
        self.assertTrue(MovementReport.objects.filter(pk=report.pk, file__isnull=False).exists())

    def test_dashboard_login_shows_zone_summary(self):
        logged_in = self.client.login(username="supervisor", password="Super#12345")
        self.assertTrue(logged_in)
        page = self.client.get("/dashboard/")
        self.assertEqual(page.status_code, 200)
        self.assertContains(page, "Stores")
        self.assertContains(page, "Assembly")
        self.assertNotContains(page, "RDR-SHIPPING")
