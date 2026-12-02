from services.groq_service import ask_groq, summarize_responses
from services.gemini_service import ask_gemini
from services.huggingface_service import ask_huggingface

from flask import Flask, request, jsonify
from flask_cors import CORS

import time

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return "AI Comparator Backend Running"


@app.route("/compare", methods=["POST"])
def compare():

    data = request.json

    prompt = data.get("prompt", "")
    models = data.get("models", [])

    response = {}

    if "groq" in models:

        start = time.perf_counter()

        try:
            answer = ask_groq(prompt)
        except Exception as e:
            answer = f"Groq Error:\n{str(e)}"

        end = time.perf_counter()

        response["groq"] = {
            "response": answer,
            "time": round(end - start, 2)
        }

    if "gemini" in models:

        start = time.perf_counter()

        try:
            answer = ask_gemini(prompt)
        except Exception as e:
            answer = f"Gemini Error:\n{str(e)}"

        end = time.perf_counter()

        response["gemini"] = {
            "response": answer,
            "time": round(end - start, 2)
        }

    if "huggingface" in models:

        start = time.perf_counter()

        try:
            answer = ask_huggingface(prompt)
        except Exception as e:
            answer = f"Hugging Face Error:\n{str(e)}"

        end = time.perf_counter()

        response["huggingface"] = {
            "response": answer,
            "time": round(end - start, 2)
        }

    return jsonify(response)


@app.route("/summarize", methods=["POST"])
def summarize():

    data = request.json

    try:

        summary = summarize_responses(

            data["groq"],

            data["gemini"],

            data["huggingface"]

        )

        return jsonify({
            "summary": summary
        })

    except Exception as e:

        return jsonify({
            "summary": f"Summary Error:\n{str(e)}"
        })


if __name__ == "__main__":
    app.run(debug=True)