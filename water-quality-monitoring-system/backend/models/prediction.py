from database import db


class Prediction(db.Model):
    __tablename__ = "predictions"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, nullable=False)
    ph = db.Column(db.Float, nullable=False)
    turbidity = db.Column(db.Float, nullable=False)
    temperature = db.Column(db.Float, nullable=False)
    dissolved_oxygen = db.Column(db.Float, nullable=False)
    conductivity = db.Column(db.Float, nullable=False)
    nitrate = db.Column(db.Float, nullable=False)
    wqi = db.Column(db.Integer, nullable=False)
    status = db.Column(db.String(20), nullable=False)
    created_at = db.Column(db.String(50), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "ph": self.ph,
            "turbidity": self.turbidity,
            "temperature": self.temperature,
            "dissolved_oxygen": self.dissolved_oxygen,
            "conductivity": self.conductivity,
            "nitrate": self.nitrate,
            "wqi": self.wqi,
            "status": self.status,
            "created_at": self.created_at,
        }
