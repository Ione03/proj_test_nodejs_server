from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check, name='health-check'),
    path('files/', views.file_list, name='file-list'),
    path('files/upload/', views.file_upload, name='file-upload'),
    path('files/<int:pk>/delete/', views.file_delete, name='file-delete'),
]
