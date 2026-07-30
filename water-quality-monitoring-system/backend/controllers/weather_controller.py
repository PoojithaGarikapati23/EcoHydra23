from flask import Blueprint, jsonify, request
from services.weather_service import WeatherService

bp = Blueprint("weather", __name__, url_prefix="/api")


@bp.route("/weather", methods=["GET"])
def weather():
    city = request.args.get("city") or request.args.get("q") or "Guntur"
    try:
        payload = WeatherService.get_weather(city)
        return jsonify(payload)
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


@bp.route("/forecast", methods=["GET"])
def forecast():
    city = request.args.get("city") or request.args.get("q") or "Guntur"
    try:
        payload = WeatherService.get_forecast(city)
        return jsonify(payload)
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500
