from django.db.models import Q

from tracking.models import Asset, Zone


def is_admin(user):
    return bool(user and user.is_authenticated and (user.is_superuser or user.role == user.Role.ADMIN))


def zones_for(user):
    if is_admin(user):
        return Zone.objects.all()
    return user.zones.all()


def visible_assets(user):
    qs = Asset.objects.select_related("last_zone")
    if is_admin(user):
        return qs
    zone_ids = user.zones.values_list("id", flat=True)
    in_scope = (
        Q(last_zone_id__in=zone_ids)
        | Q(movements__from_zone_id__in=zone_ids)
        | Q(movements__to_zone_id__in=zone_ids)
    )
    if user.role == user.Role.SUPERVISOR:
        in_scope = in_scope | Q(last_zone__isnull=True)
    return qs.filter(in_scope).distinct()
