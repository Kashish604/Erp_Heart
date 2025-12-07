from datetime import datetime
import json
from models_db.user import db

class HealthProfile(db.Model):
    __tablename__ = 'health_profiles'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, unique=True)
    
    # Basic Info
    date_of_birth = db.Column(db.Date)
    gender = db.Column(db.String(20))
    blood_type = db.Column(db.String(5))
    height = db.Column(db.Float)  # in cm
    weight = db.Column(db.Float)  # in kg
    
    # Medical History (stored as JSON)
    allergies = db.Column(db.Text)  # JSON list
    chronic_conditions = db.Column(db.Text)  # JSON list
    medications = db.Column(db.Text)  # JSON list
    family_history = db.Column(db.Text)  # JSON object
    
    # Lifestyle
    smoking_status = db.Column(db.String(50))  # never, former, current
    alcohol_consumption = db.Column(db.String(50))  # none, moderate, heavy
    exercise_frequency = db.Column(db.String(50))  # daily, weekly, rarely, never
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def set_list_field(self, field_name, data_list):
        """Set a field with JSON list"""
        setattr(self, field_name, json.dumps(data_list))
    
    def get_list_field(self, field_name):
        """Get a field as list"""
        data = getattr(self, field_name)
        return json.loads(data) if data else []
    
    def to_dict(self):
        """Convert to dictionary"""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'date_of_birth': self.date_of_birth.isoformat() if self.date_of_birth else None,
            'gender': self.gender,
            'blood_type': self.blood_type,
            'height': self.height,
            'weight': self.weight,
            'bmi': round(self.weight / ((self.height / 100) ** 2), 2) if self.height and self.weight else None,
            'allergies': self.get_list_field('allergies'),
            'chronic_conditions': self.get_list_field('chronic_conditions'),
            'medications': self.get_list_field('medications'),
            'family_history': json.loads(self.family_history) if self.family_history else {},
            'smoking_status': self.smoking_status,
            'alcohol_consumption': self.alcohol_consumption,
            'exercise_frequency': self.exercise_frequency,
        }
    
    def __repr__(self):
        return f'<HealthProfile User {self.user_id}>'

