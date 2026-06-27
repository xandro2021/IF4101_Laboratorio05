# gestion/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AulaViewSet, ProfesorViewSet, AsignacionViewSet


router = DefaultRouter()
router.register(r'aulas', AulaViewSet)
router.register(r'profesores', ProfesorViewSet)
router.register(r'asignaciones', AsignacionViewSet)


urlpatterns = [
    path('api/', include(router.urls)),
]
