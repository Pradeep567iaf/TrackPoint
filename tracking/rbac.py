from tracking.scoping import is_plant_admin, is_super_admin


CAPABILITY_LABELS = {
    "plants.view": "View assigned plant",
    "dashboard.view": "View dashboard",
    "assets.view": "View assets",
    "assets.view_inactive": "View inactive assets",
    "assets.create": "Create assets",
    "assets.edit": "Edit assets",
    "assets.deactivate": "Deactivate assets",
    "assets.delete": "Delete assets",
    "assets.import": "Import assets",
    "assets.check_in": "Manually check assets in",
    "assets.check_out": "Manually check assets out",
    "alerts.view": "View alerts",
    "alerts.acknowledge": "Acknowledge alerts",
    "readers.view": "View readers",
    "readers.manage": "Manage readers",
    "zones.view": "View zones",
    "zones.manage": "Manage zones",
    "reports.view": "View reports",
    "reports.download": "Download reports",
    "users.manage": "Manage users",
    "roles.view": "View custom roles",
    "roles.manage": "Manage custom roles",
    "audit.view": "View audit logs",
}

PLANT_ADMIN_CAPABILITIES = frozenset(CAPABILITY_LABELS) - {"roles.manage"}
SUPER_ADMIN_CAPABILITIES = PLANT_ADMIN_CAPABILITIES | {
    "super_admin.manage",
    "plants.manage",
    "reports.generate",
    "roles.manage",
}

ROLE_CAPABILITIES = {
    "ZONE_MANAGER": frozenset(
        {
            "dashboard.view",
            "assets.view",
            "assets.create",
            "assets.edit",
            "assets.check_in",
            "assets.check_out",
            "alerts.view",
            "alerts.acknowledge",
            "readers.view",
            "zones.view",
            "reports.view",
            "reports.download",
        }
    ),
    "OPERATOR": frozenset(
        {
            "dashboard.view",
            "assets.view",
            "assets.check_in",
            "assets.check_out",
            "alerts.view",
            "alerts.acknowledge",
            "readers.view",
            "zones.view",
            "reports.view",
        }
    ),
    "VIEWER": frozenset(
        {
            "dashboard.view",
            "assets.view",
            "alerts.view",
            "readers.view",
            "zones.view",
            "reports.view",
            "reports.download",
        }
    ),
}

CUSTOM_ROLE_CAPABILITIES = PLANT_ADMIN_CAPABILITIES - {
    "audit.view",
    "plants.view",
    "users.manage",
}


def user_can(user, capability):
    if not user or not user.is_authenticated:
        return False
    if getattr(user, "must_reset_password", False):
        return False
    return capability in permissions_for(user)


def permissions_for(user):
    if not user or not user.is_authenticated:
        return frozenset()
    if is_super_admin(user):
        return SUPER_ADMIN_CAPABILITIES
    if is_plant_admin(user):
        return PLANT_ADMIN_CAPABILITIES
    if user.role == user.Role.CUSTOM:
        custom_role = user.custom_role
        if not custom_role or custom_role.plant_id != user.plant_id:
            return frozenset()
        return frozenset(custom_role.permissions) & CUSTOM_ROLE_CAPABILITIES
    return ROLE_CAPABILITIES.get(user.role, frozenset())
