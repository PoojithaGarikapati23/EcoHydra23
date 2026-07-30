from datetime import datetime
from flask import jsonify
from ml.predictor import predict_wqi
from models.prediction import Prediction
from models.prediction_history import PredictionHistory
from database import db


class PredictionService:
    @staticmethod
    def create_prediction(user_id, data):
        features = {
            "ph": data.get("ph"),
            "turbidity": data.get("turbidity"),
            "temperature": data.get("temperature"),
            "dissolved_oxygen": data.get("dissolved_oxygen"),
            "conductivity": data.get("conductivity"),
            "nitrate": data.get("nitrate"),
        }
        wqi, status = predict_wqi(features)
        prediction = Prediction(
            user_id=user_id,
            ph=features["ph"],
            turbidity=features["turbidity"],
            temperature=features["temperature"],
            dissolved_oxygen=features["dissolved_oxygen"],
            conductivity=features["conductivity"],
            nitrate=features["nitrate"],
            wqi=wqi,
            status=status,
            created_at=datetime.utcnow().isoformat(),
        )
        db.session.add(prediction)
        history = PredictionHistory(user_id=user_id, result=f"WQI {wqi} - {status}", created_at=datetime.utcnow().isoformat())
        db.session.add(history)
        db.session.commit()
        return prediction, None

    @staticmethod
    def get_history(user_id):
        return PredictionHistory.query.filter_by(user_id=user_id).order_by(PredictionHistory.id.desc()).all(), None
