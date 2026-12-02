import json
import logging
import threading
import time

from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import close_old_connections

from tracking.services import ingest_heartbeat, ingest_scan, refresh_runtime_state

logger = logging.getLogger("tracking")


def build_client(client_id):
    import paho.mqtt.client as mqtt

    try:
        return mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_id)
    except AttributeError:
        return mqtt.Client(client_id=client_id)


class Command(BaseCommand):
    help = "Subscribe to factory reader scans and heartbeats."

    def handle(self, *args, **options):
        def on_connect(client, userdata, flags, reason_code, properties=None):
            code = getattr(reason_code, "value", reason_code)
            if code != 0:
                logger.error("MQTT connect failed: %s", reason_code)
                return
            client.subscribe("factory/+/scans")
            client.subscribe("factory/+/status")
            self.stdout.write(self.style.SUCCESS("Subscribed to factory/+/scans and factory/+/status"))

        def on_message(client, userdata, msg):
            close_old_connections()
            try:
                payload = json.loads(msg.payload.decode("utf-8"))
                parts = msg.topic.split("/")
                if len(parts) != 3 or parts[0] != "factory":
                    return
                reader_id = payload.get("reader_id") or parts[1]
                if parts[2] == "scans":
                    result = ingest_scan(
                        reader_id=reader_id,
                        tag_id=payload["tag_id"],
                        rssi=payload.get("rssi", -60),
                        ts=payload.get("ts"),
                    )
                    logger.info("scan %s %s -> %s", reader_id, payload.get("tag_id"), result["status"])
                elif parts[2] == "status":
                    ingest_heartbeat(reader_id=reader_id, ts=payload.get("ts"))
            except Exception:
                logger.exception("failed to handle %s", msg.topic)
            finally:
                close_old_connections()

        def maintenance():
            while True:
                close_old_connections()
                try:
                    refresh_runtime_state()
                except Exception:
                    logger.exception("reader health check failed")
                finally:
                    close_old_connections()
                time.sleep(15)

        threading.Thread(target=maintenance, daemon=True).start()
        client = build_client("factory-mqtt-consumer")
        client.on_connect = on_connect
        client.on_message = on_message
        client.reconnect_delay_set(min_delay=1, max_delay=30)
        self.stdout.write(f"Connecting to MQTT {settings.MQTT_BROKER_HOST}:{settings.MQTT_BROKER_PORT}")
        client.connect(settings.MQTT_BROKER_HOST, settings.MQTT_BROKER_PORT, keepalive=60)
        client.loop_forever()
