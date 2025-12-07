import pickle
import numpy as np
import os
import warnings

class HeartDiseasePredictor:
    def __init__(self):
        self.models = {}
        self.load_models()
    
    def load_models(self):
        """Load all pre-trained ML models"""
        model_files = {
            'rfmodel': 'models/heart.pkl',
            'knnmodel': 'models/knheart.pkl',
            'svcmodel': 'models/svheart.pkl'
        }
        
        # Suppress version mismatch warnings
        with warnings.catch_warnings():
            warnings.filterwarnings('ignore', category=UserWarning)
            
            for model_name, file_path in model_files.items():
                try:
                    full_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), file_path)
                    if not os.path.exists(full_path):
                        print(f"Warning: Model file not found: {full_path}")
                        continue
                    
                    with open(full_path, 'rb') as f:
                        self.models[model_name] = pickle.load(f)
                    print(f"Successfully loaded {model_name}")
                except Exception as e:
                    print(f"Error loading {model_name}: {str(e)}")
                    # Continue loading other models even if one fails
    
    def predict(self, input_data, model_choice='rfmodel'):
        """
        Make prediction using specified model
        Returns: (prediction, confidence, risk_level)
        
        input_data should be a list of 14 features:
        [age, sex, cp, trestbps, chol, fbs, restecg, thalach, exang, oldpeak, slope, ca, thal, age_category]
        """
        if model_choice not in self.models:
            available_models = list(self.models.keys())
            raise ValueError(f"Model {model_choice} not found. Available models: {available_models}")
        
        model = self.models[model_choice]
        
        # Models expect exactly 14 features including age_category
        if len(input_data) != 14:
            raise ValueError(f"Expected 14 features, got {len(input_data)}")
        
        # Reshape input for prediction
        input_array = np.array(input_data, dtype=np.float64).reshape(1, -1)
        
        # Make prediction
        try:
            prediction = model.predict(input_array)[0]
        except Exception as e:
            raise ValueError(f"Prediction failed: {str(e)}")
        
        # Get probability/confidence if available
        confidence = 85.0  # Default confidence
        try:
            if hasattr(model, 'predict_proba'):
                probabilities = model.predict_proba(input_array)[0]
                confidence = max(probabilities) * 100
            elif hasattr(model, 'decision_function'):
                # For SVM, use decision function as confidence indicator
                decision = model.decision_function(input_array)[0]
                confidence = min(95.0, max(50.0, abs(decision) * 10 + 70))
        except Exception as e:
            print(f"Warning: Could not calculate confidence: {e}")
        
        # Determine risk level
        risk_level = self._calculate_risk_level(prediction, confidence)
        
        return prediction, confidence, risk_level
    
    def _calculate_risk_level(self, prediction, confidence):
        """Calculate risk level based on prediction and confidence"""
        if prediction == 0:
            return "Low Risk"
        elif confidence >= 80:
            return "High Risk"
        elif confidence >= 60:
            return "Moderate Risk"
        else:
            return "Uncertain - Retest Recommended"

