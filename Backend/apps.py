import os
from django.apps import AppConfig

class BackendConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'Backend'
    path = os.path.dirname(os.path.abspath(__file__))

    def ready(self):
        import sys
        if 'runserver' in sys.argv:
            try:
                from .db import seed_database
                seed_database()
            except Exception as e:
                pass
