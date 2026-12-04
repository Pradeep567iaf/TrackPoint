.# Factory asset tracker

RFID zone tracking demo: a reader simulator, an MQTT consumer, and a Django REST API with zone-scoped roles.

## What it does

- Three readers (`RDR-STORES`, `RDR-ASSEMBLY`, `RDR-SHIPPING`) publish scans to `factory/{reader_id}/scans` and a heartbeat to `factory/{reader_id}/status` every 30 seconds.
- The consumer drops a repeat read of the same tag at the same reader within 10 seconds.
- A tag seen in a new zone creates a `Movement`.
- A reader with no heartbeat for 90 seconds is marked offline. Pass `--stop RDR-SHIPPING` to the simulator to try that.
- Assets with no scan for 10 minutes (change `UNSEEN_THRESHOLD_MINUTES`) are flagged.
- JWT APIs for assets, movement history, zone counts, and reader status, backed by PostgreSQL.
- Roles: Super Admin has global access. Plant Admin manages assets, readers, zones, and users only within the assigned plant; Plant Admins can assign existing roles and view audit logs, but cannot create or edit role definitions or grant Super Admin access. Zone Managers can create/edit assets in assigned zones, manually check assets in/out, acknowledge alerts there, and download zone-scoped reports. Operators can perform the manual asset actions but cannot create/edit assets or download reports. Viewers have read-only access to assigned zones and can download reports.
- Plant-scoped REST APIs and dashboard pages are available for user management, existing role assignment, and audit-log viewing. Only Super Admins can create or edit custom role definitions and permissions.
- A responsive React dashboard with a live zone board, searchable asset inventory, movement timelines, reader status, unseen-asset alerts, and access-management pages.
- Django Channels WebSocket refreshes after scan, heartbeat, asset, or runtime-status updates, with zone-scoped groups on Redis.
- Plant Admins can deactivate assets and bulk-import a UTF-8 CSV within their plant; supported columns are `name`, `tag_id`, and `category`, with optional `assigned_to` and `zone`.
- Celery Beat writes yesterday's movement workbook at 00:10. Super Admins can generate a report immediately from the dashboard.

## Run the full stack with Docker Compose

Requirements: Docker Engine with Docker Compose v2.

If you do not already have a local environment file, copy the example and replace the secret/password placeholders with unique values. Set `PUBLIC_DOMAIN` to the hostname you will use for a public deployment:

```powershell
Copy-Item .env.example .env
```

For a public deployment, point the hostname's DNS A/AAAA record at the server and allow inbound TCP ports 80 and 443. Caddy automatically obtains and renews the HTTPS certificate. Keep `DJANGO_DEBUG=0` and do not expose the Daphne port directly.

Start Caddy (HTTPS reverse proxy), Django/Daphne (ASGI), PostgreSQL, Redis, Mosquitto, the MQTT consumer, reader simulator, Celery worker, and Celery Beat with one command:

```powershell
docker compose up --build -d
```

Load the sample plant, assets, and accounts in another terminal. The command requires the `DEMO_*_PASSWORD` environment variables from `.env`:

```powershell
docker compose exec web python manage.py seed_demo
```

Open `https://<PUBLIC_DOMAIN>/dashboard/`. With the example's `PUBLIC_DOMAIN=localhost`, use `https://localhost/dashboard/`; Caddy uses a locally issued certificate for localhost, which may need to be trusted by your browser. The simulator publishes scans and heartbeats to Mosquitto automatically, the MQTT consumer records them, and the dashboard receives live updates over Daphne/WebSockets. Check `docker compose logs -f simulator mqtt_consumer web` if scans are not appearing.

PostgreSQL and Redis data, Mosquitto persistence, Caddy certificates, and generated reports are stored in Docker volumes. `docker compose down` stops the services without deleting data; `docker compose down --volumes` deletes the persistent data.

### Use PostgreSQL installed on Windows

The local `.env` uses `POSTGRES_HOST=localhost`, `POSTGRES_PORT=5432`, and the `trackpoint` database/user. Start your PostgreSQL service, open SQL Shell (psql) or pgAdmin as the PostgreSQL administrator, then create the application role and database. Use the exact `POSTGRES_PASSWORD` value from your ignored local `.env`:

```sql
CREATE ROLE trackpoint WITH LOGIN PASSWORD '<POSTGRES_PASSWORD from .env>';
CREATE DATABASE trackpoint OWNER trackpoint;
```

For Redis and Mosquitto in containers while Django/PostgreSQL run locally, start just those services:

```powershell
docker compose up -d redis mosquitto
```

Then, from the repository root (this direct `runserver` path is for local development only; use the Compose deployment above for the HTTPS/ASGI assignment):

```powershell
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py seed_demo
.\.venv\Scripts\python.exe manage.py collectstatic --noinput
.\.venv\Scripts\python.exe manage.py runserver
```

The existing `db.sqlite3` is left untouched; its records are not automatically copied into PostgreSQL. `seed_demo` creates fresh sample data and reads the demo account passwords from `.env`.

## Sign in

| User | Password environment variable | Role and scope |
| --- | --- | --- |
| superadmin | `DEMO_SUPERADMIN_PASSWORD` | Super Admin, all zones |
| plantadmin | `DEMO_PLANTADMIN_PASSWORD` | Plant Admin, all zones in the assigned plant |
| zonemanager | `DEMO_ZONEMANAGER_PASSWORD` | Zone Manager, Stores and Assembly |
| operator | `DEMO_OPERATOR_PASSWORD` | Operator, Shipping |
| viewer | `DEMO_VIEWER_PASSWORD` | Viewer, all zones |

Dashboard: `https://<PUBLIC_DOMAIN>/dashboard/` when running with Compose.

Token: `POST /api/auth/token/` with `{"username", "password"}`.

The dashboard stores the access/refresh tokens in the current browser session, sends the access token as a Bearer token on API calls, and refreshes it when it expires. It then loads `/api/me/`; the returned permission codes and effective zones drive the navigation and page controls. API views deny access by default, check the permission for the requested action, and scope resource querysets to the user's zones. Authenticated permission refusals return `403` and are recorded as `access.denied` audit entries with the request IP.

Assets: `GET /api/assets/?zone=STORES&category=RAW&search=coil`

Movements: `GET /api/assets/{id}/movements/`

Zone counts: `GET /api/zones/summary/`

Readers: `GET /api/readers/?status=offline`
