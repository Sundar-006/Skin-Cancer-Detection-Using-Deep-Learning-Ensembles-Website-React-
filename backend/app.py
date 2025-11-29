# app.py
import os
import io
import base64
from flask import Flask, request, jsonify
from tensorflow.keras.models import load_model
from PIL import Image
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# ----------------------
# Config
# ----------------------
MODEL_DIR = "saved_models"
DENSENET_FN = "densenet121_best_model.h5"
INCEPTION_FN = "InceptionV3_1_best_model.h5"
XCEPTION_FN = "xception_best_model.h5"

app = Flask(__name__)

# ----------------------
# Load models
# ----------------------
densenet = load_model(os.path.join(MODEL_DIR, DENSENET_FN))
inception = load_model(os.path.join(MODEL_DIR, INCEPTION_FN))
xception = load_model(os.path.join(MODEL_DIR, XCEPTION_FN))

# ----------------------
# Preprocessing functions
# ----------------------
def preprocess_for_densenet(image):
    img_resized = image.resize((224, 224))
    img_arr = np.array(img_resized)/255.0
    return np.expand_dims(img_arr, axis=0)

def preprocess_for_inception(image):
    img_resized = image.resize((299, 299))
    img_arr = np.array(img_resized)/255.0
    return np.expand_dims(img_arr, axis=0)

def preprocess_for_xception(image):
    img_resized = image.resize((224, 224))
    img_arr = np.array(img_resized)/255.0
    return np.expand_dims(img_arr, axis=0)

# ----------------------
# Routes
# ----------------------
@app.route("/health")
def health():
    return jsonify({"status": "ok"})

@app.route("/api/predict", methods=["POST"])
def api_predict():
    file = request.files.get("image")
    if file is None:
        return jsonify({"error": "No file provided"}), 400

    try:
        image = Image.open(file.stream).convert("RGB")
    except Exception as e:
        return jsonify({"error": f"Invalid image: {str(e)}"}), 400

    # Preprocess & predict
    img_dn = preprocess_for_densenet(image)
    img_in = preprocess_for_inception(image)
    img_xc = preprocess_for_xception(image)

    pred_dn = float(densenet.predict(img_dn)[0][0])
    pred_in = float(inception.predict(img_in)[0][0])
    pred_xc = float(xception.predict(img_xc)[0][0])

    final = (pred_dn + pred_in + pred_xc)/3.0

    benign = final*100
    malignant = (1.0 - final)*100
    label = "Malignant" if malignant >= benign else "Benign"
    confidence = malignant if label=="Malignant" else benign

    def compute_severity(malignant_score: float) -> str:
        if malignant_score >= 70:
            return "High"
        if malignant_score >= 40:
            return "Moderate"
        return "Low"

    severity = compute_severity(malignant)
    severity_message = {
        "High": "Immediate dermatologist review recommended.",
        "Moderate": "Schedule a check-up soon to confirm.",
        "Low": "Risk appears low, continue routine monitoring."
    }[severity]

    # Annotate image
    fig, ax = plt.subplots(figsize=(6,6))
    ax.imshow(np.array(image))
    ax.axis("off")
    color = "red" if label=="Malignant" else "green"
    ax.set_title(f"{label} ({confidence:.2f}%)", fontsize=18, color=color)
    buf = io.BytesIO()
    plt.savefig(buf, format="png", bbox_inches="tight", pad_inches=0.1)
    plt.close(fig)
    buf.seek(0)
    img_data = base64.b64encode(buf.getvalue()).decode("utf-8")

    return jsonify({
        "pred": label,
        "prob": f"{confidence:.2f}%",
        "confidence_value": round(confidence, 2),
        "malignant_score": round(malignant, 2),
        "benign_score": round(benign, 2),
        "severity": severity,
        "severity_message": severity_message,
        "img_data": img_data
    })

# Optional: simple index route
@app.route("/")
def index():
    return "Backend is running!"

# ----------------------
# Run Flask
# ----------------------
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
