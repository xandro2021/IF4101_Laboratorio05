# gestion/admin.py
from django.contrib import admin
from .models import Aula, Profesor, Asignacion

admin.site.register(Aula)
admin.site.register(Profesor)
admin.site.register(Asignacion)
