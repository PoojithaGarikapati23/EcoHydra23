from flask import Blueprint, request, jsonify
import os
import requests

weather_bp = Blueprint('weather', __name__)


@weather_bp.route('', methods=['GET'])
def get_weather():
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    if not lat or not lon:
        return jsonify({'message': 'lat and lon query params required'}), 400
    key = os.getenv('OPENWEATHER_API_KEY')
    if not key:
        return jsonify({'message': 'OpenWeather API key not configured'}), 500
    url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={key}&units=metric"
    resp = requests.get(url)
    if resp.status_code != 200:
        return jsonify({'message': 'OpenWeather error', 'details': resp.text}), resp.status_code
    return jsonify(resp.json())
