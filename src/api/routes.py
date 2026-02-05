"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import request, jsonify, Blueprint
from api.models import db, User
from flask_cors import CORS
from flask_jwt_extended import create_access_token

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['GET'])
def handle_hello():
    response_body = {
        "message": "Hello! I'm a message that came from the backend"
    }
    return jsonify(response_body), 200


@api.route('/signup', methods=['POST'])
def signup():
    body = request.get_json()

    if not body or not body.get("email") or not body.get("password"):
        return jsonify({"msg": "Email and password are required"}), 400

    user = User.query.filter_by(email=body["email"]).first()
    if user:
        return jsonify({"msg": "User already exists"}), 400

    new_user = User(
        email=body["email"],
        password=body["password"]
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "User created"}), 201


@api.route('/login', methods=['POST'])
def login():
    body = request.get_json()

    if not body or not body.get("email") or not body.get("password"):
        return jsonify({"msg": "Email and password are required"}), 400

    user = User.query.filter_by(
        email=body["email"],
        password=body["password"]
    ).first()

    if not user:
        return jsonify({"msg": "Bad credentials"}), 401

    token = create_access_token(identity=user.id)

    return jsonify({"token": token}), 200
