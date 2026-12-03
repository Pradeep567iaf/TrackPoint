from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.db.models import Q
from django.contrib.auth.password_validation import validate_password

from tracking.auditing import record_login_success
from tracking.models import (
    Asset,
    AuditLog,
    Movement,
    MovementReport,
    Plant,
    PlantRole,
    Reader,
    User,
    Zone,
)
from tracking.rbac import (
    CAPABILITY_LABELS,
    CUSTOM_ROLE_CAPABILITIES,
    permissions_for,
)
from tracking.scoping import is_super_admin, zones_for


class TokenObtainPairWithRoleSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        record_login_success(self.context.get("request"), self.user)
        data["username"] = self.user.username
        data["role"] = self.user.role
        data["zones"] = list(zones_for(self.user).values_list("code", flat=True))
        data["permissions"] = sorted(permissions_for(self.user))
        return data


class ZoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Zone
        fields = ["id", "name", "code"]


class ZoneManagementSerializer(serializers.ModelSerializer):
    plant_id = serializers.PrimaryKeyRelatedField(
        source="plant",
        queryset=Plant.objects.all(),
        required=False,
        write_only=True,
    )

    class Meta:
        model = Zone
        fields = ["id", "name", "code", "plant_id"]

    def validate(self, attrs):
        user = self.context["request"].user
        plant = attrs.get("plant", self.instance.plant if self.instance else None)
        if is_super_admin(user):
            if plant is None:
                raise serializers.ValidationError(
                    {"plant_id": "A plant is required for the zone."}
                )
        else:
            if plant is not None and plant.pk != user.plant_id:
                raise serializers.ValidationError(
                    {"plant_id": "You can only manage zones in your assigned plant."}
                )
            attrs["plant"] = user.plant
        return attrs


class ReaderSerializer(serializers.ModelSerializer):
    zone = ZoneSerializer(read_only=True)
    status = serializers.SerializerMethodField()

    class Meta:
        model = Reader
        fields = ["id", "reader_id", "name", "zone", "status", "is_online", "last_heartbeat"]

    def get_status(self, obj):
        return "online" if obj.compute_online() else "offline"


class ReaderManagementSerializer(serializers.ModelSerializer):
    zone_id = serializers.PrimaryKeyRelatedField(
        source="zone",
        queryset=Zone.objects.all(),
    )

    class Meta:
        model = Reader
        fields = ["id", "reader_id", "name", "zone_id"]

    def validate_zone_id(self, zone):
        from tracking.scoping import zones_for

        if not zones_for(self.context["request"].user).filter(pk=zone.pk).exists():
            raise serializers.ValidationError("Choose a zone in your authorized scope.")
        return zone


class AssetSerializer(serializers.ModelSerializer):
    last_zone = ZoneSerializer(read_only=True)
    last_zone_id = serializers.PrimaryKeyRelatedField(
        source="last_zone",
        queryset=Zone.objects.all(),
        write_only=True,
        required=False,
        allow_null=True,
    )
    category_label = serializers.CharField(source="get_category_display", read_only=True)

    class Meta:
        model = Asset
        fields = [
            "id",
            "name",
            "tag_id",
            "category",
            "category_label",
            "assigned_to",
            "last_zone",
            "last_zone_id",
            "last_seen_at",
            "unseen_alert",
            "is_checked_out",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "last_zone",
            "last_seen_at",
            "unseen_alert",
            "is_checked_out",
            "is_active",
            "created_at",
            "updated_at",
        ]


class AssetCheckInSerializer(serializers.Serializer):
    zone_id = serializers.PrimaryKeyRelatedField(
        source="zone",
        queryset=Zone.objects.all(),
    )


