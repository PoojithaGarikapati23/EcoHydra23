from flask import Blueprint, jsonify, request
from services.water_service import WaterService
from utils.auth import get_current_user

bp = Blueprint("water", __name__, url_prefix="/api")


@bp.route("/water-record", methods=["POST"])
def create_water_record():
    user = get_current_user()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401
    data = request.get_json(silent=True) or {}
    record = WaterService.create_record(user.id, data)
    return jsonify({"record": record.to_dict()}), 201


@bp.route("/water-records", methods=["GET"])
def list_water_records():
    user = get_current_user()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401
    records = WaterService.list_records(user.id)
    return jsonify({"records": [record.to_dict() for record in records]})


@bp.route("/water-record/<int:record_id>", methods=["PUT"])
def update_water_record(record_id):
    user = get_current_user()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401
    data = request.get_json(silent=True) or {}
    record = WaterService.update_record(record_id, user.id, data)
    if not record:
        return jsonify({"error": "Record not found"}), 404
    return jsonify({"record": record.to_dict()})


@bp.route("/water-record/<int:record_id>", methods=["DELETE"])
def delete_water_record(record_id):
    user = get_current_user()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401
    record = WaterService.delete_record(record_id, user.id)
    if not record:
        return jsonify({"error": "Record not found"}), 404
    return jsonify({"message": "Deleted"})
