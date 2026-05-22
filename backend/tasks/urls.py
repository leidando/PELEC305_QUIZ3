from django.urls import path
from . import views

urlpatterns = [
    path('', views.task_list_create, name='task-list-create'),
    path('<int:pk>/', views.task_update, name='task-update'),
]
