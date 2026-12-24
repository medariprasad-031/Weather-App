from django.contrib import admin
from .models import WeatherHistory

@admin.register(WeatherHistory)
class WeatherHistoryAdmin(admin.ModelAdmin):
    list_display = (
        'city',
        'temperature',
        'humidity',
        'wind_speed',
        'description',
        'searched_at'
    )