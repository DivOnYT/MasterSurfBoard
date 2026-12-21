import os

from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

from api.models import Users

UserModel = get_user_model()

User = [
    {
        'Nom': 'Côme',
        'prenom': "d'Hérouville",
        "pseudo": "DivOnYT",
        "Account_Creation": 11022006,
        "avatar": "salut",
        "sub_plan": "Premium",
        "Sex": 0,
        "tags": [
            "ProSurfer",
            "ClassicSurfer",
            "Skater"
        ]
    },
    {
        'Nom': 'Artus',
        'prenom': "d'Hérouville",
        "pseudo": "Dark Vador",
        "Account_Creation": 11022006,
        "avatar": "salut",
        "sub_plan": "Premium",
        "Sex": 0,
        "tags": [
            "ProSurfer",
            "ClassicSurfer",
            "Skater"
        ]
    },
    {
        'Nom': 'Roch',
        'prenom': "d'Hérouville",
        "pseudo": "Patator",
        "Account_Creation": 11022006,
        "avatar": "salut",
        "sub_plan": "Premium",
        "Sex": 1,
        "tags": [
            "ProSurfer",
            "ClassicSurfer",
            "Skater"
        ]
    }
]

ADMIN_ID = 'admin-oc'


class Command(BaseCommand):
    help = 'Initialize project for local development'

    def handle(self, *args, **options):
        admin_password = os.environ.get('DJANGO_ADMIN_PASSWORD')
        if not admin_password:
            raise RuntimeError('DJANGO_ADMIN_PASSWORD must be set to initialize the admin account.')
        admin_email = os.environ.get('DJANGO_ADMIN_EMAIL')
        if not admin_email:
            raise RuntimeError('DJANGO_ADMIN_EMAIL must be set to initialize the admin account.')

        self.stdout.write(self.style.MIGRATE_HEADING(self.help))

        Users.objects.all().delete()

        for data in User:
            category = Users.objects.create(Nom=data['Nom'],
                                            Prenom=data['prenom'],
                                            pseudo=data["pseudo"],
                                            Account_creation=data["Account_Creation"],
                                            avatar=data["avatar"],
                                            sub_plan=data["sub_plan"],
                                            Sex=data["Sex"],
                                            tags=data["tags"])

        UserModel.objects.create_superuser(ADMIN_ID, admin_email, admin_password)

        self.stdout.write(self.style.SUCCESS("All Done !"))
