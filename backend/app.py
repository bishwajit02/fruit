from flask import Flask, request, jsonify
from flask_cors import CORS
import time
import random
from data import DATA

app = Flask(__name__)
CORS(app)

@app.route("/search")
def search():
    query = request.args.get("q", "").lower()

    # Simulate real-world latency
    delay = random.uniform(0.1, 2.5)
    time.sleep(delay)

    if not query:
        return jsonify([])
        
    
    results = [item for item in DATA if query.lower() in item["title"].lower()]
    return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)