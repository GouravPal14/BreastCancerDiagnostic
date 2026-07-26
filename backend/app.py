from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load the trained model and scaler
model = joblib.load("breast_cancer_model.pkl")
scaler = joblib.load("scaler.pkl")

# Expected sklearn feature names (exact order from Wisconsin Breast Cancer dataset)
FEATURE_NAMES = [
    "mean radius", "mean texture", "mean perimeter", "mean area",
    "mean smoothness", "mean compactness", "mean concavity",
    "mean concave points", "mean symmetry", "mean fractal dimension",
    "radius error", "texture error", "perimeter error", "area error",
    "smoothness error", "compactness error", "concavity error",
    "concave points error", "symmetry error", "fractal dimension error",
    "worst radius", "worst texture", "worst perimeter", "worst area",
    "worst smoothness", "worst compactness", "worst concavity",
    "worst concave points", "worst symmetry", "worst fractal dimension",
]


@app.route("/")
def home():
    return "✅ Breast Cancer Diagnosis API is Ready!"


@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    # Support both array format ([]) and object format ({feature_name: value})
    if "features" in data and isinstance(data["features"], list):
        # Frontend sends a flat array
        features = np.array(data["features"]).reshape(1, -1)
    elif "features" in data and isinstance(data["features"], dict):
        # Frontend sends a dict with feature names
        input_dict = data["features"]
        feature_values = []
        for name in FEATURE_NAMES:
            val = input_dict.get(name)
            if val is None:
                # Try to find by case-insensitive match
                found = False
                for k, v in input_dict.items():
                    if k.lower().strip() == name:
                        feature_values.append(float(v))
                        found = True
                        break
                if not found:
                    return jsonify({"error": f"Missing feature: {name}"}), 400
            else:
                feature_values.append(float(val))
        features = np.array(feature_values).reshape(1, -1)
    else:
        return jsonify({"error": "Invalid input format. Send {'features': [...]}"}), 400

    # Validate feature count
    if features.shape[1] != 30:
        return jsonify({"error": f"Expected 30 features, got {features.shape[1]}"}), 400

    # Transform using scaler
    features_scaled = scaler.transform(features)

    # Predict
    prediction = model.predict(features_scaled)[0]
    probability = model.predict_proba(features_scaled)[0]

    # 0 = Malignant, 1 = Benign
    if prediction == 0:
        result = "YES"
        meaning = "Malignant"
        confidence = round(probability[0] * 100, 2)
    else:
        result = "NO"
        meaning = "Benign"
        confidence = round(probability[1] * 100, 2)

    return jsonify({
        "prediction": result,
        "meaning": meaning,
        "confidence": confidence
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
