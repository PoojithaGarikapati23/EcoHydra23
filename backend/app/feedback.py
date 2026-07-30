from flask import Blueprint, request, jsonify
from . import db
from .models import Feedback
from flask_jwt_extended import jwt_required, get_jwt_identity

feedback_bp = Blueprint('feedback', __name__)


@feedback_bp.route('', methods=['POST'])
def create_feedback():
    data = request.get_json() or {}
    message = data.get('message')
    user_id = None
    try:
        identity = get_jwt_identity()
        user_id = identity.get('id') if identity else None
    except Exception:
        user_id = None
    fb = Feedback(user_id=user_id, message=message)
    db.session.add(fb)
    db.session.commit()
    return jsonify({'message': 'thanks'})
