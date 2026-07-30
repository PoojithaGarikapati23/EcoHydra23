from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from . import db
from .models import Prediction
from .predictor import predict_water_quality

predictions_bp = Blueprint('predictions', __name__)


@predictions_bp.route('/predict', methods=['POST'])
@jwt_required(optional=True)
def predict():
    data = request.get_json() or {}
    # extract features with safe conversion
    def to_float(x):
        try:
            return float(x)
        except Exception:
            return None

    inputs = {
        'ph': to_float(data.get('ph')),
        'hardness': to_float(data.get('hardness')),
        'solids': to_float(data.get('solids')),
        'chloramines': to_float(data.get('chloramines')),
        'sulfate': to_float(data.get('sulfate')),
        'conductivity': to_float(data.get('conductivity')),
        'organic_carbon': to_float(data.get('organic_carbon')),
        'trihalomethanes': to_float(data.get('trihalomethanes')),
        'turbidity': to_float(data.get('turbidity'))
    }
    loc = data.get('location') or {}
    lat = loc.get('lat') or data.get('lat')
    lon = loc.get('lon') or data.get('lon')

    identity = get_jwt_identity()
    user_id = identity.get('id') if identity else None

    predicted_class, probability, details = predict_water_quality(inputs)

    pred = Prediction(
        user_id=user_id,
        ph=inputs['ph'],
        hardness=inputs['hardness'],
        solids=inputs['solids'],
        chloramines=inputs['chloramines'],
        sulfate=inputs['sulfate'],
        conductivity=inputs['conductivity'],
        organic_carbon=inputs['organic_carbon'],
        trihalomethanes=inputs['trihalomethanes'],
        turbidity=inputs['turbidity'],
        location_lat=lat,
        location_lon=lon,
        predicted_class=predicted_class,
        probability=probability
    )
    db.session.add(pred)
    db.session.commit()

    return jsonify({'id': pred.id, 'predicted_class': predicted_class, 'probability': probability, 'details': details}), 201


@predictions_bp.route('/history', methods=['GET'])
@jwt_required()
def history():
    identity = get_jwt_identity()
    user_id = identity['id']
    try:
        page = int(request.args.get('page', 1))
    except Exception:
        page = 1
    try:
        per_page = int(request.args.get('per_page', 20))
    except Exception:
        per_page = 20
    q = Prediction.query.filter_by(user_id=user_id).order_by(Prediction.created_at.desc())
    pag = q.paginate(page=page, per_page=per_page, error_out=False)
    items = [{
        'id': p.id,
        'ph': p.ph,
        'hardness': p.hardness,
        'solids': p.solids,
        'predicted_class': p.predicted_class,
        'probability': p.probability,
        'created_at': p.created_at.isoformat()
    } for p in pag.items]
    return jsonify({'predictions': items, 'total': pag.total})
