from datetime import datetime
import json
from models_db.user import db

class Prediction(db.Model):
    __tablename__ = 'predictions'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    
    # Input Parameters (stored as individual columns for easier querying)
    age = db.Column(db.Integer)
    sex = db.Column(db.Integer)
    cp = db.Column(db.Integer)  # chest pain type
    trestbps = db.Column(db.Float)  # resting blood pressure
    chol = db.Column(db.Float)  # cholesterol
    fbs = db.Column(db.Integer)  # fasting blood sugar
    restecg = db.Column(db.Integer)  # resting ECG
    thalach = db.Column(db.Float)  # max heart rate
    exang = db.Column(db.Integer)  # exercise induced angina
    oldpeak = db.Column(db.Float)  # ST depression
    slope = db.Column(db.Integer)
    ca = db.Column(db.Integer)  # number of major vessels
    thal = db.Column(db.Integer)  # thalassemia
    age_category = db.Column(db.Integer)
    
    # Model and Results
    model_used = db.Column(db.String(50))  # rfmodel, knnmodel, svcmodel
    prediction_result = db.Column(db.Integer)  # 0 or 1
    confidence = db.Column(db.Float)  # 0-100
    risk_level = db.Column(db.String(50))  # Low, Moderate, High, Uncertain
    
    # Additional data stored as JSON
    recommendations = db.Column(db.Text)  # JSON string
    
    def set_recommendations(self, recommendations_list):
        """Convert list to JSON string"""
        self.recommendations = json.dumps(recommendations_list)
    
    def get_recommendations(self):
        """Convert JSON string back to list"""
        return json.loads(self.recommendations) if self.recommendations else []
    
    def to_dict(self):
        """Convert to dictionary"""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'timestamp': self.timestamp.isoformat() if self.timestamp else None,
            'input_parameters': {
                'age': self.age,
                'sex': self.sex,
                'cp': self.cp,
                'trestbps': self.trestbps,
                'chol': self.chol,
                'fbs': self.fbs,
                'restecg': self.restecg,
                'thalach': self.thalach,
                'exang': self.exang,
                'oldpeak': self.oldpeak,
                'slope': self.slope,
                'ca': self.ca,
                'thal': self.thal,
                'age_category': self.age_category,
            },
            'result': {
                'prediction': self.prediction_result,
                'confidence': self.confidence,
                'risk_level': self.risk_level,
                'model_used': self.model_used,
                'result_text': 'Heart Disease Detected' if self.prediction_result == 1 else 'No Heart Disease',
                'recommendations': self.get_recommendations()
            }
        }
    
    def __repr__(self):
        return f'<Prediction {self.id} - User {self.user_id}>'

