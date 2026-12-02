"""Publish scan and heartbeat messages for three zone readers.

Assets wander between zones. Readers also emit a second read of the same tag
a fraction of a second later, the way a real antenna does.

Stop one reader to exercise the offline alert:

    python simulator/reader_simulator.py --stop RDR-SHIPPING
"""

import argparse
import json
import random
import threading
import time
from datetime import datetime, timezone

READERS = ["RDR-STORES", "RDR-ASSEMBLY", "RDR-SHIPPING"]
TAGS = [f"TAG-{index:03d}" for index in range(1, 9)]


def iso_now():
    return datetime.now(timezone.utc).isoformat()


def build_client(client_id):
    import paho.mqtt.client as mqtt

    try:
        return mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_id)
    except AttributeError:
        return mqtt.Client(client_id=client_id)


def main():
    parser = argparse.ArgumentParser(description="Simulate one RFID reader per factory zone.")
    parser.add_argument("--host", default="localhost")
    parser.add_argument("--port", type=int, default=1883)
    parser.add_argument("--interval", type=float, default=4.0, help="Seconds between scan cycles.")
    parser.add_argument(
        "--stop",
        action="append",
        default=[],
        help="Reader id to leave offline. Repeat the flag to stop more than one.",
    )
    args = parser.parse_args()
    stopped = {item.strip() for chunk in args.stop for item in chunk.split(",") if item.strip()}
    unknown = stopped - set(READERS)
    if unknown:
        raise SystemExit(f"Unknown reader id: {', '.join(sorted(unknown))}")
    active = [reader_id for reader_id in READERS if reader_id not in stopped]

    locations = {tag: READERS[index % len(READERS)] for index, tag in enumerate(TAGS)}
    client = build_client("reader-simulator")
    client.connect(args.host, args.port, keepalive=60)
    client.loop_start()
    time.sleep(0.4)

    def heartbeats():
        while True:
            now = iso_now()
            for reader_id in active:
                payload = {"reader_id": reader_id, "status": "online", "ts": now}
                client.publish(f"factory/{reader_id}/status", json.dumps(payload), qos=0)
            time.sleep(30)

    threading.Thread(target=heartbeats, daemon=True).start()
    print(f"Publishing for {', '.join(active) or '(none)'}")
    if stopped:
        print(f"Left offline: {', '.join(sorted(stopped))}")

    try:
        while True:
            if random.random() < 0.35:
                tag = random.choice(TAGS)
                choices = [reader_id for reader_id in READERS if reader_id != locations[tag]]
                locations[tag] = random.choice(choices)
                print(f"moved {tag} -> {locations[tag]}")

            for reader_id in active:
                present = [tag for tag, place in locations.items() if place == reader_id]
                if not present:
                    continue
                sample = random.sample(present, k=min(len(present), random.randint(1, 2)))
                for tag in sample:
                    payload = {
                        "reader_id": reader_id,
                        "tag_id": tag,
                        "rssi": random.randint(-75, -35),
                        "ts": iso_now(),
                    }
                    topic = f"factory/{reader_id}/scans"
                    client.publish(topic, json.dumps(payload), qos=0)
                    print(f"scan {reader_id} {tag} rssi={payload['rssi']}")
                    if random.random() < 0.45:
                        time.sleep(random.uniform(0.2, 1.2))
                        duplicate = dict(payload)
                        duplicate["ts"] = iso_now()
                        duplicate["rssi"] = max(-90, min(-20, payload["rssi"] + random.randint(-3, 3)))
                        client.publish(topic, json.dumps(duplicate), qos=0)
                        print(f"duplicate {reader_id} {tag}")
            time.sleep(args.interval)
    except KeyboardInterrupt:
        print("simulator stopped")
    finally:
        client.loop_stop()
        client.disconnect()


if __name__ == "__main__":
    main()
