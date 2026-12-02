from rest_framework.permissions import BasePermission, SAFE_METHODS

from tracking.scoping import is_admin


class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return is_admin(request.user)


class AssetAccess(BasePermission):
    """Operators can read assets in their zones. Supervisors can also edit those assets.
    Admins can do everything. Zone filtering itself is applied on the queryset.
    """

    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        if request.method in SAFE_METHODS:
            return True
        return request.user.role in (request.user.Role.ADMIN, request.user.Role.SUPERVISOR) or request.user.is_superuser

    def has_object_permission(self, request, view, obj):
        if is_admin(request.user) or request.method in SAFE_METHODS:
            return True
        zone_ids = set(request.user.zones.values_list("id", flat=True))
        return obj.last_zone_id is None or obj.last_zone_id in zone_ids
