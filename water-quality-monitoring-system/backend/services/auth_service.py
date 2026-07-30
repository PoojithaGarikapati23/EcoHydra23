from datetime import datetime
from flask import jsonify
from models.user import User
from utils.auth import hash_password, verify_password, create_token
from database import db


class AuthService:
    @staticmethod
    def register(data):
        if User.query.filter((User.username == data.get("username")) | (User.email == data.get("email"))).first():
            return None, (jsonify({"error": "User already exists"}), 409)
        user = User(
            username=data.get("username"),
            email=data.get("email"),
            password_hash=hash_password(data.get("password")),
            role=data.get("role", "user"),
            created_at=datetime.utcnow().isoformat(),
        )
        db.session.add(user)
        db.session.commit()
        return user, None

    @staticmethod
    def login(data):
        user = User.query.filter_by(email=data.get("email")).first()
        if not user or not verify_password(data.get("password"), user.password_hash):
            return None, (jsonify({"error": "Invalid credentials"}), 401)
        return user, None
