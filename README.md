.# Factory asset tracker

RFID zone tracking demo: a reader simulator, an MQTT consumer, and a Django REST API with zone-scoped roles.

## What it does

- Three readers (`RDR-STORES`, `RDR-ASSEMBLY`, `RDR-SHIPPING`) publish scans to `factory/{reader_id}/scans` and a heartbeat to `factory/{reader_id}/status` every 30 seconds.
- The consumer drops a repeat read of the same tag at the same reader within 10 seconds.
- A tag seen in a new zone creates a `Movement`.
- A reader with no heartbeat for 90 seconds is marked offline. Pass `--stop RDR-SHIPPING` to the simulator to try that.
- Assets with no scan for 10 minutes (change `UNSEEN_THRESHOLD_MINUTES`) are flagged.
- JWT APIs for assets, movement history, zone counts, and reader status.
- Roles: Super Admin has global access. Plant Admin manages assets, readers, zones, and users only within the assigned plant; Plant Admins can assign existing roles and view audit logs, but cannot create or edit role definitions or grant Super Admin access. Zone Managers can create/edit assets in assigned zones, manually check assets in/out, acknowledge alerts there, and download zone-scoped reports. Operators can perform the manual asset actions but cannot create/edit assets or download reports. Viewers have read-only access to assigned zones and can download reports.
- Plant-scoped REST APIs and dashboard pages are available for user management, existing role assignment, and audit-log viewing. Only Super Admins can create or edit custom role definitions and permissions.
- A responsive React dashboard with a live zone board, searchable asset inventory, movement timelines, reader status, unseen-asset alerts, and access-management pages.
- Django Channels WebSocket refreshes after scan, heartbeat, asset, or runtime-status updates. Local development uses an in-memory channel layer.
- Plant Admins can deactivate assets and bulk-import a UTF-8 CSV within their plant; supported columns are `name`, `tag_id`, and `category`, with optional `assigned_to` and `zone`.
- Celery Beat writes yesterday's movement workbook at 00:10. Super Admins can generate a report immediately from the dashboard.

## Run without Docker

Install Node.js 20.19+ or 22.12+ and Python 3.10+ first. Build the React dashboard:

```powershell
cd frontend
npm install
npm run build
cd ..
```

Then start Django:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

Open http://127.0.0.1:8000/dashboard/ to use the app. The React bundle is served by Django from `static/dashboard/`. SQLite and Channels' in-memory layer are used by default, so the dashboard, API, and WebSocket do not need Docker or Redis. In-memory WebSocket events are intended for the single-process local development server. Copy `.env.example` to `.env` only if you want to customize settings.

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

| User | Password | Role and scope |
| --- | --- | --- |
| superadmin | SuperAdmin#12345 | Super Admin, all zones |
| plantadmin | PlantAdmin#12345 | Plant Admin, all zones in the assigned plant |
| zonemanager | ZoneManager#12345 | Zone Manager, Stores and Assembly |
| operator | Oper#12345 | Operator, Shipping |
| viewer | Viewer#12345 | Viewer, all zones |

Dashboard: http://127.0.0.1:8000/dashboard/

Token: `POST /api/auth/token/` with `{"username", "password"}`.

Assets: `GET /api/assets/?zone=STORES&category=RAW&search=coil`

Movements: `GET /api/assets/{id}/movements/`

Zone counts: `GET /api/zones/summary/`

Readers: `GET /api/readers/?status=offline`
