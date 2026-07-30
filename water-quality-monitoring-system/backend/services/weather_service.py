import json
from datetime import datetime
import requests
from flask import current_app
from models.weather_cache import WeatherCache
from database import db


class WeatherService:
    @staticmethod
    def get_weather(city):
        cache = WeatherCache.query.filter_by(city=city).first()
        if cache:
            return json.loads(cache.data)
        if not current_app.config.get("OPENWEATHER_API_KEY"):
            return {
                "name": city,
                "main": {"temp": 30, "humidity": 55, "pressure": 1008, "feels_like": 30},
                "wind": {"speed": 12, "deg": 45},
                "visibility": 10000,
                "weather": [{"description": "Clear skies"}],
                "sys": {"sunrise": 0, "sunset": 0},
                "aqi": 50,
            }
        url = f"{current_app.config['OPENWEATHER_BASE_URL']}/weather"
        response = requests.get(url, params={"q": city, "units": "metric", "appid": current_app.config["OPENWEATHER_API_KEY"]}, timeout=10)
        response.raise_for_status()
        payload = response.json()
        cache_entry = WeatherCache(city=city, data=json.dumps(payload), created_at=datetime.utcnow().isoformat())
        db.session.add(cache_entry)
        db.session.commit()
        return payload

    @staticmethod
    def get_forecast(city):
        if not current_app.config.get("OPENWEATHER_API_KEY"):
            return {"list": []}
        url = f"{current_app.config['OPENWEATHER_BASE_URL']}/forecast"
        response = requests.get(url, params={"q": city, "units": "metric", "appid": current_app.config["OPENWEATHER_API_KEY"]}, timeout=10)
        response.raise_for_status()
        return response.json()
