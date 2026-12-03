from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer


def notify_dashboard_update(zone_ids=None, plant_ids=None):
    channel_layer = get_channel_layer()
    if channel_layer is None:
        return

    groups = {"dashboard_global"}
    zone_ids = {zone_id for zone_id in (zone_ids or ()) if zone_id is not None}
    plant_ids = set(plant_ids or ())
    if zone_ids or plant_ids:
        from tracking.models import Zone

        plant_ids.update(
            Zone.objects.filter(pk__in=zone_ids).values_list("plant_id", flat=True)
        )
        groups.update(f"dashboard_zone_{zone_id}" for zone_id in zone_ids)
        groups.update(f"dashboard_plant_{plant_id}" for plant_id in plant_ids)

    for group in groups:
        async_to_sync(channel_layer.group_send)(
            group,
            {"type": "dashboard.update", "scope": group},
        )
