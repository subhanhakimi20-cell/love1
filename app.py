from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Change this PIN to anything you want
SECRET_PIN = "2009"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/verify-pin", methods=["POST"])
def verify_pin():
    data = request.get_json(silent=True) or {}
    pin = str(data.get("pin", "")).strip()
    success = pin == SECRET_PIN
    return jsonify({"success": success})


if __name__ == "__main__":
    app.run(debug=True)