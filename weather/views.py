import requests
from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import WeatherHistory
from .serializers import WeatherSerializer

# Create your views here.

@api_view(['GET'])
def weather_list(request):
    city = request.query_params.get('city')

    if city is not None and not city.strip():
        return Response(
            {"error": "City name cannot be empty"},
            status=status.HTTP_400_BAD_REQUEST
        )
    if city:
        weather = WeatherHistory.objects.filter(city__iexact=city)
    else:
        weather = WeatherHistory.objects.all()

    serializer = WeatherSerializer(weather, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def current_weather(request):
    city = request.query_params.get('city')
    geo_url = 'https://geocoding-api.open-meteo.com/v1/search'
    geo_params = {
        'name': city,
        'count' : 1,
        'language' : 'en',
        'format' : 'json'
    }
    response = requests.get(geo_url, params=geo_params)
    response.raise_for_status()
    data = response.json()
    if not data.get('results'):
        return Response({"error": "City not found"}, status=status.HTTP_404_NOT_FOUND)
    latitude = data['results'][0]['latitude']
    longitude = data['results'][0]['longitude']
    weather_url = 'https://api.open-meteo.com/v1/forecast'
    weather_params = {
        'latitude': latitude,
        'longitude': longitude,
        'current': 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
        'timezone': 'auto'
    }
    response = requests.get(weather_url, params=weather_params)
    response.raise_for_status()
    weather_data = response.json()
    timezone = weather_data['timezone']
    temperature = weather_data['current']['temperature_2m']
    humidity = weather_data['current']['relative_humidity_2m']
    wind_speed = weather_data['current']['wind_speed_10m']
    weather_code = weather_data['current']['weather_code']
    weather_descriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        61: "Slight rain",
        95: "Thunderstorm"
    }
    description = weather_descriptions.get(weather_code, "Unknown weather condition")
    WeatherHistory.objects.create(
        city = city,
        temperature = temperature, 
        humidity = humidity, 
        wind_speed = wind_speed, 
        description = description,
        )
    return Response({'city' : city, 'timezone': timezone, 'latitude' : latitude, 'longitude' : longitude, 'temperature' : temperature, 'humidity' : humidity, 'wind_speed': wind_speed, 'weather_code' : weather_code, 'description': description})