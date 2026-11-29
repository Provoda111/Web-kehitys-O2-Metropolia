import math
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def is_prime_number(number: int) -> bool:
    if number <= 1:
        return False
    for i in range(2, int(math.isqrt(number)) + 1):
        if number % i == 0:
            return False
    return True


@app.route("/prime_number/<int:number>")
def check_prime_number(number: int):
    return jsonify({
        "number": number,
        "is_prime": is_prime_number(number),
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000, debug=True)