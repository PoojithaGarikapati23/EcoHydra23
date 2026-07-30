from flask import Blueprint, request, jsonify
from . import db
from .models import User
from flask_jwt_extended import create_access_token
from datetime import timedelta

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    if not email or not password or not name:
        return jsonify({'message': 'name, email and password required'}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({'message': 'Email already registered'}), 400
    user = User(name=name, email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    token = create_access_token(identity={'id': user.id, 'email': user.email, 'is_admin': user.is_admin}, expires_delta=timedelta(days=7))
    return jsonify({'message': 'User created', 'user': {'id': user.id, 'name': user.name, 'email': user.email}, 'access_token': token}), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email')
    password = data.get('password')
    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({'message': 'Invalid credentials'}), 401
    token = create_access_token(identity={'id': user.id, 'email': user.email, 'is_admin': user.is_admin})
    return jsonify({'access_token': token, 'user': {'id': user.id, 'name': user.name, 'email': user.email, 'is_admin': user.is_admin}})


@auth_bp.route('/admin/login', methods=['POST'])
def admin_login():
    data = request.get_json() or {}
    email = data.get('email')
    password = data.get('password')
    user = User.query.filter_by(email=email, is_admin=True).first()
    if not user or not user.check_password(password):
        return jsonify({'message': 'Invalid admin credentials'}), 401
    token = create_access_token(identity={'id': user.id, 'email': user.email, 'is_admin': user.is_admin})
    return jsonify({'access_token': token, 'user': {'id': user.id, 'name': user.name, 'email': user.email, 'is_admin': user.is_admin}})


@auth_bp.route('/forgot-password', methods=['POST'])
def forgot_password():
    data = request.get_json() or {}
    email = data.get('email')
    # For now just respond OK — implement email flow later
    return jsonify({'message': 'If the email is registered, you will receive password reset instructions.'})
