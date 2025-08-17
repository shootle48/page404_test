# app.py — Flask ตัวอย่างที่ทำให้ /health เป็น 404 เสมอ
from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/")
def home():
    return "OK: home page", 200

@app.get("/health")
def health():
    return jsonify(ok=False, error="Not Found (intended for workshop)"), 404

# เวอร์ชันสุ่มล่ม (สลับ 200/500)
# import random
# @app.get("/health")
# def health():
#     if random.random() < 0.5:
#         return jsonify(ok=False, error="Random failure"), 500
#     return jsonify(ok=True), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=3000)
