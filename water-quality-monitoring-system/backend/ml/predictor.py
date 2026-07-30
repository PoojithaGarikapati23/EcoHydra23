import os
import pickle
from pathlib import Path


class PlaceholderPredictor:
    def predict(self, features):
        ph = float(features.get("ph", 7.0))
        turbidity = float(features.get("turbidity", 5.0))
        temperature = float(features.get("temperature", 25.0))
        dissolved_oxygen = float(features.get("dissolved_oxygen", 7.0))
        conductivity = float(features.get("conductivity", 250.0))
        nitrate = float(features.get("nitrate", 2.0))

        score = (
            (7.5 - abs(ph - 7.0)) * 10
            + max(0, 10 - turbidity) * 2
            + max(0, 10 - abs(temperature - 25)) * 1.2
            + dissolved_oxygen * 4
            + max(0, 10 - conductivity / 50) * 0.8
            + max(0, 10 - nitrate * 2) * 1.5
        )
        wqi = max(0, min(100, round(score)))
        if wqi >= 80:
            status = "Safe"
        elif wqi >= 60:
            status = "Moderate"
        else:
            status = "Unsafe"
        return wqi, status


def load_model():
    candidates = [
        Path(__file__).parent / "models" / "rf_model.pkl",
        Path(__file__).parent / "models" / "xgboost_model.pkl",
        Path(__file__).parent / "models" / "lstm_model.pkl",
    ]
    for path in candidates:
        if path.exists():
            with open(path, "rb") as handle:
                return pickle.load(handle)
    return PlaceholderPredictor()


predictor = load_model()


def predict_wqi(features):
    try:
        if hasattr(predictor, "predict"):
            return predictor.predict(features)
    except Exception:
        pass
    return PlaceholderPredictor().predict(features)
