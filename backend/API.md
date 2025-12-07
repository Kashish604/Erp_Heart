# HeartPredict API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "gender": "male"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "access_token": "eyJ0eXAiOiJKV1...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Get Profile
```http
GET /auth/profile
```

**Headers:** Requires authentication

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "created_at": "2024-01-01T00:00:00",
  "health_profile": {
    "gender": "male",
    "height": 175,
    "weight": 70,
    "bmi": 22.86
  }
}
```

---

## Prediction Endpoints

### Make Prediction
```http
POST /predict/check
```

**Headers:** Requires authentication

**Request Body:**
```json
{
  "age": 55,
  "sex": 1,
  "cp": 3,
  "trestbps": 140,
  "chol": 250,
  "fbs": 1,
  "restecg": 0,
  "thalach": 150,
  "exang": 1,
  "oldpeak": 2.5,
  "slope": 2,
  "ca": 2,
  "thal": 2,
  "age_category": 1,
  "model_choice": "rfmodel"
}
```

**Parameter Descriptions:**
- `age`: Age in years
- `sex`: 1=Male, 0=Female
- `cp`: Chest pain type (0-3)
- `trestbps`: Resting blood pressure (mm Hg)
- `chol`: Cholesterol (mg/dl)
- `fbs`: Fasting blood sugar > 120 mg/dl (1=Yes, 0=No)
- `restecg`: Resting ECG (0=Normal, 1=Abnormal, 2=Hypertrophy)
- `thalach`: Max heart rate achieved
- `exang`: Exercise induced angina (1=Yes, 0=No)
- `oldpeak`: ST depression
- `slope`: Slope of peak exercise ST (0-2)
- `ca`: Major vessels colored (0-3)
- `thal`: Thalassemia (0=Normal, 1=Fixed, 2=Reversible)
- `age_category`: 0=Youth(<40), 1=Adult(40-60), 2=Senior(>60)
- `model_choice`: "rfmodel", "knnmodel", or "svcmodel"

**Response:**
```json
{
  "id": 1,
  "user_id": 1,
  "timestamp": "2024-01-01T12:00:00",
  "input_parameters": { ... },
  "result": {
    "prediction": 1,
    "confidence": 85.5,
    "risk_level": "High Risk",
    "model_used": "rfmodel",
    "result_text": "Heart Disease Detected",
    "recommendations": [
      "⚠️ Consult a cardiologist immediately",
      "📋 Get cardiac evaluation",
      "🥗 Reduce cholesterol intake",
      "💊 Monitor blood pressure",
      "🚭 Avoid smoking",
      "😴 Maintain quality sleep"
    ]
  }
}
```

### Compare Models
```http
POST /predict/compare
```

**Headers:** Requires authentication

**Request Body:** Same as /predict/check (without model_choice)

**Response:**
```json
{
  "rfmodel": {
    "prediction": 1,
    "confidence": 85.5,
    "risk_level": "High Risk",
    "model_name": "Random Forest"
  },
  "knnmodel": {
    "prediction": 1,
    "confidence": 78.2,
    "risk_level": "Moderate Risk",
    "model_name": "K-Nearest Neighbors"
  },
  "svcmodel": {
    "prediction": 1,
    "confidence": 85.0,
    "risk_level": "High Risk",
    "model_name": "Support Vector Machine"
  }
}
```

---

## History Endpoints

### Get All Predictions
```http
GET /history/
```

**Headers:** Requires authentication

**Response:**
```json
[
  {
    "id": 1,
    "user_id": 1,
    "timestamp": "2024-01-01T12:00:00",
    "input_parameters": { ... },
    "result": { ... }
  }
]
```

### Get Single Prediction
```http
GET /history/:prediction_id
```

**Headers:** Requires authentication

**Response:** Single prediction object

### Get Statistics
```http
GET /history/stats
```

**Headers:** Requires authentication

**Response:**
```json
{
  "total_predictions": 10,
  "risk_distribution": {
    "Low Risk": 3,
    "Moderate Risk": 4,
    "High Risk": 3
  },
  "recent_trends": [ ... ],
  "average_confidence": 82.5
}
```

---

## Health Profile Endpoints

### Get Health Profile
```http
GET /profile/health
```

**Headers:** Requires authentication

**Response:**
```json
{
  "id": 1,
  "user_id": 1,
  "gender": "male",
  "blood_type": "A+",
  "height": 175,
  "weight": 70,
  "bmi": 22.86,
  "allergies": ["Penicillin"],
  "chronic_conditions": ["Diabetes"],
  "medications": ["Metformin"],
  "smoking_status": "never",
  "alcohol_consumption": "moderate",
  "exercise_frequency": "daily"
}
```

### Update Health Profile
```http
PUT /profile/health
```

**Headers:** Requires authentication

**Request Body:**
```json
{
  "gender": "male",
  "height": 175,
  "weight": 70,
  "smoking_status": "never",
  "exercise_frequency": "daily",
  "allergies": ["Penicillin"],
  "medications": ["Metformin"]
}
```

**Response:**
```json
{
  "message": "Health profile updated successfully",
  "profile": { ... }
}
```

---

## Error Responses

All endpoints may return error responses:

### 400 Bad Request
```json
{
  "error": "Missing field: age"
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid credentials"
}
```

### 404 Not Found
```json
{
  "error": "User not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error message"
}
```

---

## Rate Limiting

Currently no rate limiting implemented. Recommended for production deployment.

## CORS

Configured to allow requests from:
- http://localhost:5173
- http://localhost:5000

Update `ALLOWED_ORIGINS` in `.env` for production domains.

