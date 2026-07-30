from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .models import User
from . import db

profile_bp = Blueprint('profile', __name__)


@profile_bp.route('', methods=['GET'])
@jwt_required()
def get_profile():
    identity = get_jwt_identity()
    user = User.query.get_or_404(identity['id'])
    return jsonify({'id': user.id, 'name': user.name, 'email': user.email, 'is_admin': user.is_admin})


@profile_bp.route('', methods=['PUT'])
@jwt_required()
def update_profile():
    identity = get_jwt_identity()
    user = User.query.get_or_404(identity['id'])
    data = request.get_json() or {}
    user.name = data.get('name', user.name)
    user.email = data.get('email', user.email)
    if data.get('password'):
        user.set_password(data['password'])
    db.session.commit()
    return jsonify({'message': 'updated', 'user': {'id': user.id, 'name': user.name, 'email': user.email}})
