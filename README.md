.# Factory asset tracker

RFID zone tracking demo: a reader simulator, an MQTT consumer, and a Django REST API with zone-scoped roles.

## What it does

- Three readers (`RDR-STORES`, `RDR-ASSEMBLY`, `RDR-SHIPPING`) publish scans to `factory/{reader_id}/scans` and a heartbeat to `factory/{reader_id}/status` every 30 seconds.
- The consumer drops a repeat read of the same tag at the same reader within 10 seconds.
- A tag seen in a new zone creates a `Movement`.
- A reader with no heartbeat for 90 seconds is marked offline. Pass `--stop RDR-SHIPPING` to the simulator to try that.
- Assets with no scan for 10 minutes (change `UNSEEN_THRESHOLD_MINUTES`) are flagged.
- JWT APIs for assets, movement history, zone counts, and reader status.
- Roles: admin (all zones), supervisor (assigned zones, can edit assets), operator (read-only on assigned zones).
- Celery Beat writes yesterday's movement workbook at 00:10. The dashboard button builds one immediately.

## Run without Docker

```powershell
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

Open http://127.0.0.1:8000/dashboard/ to use the app. It uses SQLite, so the dashboard and API do not need Docker, MQTT, or Redis. Copy `.env.example` to `.env` only if you want to customize the local settings.

### Optional: live reader simulation

The MQTT consumer and simulator need a Mosquitto broker listening on port 1883. Install and start Mosquitto directly on your machine, then run these in separate terminals:

```powershell
.\.venv\Scripts\Activate.ps1
python manage.py mqtt_consumer
```

In a third:

```powershell
.\.venv\Scripts\Activate.ps1
python simulator\reader_simulator.py --stop RDR-SHIPPING
```

### Optional: scheduled reports

Redis is only needed for the Celery worker and scheduled reports. Install and start Redis locally before running:

```powershell
celery -A config worker -l info
celery -A config beat -l info
```

The dashboard generate button and `python manage.py generate_movement_report` create a report directly and do not need Redis or Celery.

## Sign in

| User | Password | Scope |
| --- | --- | --- |
| admin | Admin#12345 | all zones |
| supervisor | Super#12345 | Stores and Assembly |
| operator | Oper#12345 | Shipping, read-only |

Dashboard: http://127.0.0.1:8000/dashboard/

Token: `POST /api/auth/token/` with `{"username", "password"}`.

Assets: `GET /api/assets/?zone=STORES&category=RAW&search=coil`

Movements: `GET /api/assets/{id}/movements/`

Zone counts: `GET /api/zones/summary/`

Readers: `GET /api/readers/?status=offline`
