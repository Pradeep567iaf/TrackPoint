from asgiref.sync import sync_to_async
from channels.generic.websocket import AsyncJsonWebsocketConsumer
from django.utils import timezone
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import InvalidToken

from tracking.rbac import user_can
from tracking.scoping import is_plant_admin, is_super_admin, zones_for


@sync_to_async
def user_from_access_token(raw_token):
    authenticator = JWTAuthentication()
    token = authenticator.get_validated_token(raw_token)
    return authenticator.get_user(token), int(token["exp"])


@sync_to_async
def dashboard_groups_for(user):
    if not user_can(user, "dashboard.view"):
        return []
    if is_super_admin(user):
        return ["dashboard_global"]
    if is_plant_admin(user):
        return [f"dashboard_plant_{user.plant_id}"]
    zone_ids = zones_for(user).values_list("id", flat=True)
    return [f"dashboard_zone_{zone_id}" for zone_id in zone_ids]


@sync_to_async
def can_receive_dashboard_update(user_id, group):
    from tracking.models import User

    user = User.objects.filter(pk=user_id, is_active=True, is_locked=False).first()
    if user is None or not user_can(user, "dashboard.view"):
        return False
    if group == "dashboard_global":
        return is_super_admin(user)
    if group.startswith("dashboard_plant_"):
        return is_plant_admin(user) and group == f"dashboard_plant_{user.plant_id}"
    if group.startswith("dashboard_zone_"):
        try:
            zone_id = int(group.removeprefix("dashboard_zone_"))
        except ValueError:
            return False
        return zones_for(user).filter(pk=zone_id).exists()
    return False


class DashboardConsumer(AsyncJsonWebsocketConsumer):
    async def connect(self):
        user = self.scope["user"]
        offered_protocols = self.scope.get("subprotocols", [])
        self.jwt_subprotocol = "jwt" in offered_protocols
        self.token_expires_at = None
        if self.jwt_subprotocol:
            tokens = [protocol for protocol in offered_protocols if protocol != "jwt"]
            if len(tokens) != 1:
                await self.close(code=4401)
                return
            try:
                user, self.token_expires_at = await user_from_access_token(tokens[0])
            except (AuthenticationFailed, InvalidToken):
                await self.close(code=4401)
                return
            self.scope["user"] = user
        if not user.is_authenticated:
            await self.close(code=4401)
            return
        self.groups = await dashboard_groups_for(user)
        if not self.groups:
            await self.close(code=4403)
            return
        for group in self.groups:
            await self.channel_layer.group_add(group, self.channel_name)
        if self.jwt_subprotocol:
            await self.accept(subprotocol="jwt")
        else:
            await self.accept()

    async def disconnect(self, close_code):
        for group in getattr(self, "groups", []):
            await self.channel_layer.group_discard(group, self.channel_name)

    async def dashboard_update(self, event):
        if (
            self.token_expires_at is not None
            and timezone.now().timestamp() >= self.token_expires_at
        ):
            await self.close(code=4401)
            return
        if not await can_receive_dashboard_update(
            self.scope["user"].pk,
            event.get("scope", ""),
        ):
            return
        await self.send_json({"type": "refresh"})
