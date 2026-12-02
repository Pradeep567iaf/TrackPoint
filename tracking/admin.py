from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin

from tracking.models import Asset, Movement, MovementReport, Reader, ScanEvent, User, Zone


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    list_display = ("username", "email", "role", "is_staff")
    list_filter = ("role", "is_staff", "is_superuser")
    fieldsets = DjangoUserAdmin.fieldsets + (("Access", {"fields": ("role", "zones")}),)
    filter_horizontal = ("zones", "groups", "user_permissions")


@admin.register(Zone)
class ZoneAdmin(admin.ModelAdmin):
    list_display = ("name", "code")
    search_fields = ("name", "code")


@admin.register(Reader)
class ReaderAdmin(admin.ModelAdmin):
    list_display = ("reader_id", "zone", "is_online", "last_heartbeat")
    list_filter = ("is_online", "zone")


@admin.register(Asset)
class AssetAdmin(admin.ModelAdmin):
    list_display = ("name", "tag_id", "category", "assigned_to", "last_zone", "last_seen_at", "unseen_alert")
    list_filter = ("category", "unseen_alert", "last_zone")
    search_fields = ("name", "tag_id", "assigned_to")


@admin.register(ScanEvent)
class ScanEventAdmin(admin.ModelAdmin):
    list_display = ("tag_id", "reader", "zone", "rssi", "ts")
    list_filter = ("zone", "reader")
    search_fields = ("tag_id",)


@admin.register(Movement)
class MovementAdmin(admin.ModelAdmin):
    list_display = ("asset", "from_zone", "to_zone", "moved_at")
    list_filter = ("from_zone", "to_zone")


@admin.register(MovementReport)
class MovementReportAdmin(admin.ModelAdmin):
    list_display = ("report_date", "row_count", "created_at")
