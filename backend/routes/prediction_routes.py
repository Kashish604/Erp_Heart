from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from utils.ml_predictor import HeartDiseasePredictor
from datetime import datetime
from models_db.user import db
from models_db.prediction import Prediction

prediction_bp = Blueprint('prediction', __name__)
predictor = HeartDiseasePredictor()

@prediction_bp.route('/check', methods=['POST'])
@jwt_required()
def predict_heart_disease():
    """Predict heart disease based on medical parameters"""
    try:
        user_id = get_jwt_identity()
        # Convert string identity back to int for database query
        user_id = int(user_id)
        data = request.get_json()
        
        # Validate required fields
        required_fields = [
            'age', 'sex', 'cp', 'trestbps', 'chol', 'fbs',
            'restecg', 'thalach', 'exang', 'oldpeak', 'slope',
            'ca', 'thal', 'age_category', 'model_choice'
        ]
        
        for field in required_fields:
            if field not in data:
                return jsonify({"error": f"Missing field: {field}"}), 400
        
        # Prepare input for ML model (14 features including age_category)
        input_data = [
            int(data['age']),
            int(data['sex']),
            int(data['cp']),
            float(data['trestbps']),
            float(data['chol']),
            int(data['fbs']),
            int(data['restecg']),
            float(data['thalach']),
            int(data['exang']),
            float(data['oldpeak']),
            int(data['slope']),
            int(data['ca']),
            int(data['thal']),
            int(data['age_category'])
        ]
        
        model_choice = data['model_choice']
        
        # Make prediction (only use models that loaded successfully)
        if model_choice not in predictor.models:
            # Fallback to available model
            available_models = list(predictor.models.keys())
            if not available_models:
                return jsonify({"error": "No ML models available. Please check server logs."}), 500
            model_choice = available_models[0]
            print(f"Warning: Requested model not available, using {model_choice} instead")
        
        prediction_value, confidence, risk_level = predictor.predict(input_data, model_choice)
        
        # Generate recommendations
        recommendations = get_recommendations(prediction_value, risk_level, data)
        
        # Save to database
        prediction = Prediction(
            user_id=user_id,
            age=int(data['age']),
            sex=int(data['sex']),
            cp=int(data['cp']),
            trestbps=float(data['trestbps']),
            chol=float(data['chol']),
            fbs=int(data['fbs']),
            restecg=int(data['restecg']),
            thalach=float(data['thalach']),
            exang=int(data['exang']),
            oldpeak=float(data['oldpeak']),
            slope=int(data['slope']),
            ca=int(data['ca']),
            thal=int(data['thal']),
            age_category=int(data['age_category']),
            model_used=model_choice,
            prediction_result=int(prediction_value),
            confidence=float(confidence),
            risk_level=risk_level
        )
        prediction.set_recommendations(recommendations)
        
        db.session.add(prediction)
        db.session.commit()
        
        return jsonify(prediction.to_dict()), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@prediction_bp.route('/compare', methods=['POST'])
@jwt_required()
def compare_models():
    """Compare predictions from all three models"""
    try:
        data = request.get_json()
        
        # Prepare input (14 features including age_category)
        input_data = [
            int(data['age']), int(data['sex']), int(data['cp']),
            float(data['trestbps']), float(data['chol']), int(data['fbs']),
            int(data['restecg']), float(data['thalach']), int(data['exang']),
            float(data['oldpeak']), int(data['slope']), int(data['ca']),
            int(data['thal']), int(data['age_category'])
        ]
        
        # Get predictions from all available models
        available_models = list(predictor.models.keys())
        if not available_models:
            return jsonify({"error": "No ML models available. Please check server logs."}), 500
        
        results = {}
        model_names = {
            'rfmodel': 'Random Forest',
            'knnmodel': 'K-Nearest Neighbors',
            'svcmodel': 'Support Vector Machine'
        }
        
        for model in available_models:
            try:
                prediction, confidence, risk_level = predictor.predict(input_data, model)
                results[model] = {
                    "prediction": int(prediction),
                    "confidence": float(confidence),
                    "risk_level": risk_level,
                    "model_name": model_names.get(model, model)
                }
            except Exception as e:
                results[model] = {
                    "error": f"Prediction failed: {str(e)}",
                    "model_name": model_names.get(model, model)
                }
        
        return jsonify(results), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


def get_recommendations(prediction, risk_level, data):
    """Generate health recommendations based on prediction"""
    recommendations = []
    
    if prediction == 1:
        recommendations.append("⚠️ Consult a cardiologist immediately for detailed examination")
        recommendations.append("📋 Get a comprehensive cardiac evaluation including ECG and echocardiogram")
    
    if float(data['chol']) > 240:
        recommendations.append("🥗 Reduce cholesterol intake and increase fiber-rich foods")
    
    if float(data['trestbps']) > 140:
        recommendations.append("💊 Monitor blood pressure regularly and consider medication")
    
    if int(data['exang']) == 1:
        recommendations.append("🏃 Start with light exercises and gradually increase intensity")
    
    recommendations.extend([
        "🚭 Avoid smoking and alcohol consumption",
        "😴 Maintain 7-8 hours of quality sleep",
        "🧘 Practice stress management techniques like yoga or meditation",
        "💧 Stay hydrated and maintain a balanced diet"
    ])
    
    return recommendations[:6]

