from flask import Flask, jsonify, request
from flask_cors import CORS
from users import get_email, add_users
from secret import encrypt_text, decrypt_text

app = Flask(__name__)
# CORS(app) 
CORS(app, origins=["http://localhost:5173"])

# ------------------ Hash ------------------
@app.route("/encrypt", methods=["POST"])
def encrypt_data():
    data = request.json.get("text")
    if not data:
        return jsonify({"error": "No text provided"}), 400
    encrypted = encrypt_text(data)
    return jsonify({"encrypted": encrypted})

@app.route("/decrypt", methods=["POST"])
def decrypt_data():
    encrypted = request.json.get("encrypted")
    if not encrypted:
        return jsonify({"error": "No data provided"}), 400
    try:
        decrypted = decrypt_text(encrypted)
        return jsonify({"decrypted": decrypted})
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


# ------------------ Register functions ------------------
# 🧩 ฟังก์ชันตรวจความครบถ้วนของข้อมูล
def validate_register_data(data):
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not all([name, email, password]):
        return False, "incomplete information"
    return True, (name, email, password)

# 🧩 ฟังก์ชันตรวจสอบว่าอีเมลซ้ำหรือไม่
def email_exists(email):
    success, result = get_email(email)
    if not success:
        return None  # เกิดข้อผิดพลาดตอนตรวจสอบ
    return bool(result)  # True = มีอีเมลนี้แล้ว, False = ยังไม่มี

def register_user(name, email, password):
    success, error = add_users(name, email, password)
    return success

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    valid, result  = validate_register_data(data)
    if not valid:
        return jsonify(message=result), 400
    
    name, email, password = result

    exists = email_exists(email)
    if exists is None:
        return jsonify(message="error.check email"), 500
    if exists:
        return jsonify(message="email already exists"), 200
    
    if register_user(name, email, password):
        return jsonify(message="register success"), 200
    else:
        return jsonify(message="register failed"), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
