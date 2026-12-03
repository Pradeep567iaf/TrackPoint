from django.db.models import Q

from tracking.models import Asset, Zone


def is_super_admin(user):
    return bool(user and user.is_authenticated and (user.is_superuser or user.role == user.Role.SUPER_ADMIN))


def is_plant_admin(user):
    return bool(
        user
        and user.is_authenticated
        and user.role == user.Role.PLANT_ADMIN
        and user.plant_id is not None
    )


def is_admin(user):
    return is_super_admin(user) or is_plant_admin(user)


def zones_for(user):
    if is_super_admin(user):
        return Zone.objects.all()
    if not user or not user.is_authenticated or user.plant_id is None:
        return Zone.objects.none()
    if is_plant_admin(user):
        return Zone.objects.filter(plant_id=user.plant_id)
    return user.zones.filter(plant_id=user.plant_id)


def visible_assets(user):
    qs = Asset.objects.select_related("last_zone")
    if is_super_admin(user):
        return qs
    zone_ids = zones_for(user).values_list("id", flat=True)
    in_scope = (
        Q(last_zone_id__in=zone_ids)
        | Q(is_checked_out=True, checked_out_from_zone_id__in=zone_ids)
    )
    return qs.filter(in_scope).distinct()