class MovementSerializer(serializers.ModelSerializer):
    from_zone = ZoneSerializer(read_only=True)
    to_zone = ZoneSerializer(read_only=True)
    asset_tag = serializers.CharField(source="asset.tag_id", read_only=True)
    asset_name = serializers.CharField(source="asset.name", read_only=True)

    class Meta:
        model = Movement
        fields = ["id", "asset", "asset_tag", "asset_name", "from_zone", "to_zone", "moved_at"]


class MovementReportSerializer(serializers.ModelSerializer):
    row_count = serializers.SerializerMethodField()

    class Meta:
        model = MovementReport
        fields = ["id", "report_date", "row_count", "created_at"]

    def get_row_count(self, obj):
        request = self.context.get("request")
        if request is None or is_super_admin(request.user):
            return obj.row_count
        from tracking.services import movements_for_day

        from tracking.scoping import zones_for

        zone_ids = zones_for(request.user).values_list("id", flat=True)
        return movements_for_day(obj.report_date).filter(
            Q(from_zone_id__in=zone_ids) | Q(to_zone_id__in=zone_ids)
        ).count()


class UserSerializer(serializers.ModelSerializer):
    zones = serializers.SerializerMethodField()
    plant_id = serializers.IntegerField(read_only=True)
    custom_role_id = serializers.IntegerField(read_only=True)
    permissions = serializers.SerializerMethodField()
    permission_options = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "role",
            "plant_id",
            "custom_role_id",
            "zones",
            "permissions",
            "permission_options",
            "is_active",
            "is_locked",
            "must_reset_password",
        ]
        read_only_fields = fields

    def get_permissions(self, obj):
        return sorted(permissions_for(obj))

    def get_zones(self, obj):
        return ZoneSerializer(zones_for(obj), many=True).data

    def get_permission_options(self, obj):
        return [
            {"code": code, "label": label}
            for code, label in sorted(CAPABILITY_LABELS.items())
            if code in CUSTOM_ROLE_CAPABILITIES
        ]


class UserManagementSerializer(serializers.ModelSerializer):
    plant_id = serializers.PrimaryKeyRelatedField(
        source="plant",
        queryset=Plant.objects.all(),
        required=False,
    )
    zones = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=Zone.objects.all(),
        required=False,
    )

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "password",
            "role",
            "zones",
            "custom_role",
            "plant_id",
            "is_active",
            "is_locked",
            "must_reset_password",
        ]
        extra_kwargs = {
            "password": {"write_only": True, "required": False},
            "username": {"required": True},
            "role": {"required": True},
            "custom_role": {"required": False, "allow_null": True},
            "is_active": {"required": False},
            "is_locked": {"read_only": True},
            "must_reset_password": {"read_only": True},
        }

    def validate(self, attrs):
        request = self.context["request"]
        user = request.user
        instance = self.instance
        if instance and instance.role == User.Role.SUPER_ADMIN and not is_super_admin(user):
            raise serializers.ValidationError("You cannot modify a Super Admin.")
        if instance == user and attrs.get("is_active") is False:
            raise serializers.ValidationError({"is_active": "You cannot deactivate your own account."})

        role = attrs.get("role", instance.role if instance else None)
        custom_role = attrs.get(
            "custom_role",
            instance.custom_role if instance else None,
        )
        plant = attrs.get("plant", instance.plant if instance else user.plant)
        if is_super_admin(user):
            plant = attrs.get("plant", plant)
        else:
            plant = user.plant
        if role != User.Role.SUPER_ADMIN and plant is None:
            raise serializers.ValidationError(
                {"plant_id": "A plant is required for this user."}
            )
        if role == User.Role.SUPER_ADMIN and not is_super_admin(user):
            raise serializers.ValidationError({"role": "You cannot assign the Super Admin role."})
        if role == User.Role.CUSTOM:
            if custom_role is None or custom_role.plant_id != getattr(plant, "pk", None):
                raise serializers.ValidationError(
                    {"custom_role": "Choose a custom role belonging to the user's plant."}
                )
        elif custom_role is not None:
            raise serializers.ValidationError(
                {"custom_role": "A custom role is only valid for users with the Custom role."}
            )

        zones = attrs.get("zones")
        if zones is None and instance is not None:
            zones = list(instance.zones.all())
        if zones is not None:
            wrong_plant = [zone.code for zone in zones if zone.plant_id != getattr(plant, "pk", None)]
            if wrong_plant:
                raise serializers.ValidationError(
                    {"zones": "All assigned zones must belong to the user's plant."}
                )

        attrs["plant"] = plant
        return attrs

    def create(self, validated_data):
        zones = validated_data.pop("zones", [])
        password = validated_data.pop("password", None)
        user = User(**validated_data)
        if password:
            user.set_password(password)
        else:
            user.set_unusable_password()
        user.is_staff = user.role == User.Role.SUPER_ADMIN
        user.is_superuser = False
        user.save()
        user.zones.set(zones)
        return user

    def update(self, instance, validated_data):
        zones = validated_data.pop("zones", None)
        password = validated_data.pop("password", None)
        for field, value in validated_data.items():
            setattr(instance, field, value)
        if password:
            instance.set_password(password)
        instance.is_staff = instance.role == User.Role.SUPER_ADMIN and instance.is_superuser
        instance.save()
        if zones is not None:
            instance.zones.set(zones)
        return instance


