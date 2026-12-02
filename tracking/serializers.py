from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from tracking.models import Asset, Movement, MovementReport, Reader, User, Zone


class TokenObtainPairWithRoleSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        data["username"] = self.user.username
        data["role"] = self.user.role
        data["zones"] = list(self.user.zones.values_list("code", flat=True))
        return data


class ZoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Zone
        fields = ["id", "name", "code"]


class ReaderSerializer(serializers.ModelSerializer):
    zone = ZoneSerializer(read_only=True)
    status = serializers.SerializerMethodField()

    class Meta:
        model = Reader
        fields = ["id", "reader_id", "name", "zone", "status", "is_online", "last_heartbeat"]

    def get_status(self, obj):
        return "online" if obj.compute_online() else "offline"


class AssetSerializer(serializers.ModelSerializer):
    last_zone = ZoneSerializer(read_only=True)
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
            "last_seen_at",
            "unseen_alert",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["last_zone", "last_seen_at", "unseen_alert", "created_at", "updated_at"]


class MovementSerializer(serializers.ModelSerializer):
    from_zone = ZoneSerializer(read_only=True)
    to_zone = ZoneSerializer(read_only=True)
    asset_tag = serializers.CharField(source="asset.tag_id", read_only=True)
    asset_name = serializers.CharField(source="asset.name", read_only=True)

    class Meta:
        model = Movement
        fields = ["id", "asset", "asset_tag", "asset_name", "from_zone", "to_zone", "moved_at"]


class MovementReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = MovementReport
        fields = ["id", "report_date", "row_count", "created_at"]


class UserSerializer(serializers.ModelSerializer):
    zones = ZoneSerializer(many=True, read_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "role", "zones"]
