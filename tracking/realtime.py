from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer


def notify_dashboard_update():
    channel_layer = get_channel_layer()
    if channel_layer is not None:
        async_to_sync(channel_layer.group_send)(
            "dashboard_updates",
            {"type": "dashboard.update"},
        )
