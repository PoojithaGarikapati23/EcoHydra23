from database import db


class WaterRecord(db.Model):
    __tablename__ = "water_records"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, nullable=False)
    location = db.Column(db.String(120), nullable=False)
    ph = db.Column(db.Float, nullable=False)
    turbidity = db.Column(db.Float, nullable=False)
    temperature = db.Column(db.Float, nullable=False)
    dissolved_oxygen = db.Column(db.Float, nullable=False)
    conductivity = db.Column(db.Float, nullable=False)
    nitrate = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.String(50), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "location": self.location,
            "ph": self.ph,
            "turbidity": self.turbidity,
            "temperature": self.temperature,
            "dissolved_oxygen": self.dissolved_oxygen,
            "conductivity": self.conductivity,
            "nitrate": self.nitrate,
            "created_at": self.created_at,
        }
