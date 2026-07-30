from flask import Blueprint, jsonify, request
from services.admin_service import AdminService
from utils.auth import get_current_user

bp = Blueprint("admin", __name__, url_prefix="/api")


def _admin_required():
    user = get_current_user()
    if not user or user.role != "admin":
        return None, (jsonify({"error": "Admin access required"}), 403)
    return user, None


@bp.route("/users", methods=["GET"])
def list_users():
    user, err = _admin_required()
    if err:
        return err
    users = AdminService.list_users()
    return jsonify({"users": [u.to_dict() for u in users]})


@bp.route("/users/<int:user_id>", methods=["PUT"])
def update_user(user_id):
    user, err = _admin_required()
    if err:
        return err
    data = request.get_json(silent=True) or {}
    updated = AdminService.update_user(user_id, data)
    if not updated:
        return jsonify({"error": "User not found"}), 404
    return jsonify({"user": updated.to_dict()})


@bp.route("/users/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    user, err = _admin_required()
    if err:
        return err
    deleted = AdminService.delete_user(user_id)
    if not deleted:
        return jsonify({"error": "User not found"}), 404
    return jsonify({"message": "User deleted"})
