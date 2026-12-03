from rest_framework.permissions import BasePermission, SAFE_METHODS

from tracking.rbac import user_can
from tracking.scoping import is_super_admin, zones_for


class HasCapability(BasePermission):
    capability = None

    def has_permission(self, request, view):
        return bool(
            self.capability
            and user_can(request.user, self.capability)
        )


class DenyByDefault(BasePermission):
    def has_permission(self, request, view):
        return False


class CanImportAssets(HasCapability):
    capability = "assets.import"


class CanDeactivateAssets(HasCapability):
    capability = "assets.deactivate"


class CanViewAlerts(HasCapability):
    capability = "alerts.view"


class CanDownloadReports(HasCapability):
    capability = "reports.download"


class CanViewReports(HasCapability):
    capability = "reports.view"


class CanGenerateReports(HasCapability):
    capability = "reports.generate"


class CanManageUsers(HasCapability):
    capability = "users.manage"


class CanManageRoles(HasCapability):
    capability = "roles.manage"


class CanViewRoles(HasCapability):
    capability = "roles.view"


class CanViewAuditLog(HasCapability):
    capability = "audit.view"


class ZoneAccess(HasCapability):
    def has_permission(self, request, view):
        self.capability = "zones.view" if request.method in SAFE_METHODS else "zones.manage"
        return super().has_permission(request, view)


class ReaderAccess(HasCapability):
    def has_permission(self, request, view):
        self.capability = "readers.view" if request.method in SAFE_METHODS else "readers.manage"
        return super().has_permission(request, view)


class AssetAccess(HasCapability):
    action_capabilities = {
        "list": "assets.view",
        "retrieve": "assets.view",
        "movements": "assets.view",
        "create": "assets.create",
        "update": "assets.edit",
        "partial_update": "assets.edit",
        "destroy": "assets.delete",
    }

    def has_permission(self, request, view):
        action = getattr(view, "action", None)
        self.capability = self.action_capabilities.get(action)
        return super().has_permission(request, view)

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        if is_super_admin(request.user):
            return True
        allowed_zone_ids = zones_for(request.user).values_list("id", flat=True)
        return (
            obj.last_zone_id in allowed_zone_ids
            or obj.checked_out_from_zone_id in allowed_zone_ids
        )


class AssetOperationAccess(HasCapability):
    action_capabilities = {
        "check_in": "assets.check_in",
        "check_out": "assets.check_out",
        "acknowledge_alert": "alerts.acknowledge",
    }

    def has_permission(self, request, view):
        action = getattr(view, "action", None)
        self.capability = self.action_capabilities.get(action)
        return super().has_permission(request, view)

    def has_object_permission(self, request, view, obj):
        if is_super_admin(request.user):
            return True
        allowed_zone_ids = zones_for(request.user).values_list("id", flat=True)
        return (
            obj.last_zone_id in allowed_zone_ids
            or obj.checked_out_from_zone_id in allowed_zone_ids
        )
