from flask import Flask, jsonify
import random

app = Flask(__name__)

QUOTES = [
    "When the world ends, make sure your coffee is still hot.",
    "Even in the wasteland, a good pun can save the day.",
    "Scavenging for supplies? Don't forget to bring your sense of humor.",
    "Radiation may be invisible, but laughter is contagious.",
    "If the sky falls, at least you'll have a great story."
]

@app.route("/quote")
def quote():
    return jsonify({"quote": random.choice(QUOTES)})

if __name__ == "__main__":
    # Bind to all interfaces for Docker
    app.run(host="0.0.0.0", port=8080)
