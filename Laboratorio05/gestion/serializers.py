# gestion/serializers.py
from rest_framework import serializers
from .models import Aula, Profesor, Asignacion


class AulaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Aula
        fields = '__all__'


class ProfesorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profesor
        fields = '__all__'


class AsignacionSerializer(serializers.ModelSerializer):
    profesor_nombre = serializers.CharField(source="profesor.nombre", read_only=True)
    aula_nombre = serializers.CharField(source="aula.nombre", read_only=True)

    class Meta:
        model = Asignacion
        fields = "__all__"
