from datetime import datetime
from database import db
from models.water_record import WaterRecord


class WaterService:
    @staticmethod
    def create_record(user_id, data):
        record = WaterRecord(
            user_id=user_id,
            location=data.get("location", "Unknown"),
            ph=data.get("ph"),
            turbidity=data.get("turbidity"),
            temperature=data.get("temperature"),
            dissolved_oxygen=data.get("dissolved_oxygen"),
            conductivity=data.get("conductivity"),
            nitrate=data.get("nitrate"),
            created_at=datetime.utcnow().isoformat(),
        )
        db.session.add(record)
        db.session.commit()
        return record

    @staticmethod
    def list_records(user_id):
        return WaterRecord.query.filter_by(user_id=user_id).order_by(WaterRecord.id.desc()).all()

    @staticmethod
    def update_record(record_id, user_id, data):
        record = WaterRecord.query.filter_by(id=record_id, user_id=user_id).first()
        if not record:
            return None
        for key in ["location", "ph", "turbidity", "temperature", "dissolved_oxygen", "conductivity", "nitrate"]:
            if key in data:
                setattr(record, key, data[key])
        db.session.commit()
        return record

    @staticmethod
    def delete_record(record_id, user_id):
        record = WaterRecord.query.filter_by(id=record_id, user_id=user_id).first()
        if not record:
            return None
        db.session.delete(record)
        db.session.commit()
        return record
