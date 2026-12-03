from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin

from tracking.models import (
    Asset,
    AssetAction,
    AuditLog,
    Movement,
    MovementReport,
    Plant,
    PlantRole,
    Reader,
    ScanEvent,
    User,
    Zone,
)
from tracking.scoping import is_super_admin


class SuperAdminModelAdmin(admin.ModelAdmin):
    def has_module_permission(self, request):
        return is_super_admin(request.user)

    def has_view_permission(self, request, obj=None):
        return is_super_admin(request.user)

    def has_add_permission(self, request):
        return is_super_admin(request.user)

    def has_change_permission(self, request, obj=None):
        return is_super_admin(request.user)

    def has_delete_permission(self, request, obj=None):
        return is_super_admin(request.user)


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    list_display = ("username", "email", "role", "is_staff")
    list_filter = ("role", "is_staff", "is_superuser")
    fieldsets = DjangoUserAdmin.fieldsets + (
        ("Access", {"fields": ("role", "plant", "zones", "custom_role")}),
    )
    filter_horizontal = ("zones", "groups", "user_permissions")

    def has_module_permission(self, request):
        return is_super_admin(request.user)

    def has_view_permission(self, request, obj=None):
        return is_super_admin(request.user)

    def has_add_permission(self, request):
        return is_super_admin(request.user)

    def has_change_permission(self, request, obj=None):
        return is_super_admin(request.user)

    def has_delete_permission(self, request, obj=None):
        return is_super_admin(request.user)


@admin.register(Zone)
class ZoneAdmin(SuperAdminModelAdmin):
    list_display = ("name", "code")
    search_fields = ("name", "code")


@admin.register(Reader)
class ReaderAdmin(SuperAdminModelAdmin):
    list_display = ("reader_id", "zone", "is_online", "last_heartbeat")
    list_filter = ("is_online", "zone")


@admin.register(Asset)
class AssetAdmin(SuperAdminModelAdmin):
    list_display = ("name", "tag_id", "category", "assigned_to", "last_zone", "last_seen_at", "unseen_alert")
    list_filter = ("category", "unseen_alert", "last_zone")
    search_fields = ("name", "tag_id", "assigned_to")


@admin.register(AssetAction)
class AssetActionAdmin(SuperAdminModelAdmin):
    list_display = ("asset", "action", "zone", "actor", "created_at")
    list_filter = ("action", "zone")
    search_fields = ("asset__name", "asset__tag_id", "actor__username")
    readonly_fields = ("asset", "action", "zone", "actor", "created_at")

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(ScanEvent)
class ScanEventAdmin(SuperAdminModelAdmin):
    list_display = ("tag_id", "reader", "zone", "rssi", "ts")
    list_filter = ("zone", "reader")
    search_fields = ("tag_id",)


@admin.register(Movement)
class MovementAdmin(SuperAdminModelAdmin):
    list_display = ("asset", "from_zone", "to_zone", "moved_at")
    list_filter = ("from_zone", "to_zone")


@admin.register(MovementReport)
class MovementReportAdmin(SuperAdminModelAdmin):
    list_display = ("report_date", "row_count", "created_at")


@admin.register(Plant)
class PlantAdmin(SuperAdminModelAdmin):
    list_display = ("name", "code")
    search_fields = ("name", "code")


@admin.register(PlantRole)
class PlantRoleAdmin(SuperAdminModelAdmin):
    list_display = ("name", "plant", "updated_at")
    list_filter = ("plant",)


@admin.register(AuditLog)
class AuditLogAdmin(SuperAdminModelAdmin):
    list_display = ("action", "object_type", "object_id", "plant", "actor", "created_at")
    list_filter = ("plant", "action", "object_type")
    readonly_fields = (
        "plant",
        "zone",
        "actor",
        "action",
        "object_type",
        "object_id",
        "details",
        "created_at",
    )

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
