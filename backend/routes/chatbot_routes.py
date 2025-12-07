from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required

chatbot_bp = Blueprint('chatbot', __name__)

# Simple rule-based chatbot for heart health
def get_chatbot_response(user_message):
    """Generate response based on user message"""
    message_lower = user_message.lower().strip()
    
    # Greetings
    if any(word in message_lower for word in ['hi', 'hello', 'hey', 'hii', 'hiii']):
        return "Hello! 👋 I'm your HeartPredict AI assistant. I can help you with:\n\n• Understanding heart disease risk factors\n• Explaining health assessment results\n• Providing heart health tips\n• Answering questions about the platform\n\nWhat would you like to know?"
    
    # Heart disease questions
    if any(word in message_lower for word in ['heart disease', 'heart problem', 'cardiac', 'heart attack']):
        return "Heart disease refers to various conditions affecting the heart. Common types include:\n\n• Coronary artery disease\n• Heart failure\n• Arrhythmias\n• Heart valve problems\n\nRisk factors include high blood pressure, high cholesterol, smoking, diabetes, and family history. Our AI models can help assess your risk based on medical parameters."
    
    # Risk factors
    if any(word in message_lower for word in ['risk', 'risk factor', 'factors', 'prevent']):
        return "Common heart disease risk factors include:\n\n🔴 **Modifiable:**\n• High blood pressure\n• High cholesterol\n• Smoking\n• Diabetes\n• Obesity\n• Physical inactivity\n• Poor diet\n\n🟡 **Non-modifiable:**\n• Age\n• Family history\n• Gender\n• Genetics\n\nYou can reduce risk by maintaining a healthy lifestyle, regular exercise, and monitoring your health parameters."
    
    # Blood pressure
    if any(word in message_lower for word in ['blood pressure', 'bp', 'hypertension', 'pressure']):
        return "Blood pressure measures the force of blood against artery walls:\n\n• **Normal:** < 120/80 mm Hg\n• **Elevated:** 120-129/<80\n• **High (Stage 1):** 130-139/80-89\n• **High (Stage 2):** ≥140/≥90\n\nHigh blood pressure increases heart disease risk. Monitor regularly and consult a doctor if consistently high."
    
    # Cholesterol
    if any(word in message_lower for word in ['cholesterol', 'chol', 'ldl', 'hdl']):
        return "Cholesterol is a waxy substance in your blood:\n\n• **Total Cholesterol:**\n  - Desirable: <200 mg/dl\n  - Borderline: 200-239\n  - High: ≥240\n\n• **LDL (Bad):** <100 is optimal\n• **HDL (Good):** >60 is protective\n\nHigh cholesterol can lead to plaque buildup in arteries, increasing heart disease risk."
    
    # Assessment/Prediction
    if any(word in message_lower for word in ['assessment', 'predict', 'test', 'check', 'evaluate']):
        return "Our Heart Health Assessment uses AI models (Random Forest, SVM) to predict heart disease risk based on:\n\n📊 **14 Medical Parameters:**\n• Age, Gender, Chest Pain Type\n• Blood Pressure, Cholesterol\n• Heart Rate, ECG Results\n• Exercise Capacity, and more\n\nGo to **Health Check** page to get your personalized risk assessment with confidence scores and recommendations!"
    
    # Symptoms
    if any(word in message_lower for word in ['symptom', 'sign', 'pain', 'chest pain', 'angina']):
        return "Common heart disease symptoms include:\n\n⚠️ **Warning Signs:**\n• Chest pain or discomfort\n• Shortness of breath\n• Fatigue\n• Dizziness\n• Irregular heartbeat\n• Swelling in legs/ankles\n\nIf you experience severe chest pain or symptoms, seek immediate medical attention!"
    
    # Exercise
    if any(word in message_lower for word in ['exercise', 'workout', 'fitness', 'physical activity']):
        return "Regular exercise is crucial for heart health:\n\n💪 **Benefits:**\n• Strengthens heart muscle\n• Lowers blood pressure\n• Improves cholesterol\n• Helps maintain healthy weight\n• Reduces stress\n\n**Recommendation:** 150 minutes of moderate exercise per week (30 min, 5 days/week). Start gradually if you're new to exercise."
    
    # Diet
    if any(word in message_lower for word in ['diet', 'food', 'eat', 'nutrition', 'meal']):
        return "Heart-healthy diet tips:\n\n🥗 **Eat More:**\n• Fruits & vegetables\n• Whole grains\n• Lean proteins (fish, poultry)\n• Nuts & seeds\n• Healthy fats (olive oil)\n\n🚫 **Limit:**\n• Saturated & trans fats\n• Sodium (salt)\n• Added sugars\n• Processed foods\n• Red meat\n\nFollow a balanced diet like Mediterranean or DASH diet."
    
    # Platform/How to use
    if any(word in message_lower for word in ['how to use', 'how does it work', 'platform', 'use', 'help']):
        return "Here's how to use HeartPredict:\n\n1️⃣ **Sign Up/Login** - Create your account\n2️⃣ **Health Check** - Enter your 14 medical parameters\n3️⃣ **Get Results** - View AI prediction with risk level\n4️⃣ **Track History** - Monitor your health over time\n5️⃣ **View Dashboard** - See your statistics and trends\n\nOur AI models analyze your data and provide personalized risk assessments with actionable recommendations!"
    
    # Model information
    if any(word in message_lower for word in ['model', 'ai', 'algorithm', 'ml', 'machine learning']):
        return "HeartPredict uses advanced Machine Learning models:\n\n🤖 **Available Models:**\n• **Random Forest** - Best for complex patterns\n• **Support Vector Machine (SVM)** - High accuracy\n• **K-Nearest Neighbors** - Similarity-based\n\nThese models are trained on medical data to predict heart disease risk. You can compare results from different models on the Health Check page!"
    
    # Results interpretation
    if any(word in message_lower for word in ['result', 'meaning', 'interpret', 'understand', 'low risk', 'high risk']):
        return "Understanding your results:\n\n✅ **Low Risk:** Prediction = 0\n   - Low likelihood of heart disease\n   - Continue healthy lifestyle\n   - Regular checkups recommended\n\n⚠️ **High Risk:** Prediction = 1\n   - Consult cardiologist immediately\n   - Get comprehensive evaluation\n   - Follow medical recommendations\n\nConfidence score shows how certain the AI is about the prediction."
    
    # Default response
    return "I understand you're asking about: '" + user_message + "'\n\nI'm here to help with heart health topics! You can ask me about:\n\n• Heart disease and risk factors\n• Blood pressure and cholesterol\n• Symptoms and warning signs\n• Exercise and diet recommendations\n• How to use the platform\n• Understanding your assessment results\n\nWhat specific question can I answer for you? 💓"

@chatbot_bp.route('/message', methods=['POST'])
@jwt_required()
def chatbot_message():
    """Handle chatbot messages"""
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        
        if not user_message:
            return jsonify({"error": "Message is required"}), 400
        
        # Generate response
        response_text = get_chatbot_response(user_message)
        
        return jsonify({
            "response": response_text,
            "timestamp": str(request.timestamp) if hasattr(request, 'timestamp') else None
        }), 200
        
    except Exception as e:
        print(f"Chatbot error: {str(e)}")
        return jsonify({"error": str(e)}), 500