class PlantRoleSerializer(serializers.ModelSerializer):
    plant_id = serializers.PrimaryKeyRelatedField(
        source="plant",
        queryset=Plant.objects.all(),
        required=False,
    )
    permissions = serializers.ListField(
        child=serializers.CharField(),
        allow_empty=True,
    )

    class Meta:
        model = PlantRole
        fields = ["id", "plant_id", "name", "permissions", "created_at", "updated_at"]
        read_only_fields = ["created_at", "updated_at"]
        validators = []

    def validate(self, attrs):
        user = self.context["request"].user
        plant = attrs.get(
            "plant",
            self.instance.plant if self.instance else user.plant,
        )
        if is_super_admin(user):
            if plant is None:
                raise serializers.ValidationError(
                    {"plant_id": "A plant is required for the custom role."}
                )
            attrs["plant"] = plant
        elif plant is not None and plant.pk != user.plant_id:
            raise serializers.ValidationError(
                {"plant_id": "You can only manage roles in your assigned plant."}
            )
        else:
            attrs["plant"] = user.plant
        if plant is not None and PlantRole.objects.filter(
            plant=plant,
            name=attrs.get("name", self.instance.name if self.instance else None),
        ).exclude(pk=self.instance.pk if self.instance else None).exists():
            raise serializers.ValidationError({"name": "A role with this name already exists in this plant."})
        return attrs

    def validate_permissions(self, permissions):
        invalid = sorted(set(permissions) - CUSTOM_ROLE_CAPABILITIES)
        if invalid:
            raise serializers.ValidationError(
                f"Unsupported or privileged capabilities: {', '.join(invalid)}."
            )
        if len(permissions) != len(set(permissions)):
            raise serializers.ValidationError("Permissions must not contain duplicates.")
        return permissions


class AuditLogSerializer(serializers.ModelSerializer):
    actor_username = serializers.CharField(source="actor.username", read_only=True, default=None)
    zone_code = serializers.CharField(source="zone.code", read_only=True, default=None)

    class Meta:
        model = AuditLog
        fields = [
            "id",
            "plant",
            "zone",
            "zone_code",
            "actor",
            "actor_username",
            "action",
            "object_type",
            "object_id",
            "ip_address",
            "details",
            "created_at",
        ]
        read_only_fields = fields


class PasswordChangeSerializer(serializers.Serializer):
    current_password = serializers.CharField(required=False, allow_blank=True, write_only=True)
    new_password = serializers.CharField(write_only=True)

    def validate_new_password(self, value):
        validate_password(value, user=self.context["request"].user)
        return value
