from django.db import models

# Create your models here.

class WeatherHistory(models.Model):
    city = models.CharField(max_length = 100)
    temperature = models.FloatField()
    humidity = models.IntegerField()
    wind_speed = models.FloatField()
    description = models.CharField(max_length = 200)
    searched_at = models.DateTimeField(auto_now_add = True)

    def __str__(self):
        return self.city