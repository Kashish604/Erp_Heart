from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from datetime import timedelta
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)

# Configuration
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=1)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///heartpredict.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize extensions
jwt = JWTManager(app)
CORS(app, origins=os.getenv('ALLOWED_ORIGINS', 'http://localhost:5173').split(','), supports_credentials=True)

# JWT Error Handlers
@jwt.expired_token_loader
def expired_token_callback(jwt_header, jwt_payload):
    print("JWT Error: Token expired")
    return jsonify({"error": "Token has expired", "code": "TOKEN_EXPIRED"}), 401

@jwt.invalid_token_loader
def invalid_token_callback(error):
    print(f"JWT Error: Invalid token - {str(error)}")
    return jsonify({"error": f"Invalid token: {str(error)}", "code": "INVALID_TOKEN"}), 401

@jwt.unauthorized_loader
def missing_token_callback(error):
    print(f"JWT Error: Missing token - {str(error)}")
    return jsonify({"error": "Authorization token is missing", "code": "MISSING_TOKEN"}), 401

@jwt.token_verification_failed_loader
def token_verification_failed_callback(jwt_header, jwt_payload):
    print("JWT Error: Token verification failed")
    return jsonify({"error": "Token verification failed", "code": "VERIFICATION_FAILED"}), 401

# Add request logging middleware for debugging
@app.before_request
def log_request_info():
    from flask import request
    if request.endpoint and 'api' in request.path and request.method != 'OPTIONS':
        auth_header = request.headers.get('Authorization', 'Not provided')
        print(f"[{request.method}] {request.path}")
        if auth_header != 'Not provided':
            print(f"  Authorization: {auth_header[:30]}...")
        else:
            print(f"  Authorization: Not provided")

# Import and initialize db
from models_db.user import db

db.init_app(app)

# Import models
from models_db.user import User
from models_db.prediction import Prediction
from models_db.health_profile import HealthProfile

# Create tables
with app.app_context():
    db.create_all()
    print("Database tables created successfully!")

# Import routes
from routes.auth_routes import auth_bp
from routes.prediction_routes import prediction_bp
from routes.history_routes import history_bp
from routes.profile_routes import profile_bp
from routes.chatbot_routes import chatbot_bp

# Register blueprints
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(prediction_bp, url_prefix='/api/predict')
app.register_blueprint(history_bp, url_prefix='/api/history')
app.register_blueprint(profile_bp, url_prefix='/api/profile')
app.register_blueprint(chatbot_bp, url_prefix='/api/chatbot')

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "service": "HeartPredict API"}), 200

@app.route('/', methods=['GET'])
def index():
    return jsonify({
        "message": "Welcome to HeartPredict API",
        "version": "1.0.0",
        "endpoints": {
            "health": "/api/health",
            "auth": "/api/auth",
            "prediction": "/api/predict",
            "history": "/api/history",
            "profile": "/api/profile"
        }
    }), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')

