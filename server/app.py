from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import (
    JWTManager, create_access_token, jwt_required, get_jwt_identity
)
import mysql.connector

app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = 'super-secret-key'  # Change for production
CORS(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)

# ✅ MySQL connection config
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="pass@123",  # change accordingly
    database="testtrack"
)
cursor = db.cursor(dictionary=True)

# ✅ Home route
@app.route("/")
def home():
    return "🎯 Flask Backend for TestTrack is Running!"

# ✅ Register a user
@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json()
    username = data["username"]
    password = data["password"]
    role = data.get("role", "Tester")

    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

    try:
        cursor.execute(
            "INSERT INTO users (username, password, role) VALUES (%s, %s, %s)",
            (username, hashed_password, role)
        )
        db.commit()
        return jsonify({"message": "User registered successfully!"}), 201
    except mysql.connector.errors.IntegrityError:
        return jsonify({"error": "Username already exists!"}), 409

# ✅ Login a user (fixed identity issue here)
@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()
    username = data["username"]
    password = data["password"]

    cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
    user = cursor.fetchone()

    if user and bcrypt.check_password_hash(user["password"], password):
        # FIX: use string username as identity instead of dict
        identity = user["username"] 
        access_token = create_access_token(identity=identity)
        return jsonify(access_token=access_token), 200
    return jsonify({"error": "Invalid credentials"}), 401

# ✅ Auth-protected profile route
@app.route("/api/profile", methods=["GET"])
@jwt_required()
def profile():
    username = get_jwt_identity()
    cursor.execute("SELECT username, role FROM users WHERE username = %s", (username,))
    user = cursor.fetchone()
    return jsonify(user), 200

# ✅ Add a new bug (POST)
@app.route("/api/bugs", methods=["POST"])
@jwt_required()
def add_bug():
    username = get_jwt_identity()
    data = request.get_json()
    print("Received data:", data)

    title = data.get("title")
    description = data.get("description")
    priority = data.get("priority")
    status = data.get("status", "Open")

    if not title or not description or priority not in ["Low", "Medium", "High"]:
        return jsonify({"error": "Missing or invalid fields"}), 422

    query = """
        INSERT INTO bugs (title, description, priority, status)
        VALUES (%s, %s, %s, %s)
    """
    cursor.execute(query, (title, description, priority, status))
    db.commit()

    return jsonify({"message": f"Bug added by {username}!"}), 201

# ✅ Get all bugs (GET)
@app.route("/api/bugs", methods=["GET"])
@jwt_required()
def get_bugs():
    cursor.execute("SELECT * FROM bugs ORDER BY created_at DESC")
    bugs = cursor.fetchall()
    return jsonify(bugs), 200

# ✅ Update bug status (PATCH)
@app.route("/api/bugs/<int:bug_id>", methods=["PATCH"])
@jwt_required()
def update_bug_status(bug_id):
    username = get_jwt_identity()
    new_status = request.json.get("status")

    cursor.execute("UPDATE bugs SET status = %s WHERE id = %s", (new_status, bug_id))
    db.commit()

    return jsonify({"message": f"Bug status updated by {username}"}), 200

# ✅ Run the server
if __name__ == "__main__":
    app.run(debug=True)
