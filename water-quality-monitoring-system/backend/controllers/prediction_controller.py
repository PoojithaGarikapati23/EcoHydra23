from flask import Blueprint, jsonify, request
from services.prediction_service import PredictionService
from utils.auth import get_current_user

bp = Blueprint("prediction", __name__, url_prefix="/api")


@bp.route("/predict", methods=["POST"])
def predict():
    user = get_current_user()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401
    data = request.get_json(silent=True) or {}
    prediction, err = PredictionService.create_prediction(user.id, data)
    if err:
        return err
    return jsonify({"prediction": prediction.to_dict()})


@bp.route("/history", methods=["GET"])
def history():
    user = get_current_user()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401
    records, err = PredictionService.get_history(user.id)
    if err:
        return err
    return jsonify({"history": [record.to_dict() for record in records]})
