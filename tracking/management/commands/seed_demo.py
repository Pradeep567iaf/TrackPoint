import os

from django.core.management.base import BaseCommand, CommandError
from django.utils import timezone

from tracking.models import Asset, Plant, Reader, User, Zone

ZONES = [
    ("STORES", "Stores"),
    ("ASSEMBLY", "Assembly"),
    ("SHIPPING", "Shipping"),
]
READERS = [
    ("RDR-STORES", "STORES", "Stores reader"),
    ("RDR-ASSEMBLY", "ASSEMBLY", "Assembly reader"),
    ("RDR-SHIPPING", "SHIPPING", "Shipping reader"),
]
ASSETS = [
    ("Steel Coil A", "TAG-001", Asset.Category.RAW, "Stores team"),
    ("Motor Housing", "TAG-002", Asset.Category.WIP, "Line 2"),
    ("Control PCB", "TAG-003", Asset.Category.FG, "QA"),
    ("Pallet Jack 4", "TAG-004", Asset.Category.TOOL, "Stores team"),
    ("Gearbox Case", "TAG-005", Asset.Category.WIP, "Line 1"),
    ("Finished Crate 12", "TAG-006", Asset.Category.FG, "Dispatch"),
    ("Torque Wrench", "TAG-007", Asset.Category.TOOL, "Maintenance"),
    ("Shipping Tote 7", "TAG-008", Asset.Category.RAW, "Receiving"),
]


class Command(BaseCommand):
    help = "Create demo zones, readers, assets, and users."

    def handle(self, *args, **options):
        password_variables = {
            "superadmin": "DEMO_SUPERADMIN_PASSWORD",
            "plantadmin": "DEMO_PLANTADMIN_PASSWORD",
            "zonemanager": "DEMO_ZONEMANAGER_PASSWORD",
            "operator": "DEMO_OPERATOR_PASSWORD",
            "viewer": "DEMO_VIEWER_PASSWORD",
        }
        passwords = {
            username: os.environ.get(variable)
            for username, variable in password_variables.items()
        }
        missing_passwords = [
            variable
            for username, variable in password_variables.items()
            if not passwords[username]
        ]
        if missing_passwords:
            raise CommandError(
                "Set demo account passwords in the environment: "
                + ", ".join(missing_passwords)
            )

        plant, _created = Plant.objects.get_or_create(
            code="default-plant",
            defaults={"name": "Default Plant"},
        )
        plant.name = "Default Plant"
        plant.save(update_fields=["name"])
        zones = {}
        for code, name in ZONES:
            zone, _created = Zone.objects.get_or_create(
                code=code,
                defaults={"name": name, "plant": plant},
            )
            zone.name = name
            zone.plant = plant
            zone.save(update_fields=["name", "plant"])
            zones[code] = zone

        for reader_id, code, name in READERS:
            Reader.objects.update_or_create(
                reader_id=reader_id,
                defaults={"zone": zones[code], "name": name},
            )

        seen_at = timezone.now()
        for index, (name, tag_id, category, assigned_to) in enumerate(ASSETS):
            zone = zones[READERS[index % len(READERS)][1]]
            Asset.objects.update_or_create(
                tag_id=tag_id,
                defaults={
                    "name": name,
                    "category": category,
                    "assigned_to": assigned_to,
                    "last_zone": zone,
                    "last_seen_at": seen_at,
                    "unseen_alert": False,
                },
            )

        self._user(
            "superadmin",
            passwords["superadmin"],
            User.Role.SUPER_ADMIN,
            list(zones.values()),
            plant=plant,
            staff=True,
            superuser=True,
        )
        self._user(
            "plantadmin",
            passwords["plantadmin"],
            User.Role.PLANT_ADMIN,
            list(zones.values()),
            plant=plant,
        )
        self._user(
            "zonemanager",
            passwords["zonemanager"],
            User.Role.ZONE_MANAGER,
            [zones["STORES"], zones["ASSEMBLY"]],
            plant=plant,
        )
        self._user(
            "operator",
            passwords["operator"],
            User.Role.OPERATOR,
            [zones["SHIPPING"]],
            plant=plant,
        )
        self._user(
            "viewer",
            passwords["viewer"],
            User.Role.VIEWER,
            list(zones.values()),
            plant=plant,
        )
        self.stdout.write(self.style.SUCCESS("Demo data ready."))
        self.stdout.write("superadmin (DEMO_SUPERADMIN_PASSWORD)   plant-wide, full access")
        self.stdout.write("plantadmin (DEMO_PLANTADMIN_PASSWORD)   assigned plant, full plant access")
        self.stdout.write("zonemanager (DEMO_ZONEMANAGER_PASSWORD) STORES + ASSEMBLY")
        self.stdout.write("operator (DEMO_OPERATOR_PASSWORD)       SHIPPING, manual asset actions")
        self.stdout.write("viewer (DEMO_VIEWER_PASSWORD)           all zones, read-only")

    def _user(self, username, password, role, zone_list, plant, staff=False, superuser=False):
        user, _created = User.objects.get_or_create(username=username)
        user.role = role
        user.plant = plant
        user.is_staff = staff
        user.is_superuser = superuser
        user.set_password(password)
        user.save()
        user.zones.set(zone_list)
