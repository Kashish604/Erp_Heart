from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from models_db.user import db
from models_db.health_profile import HealthProfile

profile_bp = Blueprint('profile', __name__)

@profile_bp.route('/health', methods=['GET'])
@jwt_required()
def get_health_profile():
    """Get user's health profile"""
    try:
        user_id = get_jwt_identity()
        # Convert string identity back to int for database query
        user_id = int(user_id)
        
        profile = HealthProfile.query.filter_by(user_id=user_id).first()
        
        if not profile:
            return jsonify({"message": "No health profile found"}), 404
        
        return jsonify(profile.to_dict()), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@profile_bp.route('/health', methods=['PUT'])
@jwt_required()
def update_health_profile():
    """Update user's health profile"""
    try:
        user_id = get_jwt_identity()
        # Convert string identity back to int for database query
        user_id = int(user_id)
        data = request.get_json()
        
        profile = HealthProfile.query.filter_by(user_id=user_id).first()
        
        if not profile:
            # Create new profile
            profile = HealthProfile(user_id=user_id)
            db.session.add(profile)
        
        # Update fields
        if 'gender' in data:
            profile.gender = data['gender']
        if 'blood_type' in data:
            profile.blood_type = data['blood_type']
        if 'height' in data:
            profile.height = float(data['height'])
        if 'weight' in data:
            profile.weight = float(data['weight'])
        if 'smoking_status' in data:
            profile.smoking_status = data['smoking_status']
        if 'alcohol_consumption' in data:
            profile.alcohol_consumption = data['alcohol_consumption']
        if 'exercise_frequency' in data:
            profile.exercise_frequency = data['exercise_frequency']
        
        # Update list fields
        if 'allergies' in data:
            profile.set_list_field('allergies', data['allergies'])
        if 'chronic_conditions' in data:
            profile.set_list_field('chronic_conditions', data['chronic_conditions'])
        if 'medications' in data:
            profile.set_list_field('medications', data['medications'])
        
        db.session.commit()
        
        return jsonify({
            "message": "Health profile updated successfully",
            "profile": profile.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

