
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import joblib
import os

app = Flask(__name__)
CORS(app)

# --------------------------------
# 1. Load the saved ML pipeline
# --------------------------------

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "models",
    "house_price_model.pkl"
)

try:
    model = joblib.load(MODEL_PATH)
    print("ML model loaded successfully!")

except Exception as e:
    raise RuntimeError(f"Could not load ML model: {e}")


# --------------------------------
# 2. Get expected input columns
# --------------------------------

# The model was trained using a pandas DataFrame,
# so the pipeline should remember its input feature names.

if hasattr(model, "feature_names_in_"):
    FEATURE_COLUMNS = list(model.feature_names_in_)
else:
    raise RuntimeError(
        "Model does not contain feature names. "
        "Check how the model was trained."
    )

# Numeric features used in Phase 3
NUMERIC_COLUMNS = [
    "BHK",
    "Size_sqft",
    "Property_Age",
    "Parking",
    "Metro_Distance_km",
    "School_Distance_km",
    "Hospital_Distance_km",
    "Location_Rating",
    "Amenities_Score"
]


# --------------------------------
# 3. Home route
# --------------------------------

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Welcome to the Indian House Price Prediction API",
        "status": "Backend is running"
    })


# --------------------------------
# 4. House price prediction route
# --------------------------------

@app.route("/predict", methods=["POST"])
def predict():

    try:
        # Get JSON data sent by the frontend
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "error": "Request body must contain a valid JSON object."
            }), 400

        # Check for missing required fields
        missing_fields = [
            column for column in FEATURE_COLUMNS
            if column not in data
        ]

        if missing_fields:
            return jsonify({
                "error": "Missing required fields",
                "missing_fields": missing_fields
            }), 400

        # Check for unexpected fields (helps catch spelling mistakes)
        extra_fields = [
            key for key in data
            if key not in FEATURE_COLUMNS
        ]

        if extra_fields:
            return jsonify({
                "error": "Unexpected fields received",
                "unexpected_fields": extra_fields
            }), 400

        # Validate numeric fields
        for column in NUMERIC_COLUMNS:

            if column not in FEATURE_COLUMNS:
                continue

            value = data[column]

            # Reject booleans and non-numeric values
            if isinstance(value, bool):
                return jsonify({
                    "error": f"{column} must be a number."
                }), 400

            try:
                number = float(value)
            except (TypeError, ValueError):
                return jsonify({
                    "error": f"{column} must be a valid number."
                }), 400

            if not np.isfinite(number):
                return jsonify({
                    "error": f"{column} must be a finite number."
                }), 400

            if number < 0:
                return jsonify({
                    "error": f"{column} cannot be negative."
                }), 400

            data[column] = number

        # BHK and property area must be positive
        if "BHK" in data and data["BHK"] <= 0:
            return jsonify({
                "error": "BHK must be greater than zero."
            }), 400

        if "Size_sqft" in data and data["Size_sqft"] <= 0:
            return jsonify({
                "error": "Size_sqft must be greater than zero."
            }), 400

        # Convert input into a DataFrame with the exact
        # column order expected by the trained pipeline
        input_df = pd.DataFrame(
            [[data[column] for column in FEATURE_COLUMNS]],
            columns=FEATURE_COLUMNS
        )

        # Predict house price
        prediction = model.predict(input_df)

        predicted_price = float(prediction[0])

        if not np.isfinite(predicted_price):
            return jsonify({
                "error": "The model returned an invalid prediction."
            }), 500

        # Return the result
        return jsonify({
            "success": True,
            "predicted_price": round(predicted_price, 2),
            "currency": "INR",
            "message": "House price predicted successfully"
        }), 200

    except Exception as e:
        app.logger.exception("Prediction failed")

        return jsonify({
            "error": "An internal error occurred during prediction."
        }), 500


# --------------------------------
# 5. Run Flask server
# --------------------------------

if __name__ == "__main__":
    app.run(debug=True, port=5000)
