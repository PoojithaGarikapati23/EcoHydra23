import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from database import init_db
from config import config
from controllers.auth_controller import bp as auth_bp
from controllers.prediction_controller import bp as prediction_bp
from controllers.water_controller import bp as water_bp
from controllers.weather_controller import bp as weather_bp
from controllers.admin_controller import bp as admin_bp

load_dotenv()


def create_app():
    app = Flask(__name__)
    app.config.from_object(config)
    CORS(app, resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}})
    init_db(app)

    app.register_blueprint(auth_bp)
    app.register_blueprint(prediction_bp)
    app.register_blueprint(water_bp)
    app.register_blueprint(weather_bp)
    app.register_blueprint(admin_bp)

    @app.route("/")
    def health():
        return jsonify({"message": "EcoHydra API is running"})

    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 5000)), debug=True)
