import os
import re
import time
import requests
from flask import Flask, request, jsonify, send_from_directory
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__, static_folder=".")
API_KEY = os.getenv("FASHN_API_KEY")
API_BASE = "https://api.fashn.ai/v1"
MAX_IMAGE_CHARS = 12_000_000  # base64 size guard

@app.get("/")
def home():
    return send_from_directory(".", "index.html")

@app.get("/<path:filename>")
def static_files(filename):
    # Only serve the local project assets, never environment files.
    if filename.startswith(".") or filename in {"app.py", ".env"}:
        return ("Not found", 404)
    return send_from_directory(".", filename)

def validate_data_image(value, field):
    if not isinstance(value, str) or len(value) > MAX_IMAGE_CHARS:
        raise ValueError(f"{field} is missing or too large (max 8 MB image).")
    match = re.match(r"^data:(image/(?:jpeg|png|webp));base64,[A-Za-z0-9+/=\\r\\n]+$", value)
    if not match:
        raise ValueError(f"{field} must be a JPG, PNG or WEBP image.")
    return value

@app.post("/api/tryon")
def tryon():
    if not API_KEY:
        return jsonify(error="FASHN_API_KEY is not configured. Add it to your .env file and restart the server."), 500
    try:
        body = request.get_json(force=True)
        model_image = validate_data_image(body.get("model_image"), "Your photo")
        garment_image = validate_data_image(body.get("garment_image"), "Garment photo")
        category = body.get("category", "auto")
        if category not in {"auto", "tops", "bottoms", "one-pieces"}:
            return jsonify(error="Invalid garment category."), 400

        headers = {"Authorization": f"Bearer {API_KEY}", "Content-Type": "application/json"}
        payload = {
            "model_name": "tryon-v1.6",
            "inputs": {
                "model_image": model_image,
                "garment_image": garment_image,
                "category": category,
                "mode": "balanced",
                "num_samples": 1,
                "output_format": "jpeg",
                "moderation_level": "conservative"
            }
        }
        start = requests.post(f"{API_BASE}/run", json=payload, headers=headers, timeout=60)
        if not start.ok:
            try:
                detail = start.json()
            except Exception:
                detail = start.text[:500]
            return jsonify(error=f"FASHN API error ({start.status_code}): {detail}"), 502

        prediction = start.json()
        prediction_id = prediction.get("id")
        if not prediction_id:
            return jsonify(error=f"FASHN did not return a prediction ID: {prediction}"), 502

        # Poll every 3 seconds for up to 2 minutes.
        deadline = time.time() + 120
        while time.time() < deadline:
            time.sleep(3)
            status_response = requests.get(
                f"{API_BASE}/status/{prediction_id}",
                headers={"Authorization": f"Bearer {API_KEY}"},
                timeout=30
            )
            if not status_response.ok:
                return jsonify(error=f"Could not check generation status ({status_response.status_code})."), 502
            status_data = status_response.json()
            status = status_data.get("status")
            if status == "completed":
                outputs = status_data.get("output") or []
                if not outputs:
                    return jsonify(error="Generation completed but no output image was returned."), 502
                return jsonify(image_url=outputs[0], message="AI try-on completed.")
            if status == "failed":
                err = status_data.get("error") or {}
                return jsonify(error=err.get("message", str(err))), 502

        return jsonify(error="Generation is taking longer than 2 minutes. Please try again; check your FASHN dashboard for request status."), 504
    except ValueError as exc:
        return jsonify(error=str(exc)), 400
    except requests.RequestException as exc:
        return jsonify(error=f"Network/API connection problem: {exc}"), 502
    except Exception as exc:
        app.logger.exception("Try-on error")
        return jsonify(error=f"Unexpected server error: {exc}"), 500

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
