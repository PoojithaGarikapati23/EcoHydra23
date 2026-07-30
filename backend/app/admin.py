from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .models import User
from . import db

admin_bp = Blueprint('admin', __name__)


def is_admin_identity():
    identity = None
    try:
        identity = get_jwt_identity()
    except Exception:
        return False
    return bool(identity and identity.get('is_admin'))


@admin_bp.route('/users', methods=['GET'])
@jwt_required()
def list_users():
    if not is_admin_identity():
        return jsonify({'message': 'Admins only'}), 403
    users = User.query.all()
    out = [{'id': u.id, 'name': u.name, 'email': u.email, 'is_admin': u.is_admin, 'created_at': u.created_at.isoformat()} for u in users]
    return jsonify({'users': out})


@admin_bp.route('/users/<int:user_id>', methods=['GET'])
@jwt_required()
def get_user(user_id):
    if not is_admin_identity():
        return jsonify({'message': 'Admins only'}), 403
    u = User.query.get_or_404(user_id)
    return jsonify({'id': u.id, 'name': u.name, 'email': u.email, 'is_admin': u.is_admin})


@admin_bp.route('/users/<int:user_id>', methods=['PUT'])
@jwt_required()
def update_user(user_id):
    if not is_admin_identity():
        return jsonify({'message': 'Admins only'}), 403
    data = request.get_json() or {}
    u = User.query.get_or_404(user_id)
    u.name = data.get('name', u.name)
    u.email = data.get('email', u.email)
    u.is_admin = bool(data.get('is_admin', u.is_admin))
    db.session.commit()
    return jsonify({'message': 'updated'})


@admin_bp.route('/users/<int:user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    if not is_admin_identity():
        return jsonify({'message': 'Admins only'}), 403
    u = User.query.get_or_404(user_id)
    db.session.delete(u)
    db.session.commit()
    return jsonify({'message': 'deleted'})
