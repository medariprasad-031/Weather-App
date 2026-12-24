import requests

url = 'https://geocoding-api.open-meteo.com/v1/search?name=Hyderabad&count=1&language=en&format=json'

response = requests.get(url)
response.raise_for_status()

data = response.json()
latitude = data['results'][0]['latitude']
longitude = data['results'][0]['longitude']

print(data)
print("Latitude:", latitude)
print("Longitude:", longitude)

weather_url = 'https://api.open-meteo.com/v1/forecast'

params = {
    'latitude': latitude,
    'longitude': longitude,
    'current': 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code'
}

response = requests.get(weather_url, params=params)
response.raise_for_status()

data = response.json()

temperature = data['current']['temperature_2m']
humidity = data['current']['relative_humidity_2m']
wind_speed = data['current']['wind_speed_10m']
weather_code = data['current']['weather_code']
weather_descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    61: "Slight rain",
    95: "Thunderstorm",
}

description = weather_descriptions.get(weather_code,"Unknown weather conditions")

print("Temperature:", temperature)
print("Humidity:", humidity)
print("Wind Speed:", wind_speed)
print("Weather Code:", weather_code)
print("Description:", description)






