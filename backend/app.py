from flask import Flask, request, jsonify
from flask_cors import CORS
import pymysql
import bcrypt

app = Flask(__name__)
CORS(app)

# Database connection
def db():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="1234",
        database="Smartlearnning_ai",
        cursorclass=pymysql.cursors.DictCursor
    )

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    username = data['username']
    email = data['email']
    password = data['password']

    hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

    conn = db()
    cursor = conn.cursor()

    sql = "INSERT INTO users (username, email, password_hash) VALUES (%s, %s, %s)"
    cursor.execute(sql, (username, email, hashed))
    conn.commit()
    conn.close()

    return jsonify({"message": "User registered successfully"})

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    username = data['username']
    password = data['password']

    conn = db()
    cursor = conn.cursor()

    sql = "SELECT * FROM users WHERE username=%s"
    cursor.execute(sql, (username,))
    user = cursor.fetchone()

    if not user:
        return jsonify({"error": "User not found"}), 404

    if bcrypt.checkpw(password.encode('utf-8'), user['password_hash'].encode('utf-8')):
        return jsonify({"message": "Login success", "user": user})
    else:
        return jsonify({"error": "Wrong password"}), 401

@app.route('/courses', methods=['GET'])
def courses():
    conn = db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM courses")
    result = cursor.fetchall()
    conn.close()
    return jsonify(result)

if __name__ == '__main__':
    app.run(port=5000, debug=True)
