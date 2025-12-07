from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models_db.prediction import Prediction

history_bp = Blueprint('history', __name__)

@history_bp.route('/', methods=['GET'])
@jwt_required()
def get_history():
    """Get user's prediction history"""
    try:
        user_id = get_jwt_identity()
        # Convert string identity back to int for database query
        user_id = int(user_id)
        
        predictions = Prediction.query.filter_by(user_id=user_id)\
            .order_by(Prediction.timestamp.desc())\
            .all()
        
        return jsonify([p.to_dict() for p in predictions]), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@history_bp.route('/<int:prediction_id>', methods=['GET'])
@jwt_required()
def get_prediction_detail(prediction_id):
    """Get specific prediction details"""
    try:
        user_id = get_jwt_identity()
        # Convert string identity back to int for database query
        user_id = int(user_id)
        
        prediction = Prediction.query.filter_by(
            id=prediction_id,
            user_id=user_id
        ).first()
        
        if not prediction:
            return jsonify({"error": "Prediction not found"}), 404
        
        return jsonify(prediction.to_dict()), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@history_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    """Get user's health statistics"""
    try:
        user_id = get_jwt_identity()
        # Convert string identity back to int for database query
        user_id = int(user_id)
        
        predictions = Prediction.query.filter_by(user_id=user_id).all()
        
        if not predictions:
            return jsonify({
                "total_predictions": 0,
                "risk_distribution": {},
                "recent_trends": []
            }), 200
        
        # Calculate statistics
        total = len(predictions)
        risk_counts = {}
        
        for pred in predictions:
            risk_level = pred.risk_level
            risk_counts[risk_level] = risk_counts.get(risk_level, 0) + 1
        
        # Get recent trends (last 5)
        recent = predictions[:5]
        
        stats = {
            "total_predictions": total,
            "risk_distribution": risk_counts,
            "recent_trends": [p.to_dict() for p in recent],
            "average_confidence": sum(p.confidence for p in predictions) / total
        }
        
        return jsonify(stats), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

