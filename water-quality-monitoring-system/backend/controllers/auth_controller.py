from flask import Blueprint, jsonify, request
from services.auth_service import AuthService
from utils.auth import create_token, get_current_user

bp = Blueprint("auth", __name__, url_prefix="/api")


@bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}
    user, err = AuthService.register(data)
    if err:
        return err
    token = create_token(user)
    return jsonify({"message": "User registered", "token": token, "user": user.to_dict()}), 201


@bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    user, err = AuthService.login(data)
    if err:
        return err
    token = create_token(user)
    return jsonify({"message": "Login successful", "token": token, "user": user.to_dict()})


@bp.route("/profile", methods=["GET"])
def profile():
    user = get_current_user()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401
    return jsonify({"user": user.to_dict()})
