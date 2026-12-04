from datetime import date, datetime

from django.db import transaction

from tracking.models import AuditLog, User

_UNSET = object()


def _json_value(value):
    if isinstance(value, (date, datetime)):
        return value.isoformat()
    if isinstance(value, dict):
        return {str(key): _json_value(item) for key, item in value.items()}
    if isinstance(value, (list, tuple, set)):
        return [_json_value(item) for item in value]
    if isinstance(value, (str, int, float, bool)) or value is None:
        return value
    return str(value)


def snapshot_object(obj):
    if obj is None:
        return None
    snapshot = {}
    for field in obj._meta.concrete_fields:
        if field.name == "password":
            continue
        snapshot[field.name] = _json_value(getattr(obj, field.attname))
    if isinstance(obj, User):
        snapshot["zones"] = list(obj.zones.order_by("code").values_list("code", flat=True))
        snapshot["custom_role_permissions"] = (
            list(obj.custom_role.permissions) if obj.custom_role_id else []
        )
    return snapshot


def record_audit(
    *,
    request=None,
    actor=None,
    action,
    obj=None,
    object_type=None,
    object_id=None,
    zone=None,
    plant=None,
    before=_UNSET,
    after=_UNSET,
    details=None,
    ip_address=None,
):
    if actor is None and request is not None:
        request_user = getattr(request, "user", None)
        if request_user is not None and request_user.is_authenticated:
            actor = request_user
    zone = zone or getattr(obj, "zone", None) or getattr(obj, "last_zone", None)
    if plant is None:
        plant = getattr(obj, "plant", None) or (zone.plant if zone else None)
    if plant is None:
        plant = getattr(actor, "plant", None)
    if ip_address is None and request is not None:
        ip_address = request.META.get("REMOTE_ADDR")
    audit_details = dict(details or {})
    audit_details["before"] = snapshot_object(obj) if before is _UNSET else before
    audit_details["after"] = snapshot_object(obj) if after is _UNSET else after
    return AuditLog.objects.create(
        plant=plant,
        zone=zone,
        actor=actor,
        action=action,
        object_type=object_type or (obj.__class__.__name__ if obj else "Unknown"),
        object_id=str(object_id if object_id is not None else getattr(obj, "pk", "")),
        ip_address=ip_address,
        details=audit_details,
    )


def record_login_failure(request, username):
    with transaction.atomic():
        user = User.objects.select_for_update().filter(username=username).first() if username else None
        before = None
        after = None
        if user is not None:
            before = {
                "failed_login_attempts": user.failed_login_attempts,
                "is_locked": user.is_locked,
                "is_active": user.is_active,
            }
            if user.is_active and not user.is_locked:
                user.failed_login_attempts += 1
                if user.failed_login_attempts >= 5:
                    user.is_locked = True
                    user.is_active = False
                user.save(update_fields=["failed_login_attempts", "is_locked", "is_active"])
            after = {
                "failed_login_attempts": user.failed_login_attempts,
                "is_locked": user.is_locked,
                "is_active": user.is_active,
            }
        return record_audit(
            request=request,
            actor=user,
            action="auth.login_failed",
            obj=user,
            object_type="User" if user else "AuthenticationAttempt",
            object_id=user.pk if user else (username or "unknown")[:64],
            before=before,
            after=after,
            details={"username": username or ""},
        )


def record_login_success(request, user):
    before = {"failed_login_attempts": user.failed_login_attempts}
    if user.failed_login_attempts:
        user.failed_login_attempts = 0
        user.save(update_fields=["failed_login_attempts"])
    after = {"failed_login_attempts": user.failed_login_attempts}
    return record_audit(
        request=request,
        actor=user,
        action="auth.login",
        obj=user,
        before=before,
        after=after,
    )
