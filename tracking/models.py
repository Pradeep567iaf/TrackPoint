from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models


class Plant(models.Model):
    name = models.CharField(max_length=100)
    code = models.SlugField(max_length=50, unique=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class PlantRole(models.Model):
    plant = models.ForeignKey(Plant, on_delete=models.CASCADE, related_name="roles")
    name = models.CharField(max_length=80)
    permissions = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]
        constraints = [
            models.UniqueConstraint(fields=["plant", "name"], name="unique_role_name_per_plant")
        ]

    def __str__(self):
        return f"{self.name} ({self.plant.code})"


class User(AbstractUser):
    class Role(models.TextChoices):
        SUPER_ADMIN = "SUPER_ADMIN", "Super Admin"
        PLANT_ADMIN = "PLANT_ADMIN", "Plant Admin"
        ZONE_MANAGER = "ZONE_MANAGER", "Zone Manager"
        OPERATOR = "OPERATOR", "Operator"
        VIEWER = "VIEWER", "Viewer"
        CUSTOM = "CUSTOM", "Custom role"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.OPERATOR)
    plant = models.ForeignKey(
        Plant,
        null=True,
        blank=True,
        on_delete=models.PROTECT,
        related_name="users",
    )
    custom_role = models.ForeignKey(
        PlantRole,
        null=True,
        blank=True,
        on_delete=models.PROTECT,
        related_name="users",
    )
    zones = models.ManyToManyField("Zone", blank=True, related_name="users")
    failed_login_attempts = models.PositiveSmallIntegerField(default=0)
    is_locked = models.BooleanField(default=False)
    must_reset_password = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.username} ({self.role})"


class Zone(models.Model):
    name = models.CharField(max_length=80)
    code = models.SlugField(max_length=40, unique=True)
    plant = models.ForeignKey(Plant, on_delete=models.PROTECT, related_name="zones")

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Reader(models.Model):
    reader_id = models.CharField(max_length=40, unique=True)
    name = models.CharField(max_length=80, blank=True)
    zone = models.ForeignKey(Zone, on_delete=models.PROTECT, related_name="readers")
    last_heartbeat = models.DateTimeField(null=True, blank=True)
    is_online = models.BooleanField(default=False)

    class Meta:
        ordering = ["reader_id"]

    def __str__(self):
        return self.reader_id

    def compute_online(self, now=None):
        from django.utils import timezone

        if self.last_heartbeat is None:
            return False
        now = now or timezone.now()
        age = (now - self.last_heartbeat).total_seconds()
        return age <= settings.HEARTBEAT_TIMEOUT_SECONDS


class Asset(models.Model):
    class Category(models.TextChoices):
        RAW = "RAW", "Raw material"
        WIP = "WIP", "Work in progress"
        FG = "FG", "Finished goods"
        TOOL = "TOOL", "Tool"

    name = models.CharField(max_length=120)
    tag_id = models.CharField(max_length=64, unique=True)
    category = models.CharField(max_length=20, choices=Category.choices)
    assigned_to = models.CharField(max_length=120, blank=True)
    last_zone = models.ForeignKey(
        Zone, null=True, blank=True, on_delete=models.SET_NULL, related_name="assets"
    )
    last_seen_at = models.DateTimeField(null=True, blank=True)
    unseen_alert = models.BooleanField(default=False)
    alert_acknowledged_at = models.DateTimeField(null=True, blank=True)
    is_checked_out = models.BooleanField(default=False)
    checked_out_from_zone = models.ForeignKey(
        Zone,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="checked_out_assets",
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return f"{self.name} [{self.tag_id}]"


class AssetAction(models.Model):
    class Type(models.TextChoices):
        CHECK_IN = "CHECK_IN", "Check-in"
        CHECK_OUT = "CHECK_OUT", "Check-out"
        ALERT_ACKNOWLEDGED = "ALERT_ACKNOWLEDGED", "Alert acknowledged"

    asset = models.ForeignKey(Asset, on_delete=models.CASCADE, related_name="actions")
    action = models.CharField(max_length=24, choices=Type.choices)
    zone = models.ForeignKey(Zone, null=True, blank=True, on_delete=models.SET_NULL)
    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="asset_actions",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.asset.tag_id}: {self.get_action_display()}"


class AuditLog(models.Model):
    plant = models.ForeignKey(
        Plant,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="audit_logs",
    )
    zone = models.ForeignKey(
        Zone,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="audit_logs",
    )
    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="audit_logs",
    )
    action = models.CharField(max_length=80)
    object_type = models.CharField(max_length=100)
    object_id = models.CharField(max_length=64)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    details = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["plant", "created_at"])]

    def __str__(self):
        return f"{self.action}: {self.object_type} {self.object_id}"


class ScanEvent(models.Model):
    reader = models.ForeignKey(Reader, on_delete=models.CASCADE, related_name="scans")
    asset = models.ForeignKey(
        Asset, null=True, blank=True, on_delete=models.SET_NULL, related_name="scans"
    )
    tag_id = models.CharField(max_length=64)
    zone = models.ForeignKey(Zone, on_delete=models.PROTECT, related_name="scans")
    rssi = models.IntegerField()
    ts = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-ts"]
        indexes = [
            models.Index(fields=["reader", "tag_id", "ts"]),
            models.Index(fields=["tag_id", "ts"]),
        ]

    def __str__(self):
        return f"{self.tag_id} @ {self.reader.reader_id}"


class Movement(models.Model):
    asset = models.ForeignKey(Asset, on_delete=models.CASCADE, related_name="movements")
    from_zone = models.ForeignKey(Zone, on_delete=models.PROTECT, related_name="movements_out")
    to_zone = models.ForeignKey(Zone, on_delete=models.PROTECT, related_name="movements_in")
    moved_at = models.DateTimeField()
    scan_event = models.ForeignKey(
        ScanEvent, null=True, blank=True, on_delete=models.SET_NULL, related_name="movements"
    )

    class Meta:
        ordering = ["-moved_at"]
        indexes = [models.Index(fields=["asset", "moved_at"])]

    def __str__(self):
        return f"{self.asset.tag_id}: {self.from_zone.code} -> {self.to_zone.code}"


class MovementReport(models.Model):
    report_date = models.DateField(unique=True)
    file = models.FileField(upload_to="reports/")
    row_count = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-report_date"]

    def __str__(self):
        return f"Movements {self.report_date}"
