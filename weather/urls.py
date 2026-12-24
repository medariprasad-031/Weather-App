from django.urls import path
from . import views

urlpatterns = [
    path('weather/', views.weather_list, name='weather_list'),
    path('weather/current/', views.current_weather, name='current_weather'),
]