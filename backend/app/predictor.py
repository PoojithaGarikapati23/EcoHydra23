# Placeholder prediction service. Replace this with an actual ML model later.

def predict_water_quality(inputs):
    """
    inputs: dict with keys like ph, turbidity, etc. Values may be floats or None.
    Returns: (predicted_class:str, probability:float, details:dict)
    """
    ph = inputs.get('ph')
    turbidity = inputs.get('turbidity')

    try:
        ph_v = float(ph) if ph is not None else 7.0
    except Exception:
        ph_v = 7.0
    try:
        turb_v = float(turbidity) if turbidity is not None else 0.0
    except Exception:
        turb_v = 0.0

    if 6.5 <= ph_v <= 8.5 and turb_v < 5:
        return "Good", 0.85, {"reason": "pH and turbidity within good ranges"}
    else:
        return "Poor", 0.65, {"reason": "pH or turbidity out of range"}
