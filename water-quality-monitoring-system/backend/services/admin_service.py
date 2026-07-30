from models.user import User
from database import db


class AdminService:
    @staticmethod
    def list_users():
        return User.query.order_by(User.id.asc()).all()

    @staticmethod
    def update_user(user_id, data):
        user = User.query.get(user_id)
        if not user:
            return None
        for key in ["username", "email", "role"]:
            if key in data:
                setattr(user, key, data[key])
        db.session.commit()
        return user

    @staticmethod
    def delete_user(user_id):
        user = User.query.get(user_id)
        if not user:
            return None
        db.session.delete(user)
        db.session.commit()
        return user
