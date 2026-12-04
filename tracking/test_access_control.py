from channels.testing import WebsocketCommunicator
from asgiref.sync import async_to_sync
from django.test import TestCase, override_settings
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import AccessToken

from config.asgi import application
from tracking.consumers import can_receive_dashboard_update, dashboard_groups_for
from tracking.models import Asset, AuditLog, Movement, Plant, PlantRole, User, Zone
from tracking.serializers import PlantRoleSerializer


class RequestFlowTests(TestCase):
    def setUp(self):
        self.plant = Plant.objects.create(name="Plant", code="plant")
        self.stores = Zone.objects.create(name="Stores", code="stores", plant=self.plant)
        self.dispatch = Zone.objects.create(name="Dispatch", code="dispatch", plant=self.plant)
        self.operator = User.objects.create_user(
            username="operator",
            password="Correct#123",
            role=User.Role.OPERATOR,
            plant=self.plant,
        )
        self.operator.zones.set([self.stores])
        self.super_admin = User.objects.create_user(
            username="superadmin",
            password="Super#123",
            role=User.Role.SUPER_ADMIN,
            plant=self.plant,
        )

    def test_token_login_me_permissions_and_effective_zones(self):
        client = APIClient()
        token_response = client.post(
            "/api/auth/token/",
            {"username": "operator", "password": "Correct#123"},
            format="json",
        )

        self.assertEqual(token_response.status_code, 200)
        self.assertIn("access", token_response.data)
        client.credentials(HTTP_AUTHORIZATION=f"Bearer {token_response.data['access']}")

        profile_response = client.get("/api/me/")
        self.assertEqual(profile_response.status_code, 200)
        self.assertIn("assets.view", profile_response.data["permissions"])
        self.assertEqual([zone["code"] for zone in profile_response.data["zones"]], ["stores"])
        self.assertTrue(AuditLog.objects.filter(actor=self.operator, action="auth.login").exists())

    def test_unconfigured_endpoint_is_denied_and_audited(self):
        client = APIClient()
        client.force_authenticate(self.operator)

        response = client.get("/api/")

        self.assertEqual(response.status_code, 403)
        denied = AuditLog.objects.get(action="access.denied")
        self.assertEqual(denied.actor, self.operator)
        self.assertEqual(denied.ip_address, "127.0.0.1")

    def test_asset_and_movement_querysets_are_zone_scoped(self):
        asset = Asset.objects.create(
            name="Stores asset",
            tag_id="STORES-1",
            category=Asset.Category.RAW,
            last_zone=self.stores,
        )
        Movement.objects.create(
            asset=asset,
            from_zone=self.stores,
            to_zone=self.dispatch,
            moved_at="2026-01-01T10:00:00Z",
        )
        Movement.objects.create(
            asset=asset,
            from_zone=self.dispatch,
            to_zone=self.dispatch,
            moved_at="2026-01-01T11:00:00Z",
        )
        client = APIClient()
        client.force_authenticate(self.operator)

        assets_response = client.get("/api/assets/")
        movements_response = client.get(f"/api/assets/{asset.pk}/movements/")

        self.assertEqual(assets_response.status_code, 200)
        self.assertEqual([item["tag_id"] for item in assets_response.data["results"]], ["STORES-1"])
        self.assertEqual(movements_response.status_code, 200)
        self.assertEqual(len(movements_response.data["results"]), 1)

    def test_custom_role_uses_super_admin_assigned_plant_by_default(self):
        client = APIClient()
        client.force_authenticate(self.super_admin)

        response = client.post(
            "/api/roles/",
            {"name": "Custom stores", "permissions": ["assets.view", "zones.view"]},
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["plant_id"], self.plant.pk)
        self.assertEqual(response.data["permissions"], ["assets.view", "zones.view"])

    def test_role_permission_changes_are_audited_with_before_and_after(self):
        role = PlantRole.objects.create(
            plant=self.plant,
            name="Stores role",
            permissions=["assets.view"],
        )
        client = APIClient()
        client.force_authenticate(self.super_admin)

        response = client.patch(
            f"/api/roles/{role.pk}/",
            {"permissions": ["assets.view", "zones.view"]},
            format="json",
            REMOTE_ADDR="192.0.2.10",
        )

        self.assertEqual(response.status_code, 200)
        entry = AuditLog.objects.get(action="role.permissions_changed")
        self.assertEqual(entry.ip_address, "192.0.2.10")
        self.assertEqual(entry.details["before"]["permissions"], ["assets.view"])
        self.assertEqual(entry.details["after"]["permissions"], ["assets.view", "zones.view"])

    def test_forced_password_reset_blocks_access_until_password_changes(self):
        client = APIClient()
        client.force_authenticate(self.super_admin)
        reset_response = client.post(
            f"/api/users/{self.operator.pk}/force-password-reset/",
            {},
            format="json",
        )
        self.assertEqual(reset_response.status_code, 200)

        self.operator.refresh_from_db()
        client.force_authenticate(self.operator)
        denied_response = client.get("/api/assets/")
        self.assertEqual(denied_response.status_code, 403)
        password_response = client.post(
            "/api/me/password/",
            {"new_password": "Another#Strong54"},
            format="json",
        )

        self.assertEqual(password_response.status_code, 200)
        self.operator.refresh_from_db()
        self.assertFalse(self.operator.must_reset_password)
        self.assertTrue(self.operator.check_password("Another#Strong54"))

    def test_five_failed_logins_lock_the_account(self):
        client = APIClient()
        for _ in range(5):
            response = client.post(
                "/api/auth/token/",
                {"username": "operator", "password": "incorrect"},
                format="json",
            )
            self.assertEqual(response.status_code, 401)

        self.operator.refresh_from_db()
        self.assertTrue(self.operator.is_locked)
        self.assertFalse(self.operator.is_active)
        self.assertEqual(self.operator.failed_login_attempts, 5)
        self.assertEqual(
            AuditLog.objects.filter(actor=self.operator, action="auth.login_failed").count(),
            5,
        )

    def test_websocket_groups_follow_zone_scope_and_current_assignments(self):
        groups = async_to_sync(dashboard_groups_for)(self.operator)
        self.assertEqual(groups, ["dashboard_zone_%s" % self.stores.pk])
        self.assertFalse(
            async_to_sync(can_receive_dashboard_update)(
                self.operator.pk,
                f"dashboard_zone_{self.dispatch.pk}",
            )
        )

        self.operator.zones.set([self.dispatch])

        self.assertFalse(
            async_to_sync(can_receive_dashboard_update)(
                self.operator.pk,
                f"dashboard_zone_{self.stores.pk}",
            )
        )
        self.assertTrue(
            async_to_sync(can_receive_dashboard_update)(
                self.operator.pk,
                f"dashboard_zone_{self.dispatch.pk}",
            )
        )

    @override_settings(
        ALLOWED_HOSTS=["testserver"],
        CHANNEL_LAYERS={
            "default": {"BACKEND": "channels.layers.InMemoryChannelLayer"},
        },
    )
    def test_websocket_accepts_authenticated_jwt_subprotocol(self):
        async def connect():
            communicator = WebsocketCommunicator(
                application,
                "/ws/dashboard/",
                headers=[(b"origin", b"http://testserver")],
                subprotocols=["jwt", str(AccessToken.for_user(self.operator))],
            )
            result = await communicator.connect()
            if result[0]:
                await communicator.disconnect()
            return result

        connected, protocol = async_to_sync(connect)()

        self.assertTrue(connected)
        self.assertEqual(protocol, "jwt")

    def test_role_permissions_reject_privileged_codes(self):
        serializer = PlantRoleSerializer(
            data={
                "name": "Unsafe role",
                "permissions": ["users.manage"],
            },
            context={"request": type("Request", (), {"user": self.super_admin})()},
        )

        self.assertFalse(serializer.is_valid())
        self.assertIn("permissions", serializer.errors)
