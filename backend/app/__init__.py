from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from dotenv import load_dotenv
import os

load_dotenv()

db = SQLAlchemy()
migrate = Migrate()
jwt = JWTManager()


def create_app():
    app = Flask(__name__, static_folder=None)
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY') or 'dev-secret'
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY') or 'jwt-secret'

    origins = os.getenv('CORS_ALLOWED_ORIGINS', '*')

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    # allow the frontend origin(s)
    CORS(app, resources={r"/api/*": {"origins": origins}}, supports_credentials=True)

    # register blueprints
    from .auth import auth_bp
    from .predictions import predictions_bp
    from .weather import weather_bp
    from .admin import admin_bp
    from .profile import profile_bp
    from .feedback import feedback_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(predictions_bp, url_prefix="/api/predictions")
    app.register_blueprint(weather_bp, url_prefix="/api/weather")
    app.register_blueprint(admin_bp, url_prefix="/api/admin")
    app.register_blueprint(profile_bp, url_prefix="/api/profile")
    app.register_blueprint(feedback_bp, url_prefix="/api/feedback")

    @app.route('/api/health')
    def health():
        return jsonify({'status':'ok'})

    return app
