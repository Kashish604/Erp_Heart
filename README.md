# HeartPredict - AI-Powered Heart Disease Prediction Platform

A comprehensive heart disease prediction platform built with Flask (SQLite) backend and React frontend, featuring machine learning models for accurate risk assessment and emergency doctor contact system.

## 🎯 Features

- **AI-Powered Predictions**: Three ML models (Random Forest, K-NN, SVM) for heart disease detection
- **User Authentication**: Secure JWT-based authentication system
- **Health Dashboard**: Track prediction history and health trends with statistics
- **Interactive UI**: Beautiful, animated interface with Framer Motion
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Personalized Recommendations**: Get health advice based on your assessment
- **Emergency Doctor Contact**: Quick access to certified cardiologists 24/7
- **AI Chatbot**: Rule-based assistant for heart health queries
- **Prediction History**: Detailed view of all past assessments with trend analysis
- **Health Profile Management**: Store and manage your medical information

## 🛠️ Tech Stack

### Backend
- **Flask 3.0.0** - Python web framework
- **SQLite** - Lightweight database
- **Flask-SQLAlchemy 3.1.1** - ORM for database operations
- **Flask-JWT-Extended 4.6.0** - JWT authentication
- **Scikit-learn 1.0.2** - Machine learning models
- **Numpy 1.22.4 & Pandas 1.3.5** - Data processing
- **Joblib 1.1.0** - Model serialization

### Frontend
- **React 18.2.0** - UI framework
- **Vite 5.4.21** - Build tool
- **Tailwind CSS 3.3.0** - Styling with custom color scheme
- **Framer Motion 12.23.22** - Animations
- **React Router 6.17.0** - Navigation
- **Axios 1.6.0** - HTTP client
- **React Icons 5.5.0** - Icon library

## 📁 Project Structure

```
HeartPredict/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── init_db.py             # Database initialization script
│   ├── requirements.txt       # Python dependencies
│   ├── config.py              # Configuration settings
│   ├── models/                # ML model files (.pkl)
│   │   ├── heart.pkl          # Random Forest model
│   │   ├── knheart.pkl        # K-NN model
│   │   └── svheart.pkl        # SVM model
│   ├── models_db/             # Database models
│   │   ├── __init__.py
│   │   ├── user.py            # User model
│   │   ├── prediction.py     # Prediction model
│   │   └── health_profile.py  # Health profile model
│   ├── routes/                # API routes
│   │   ├── __init__.py
│   │   ├── auth_routes.py     # Authentication endpoints
│   │   ├── prediction_routes.py  # Prediction endpoints
│   │   ├── history_routes.py  # History endpoints
│   │   ├── profile_routes.py  # Profile endpoints
│   │   └── chatbot_routes.py  # Chatbot endpoints
│   └── utils/                 # Utility functions
│       ├── __init__.py
│       └── ml_predictor.py    # ML model loader and predictor
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosConfig.js  # API configuration
│   │   ├── components/        # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   └── Chatbot.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── HealthCheck.jsx
│   │   │   ├── Results.jsx
│   │   │   ├── History.jsx
│   │   │   ├── PredictionDetails.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── SOS.jsx        # Emergency doctor contact
│   │   │   ├── FAQs.jsx
│   │   │   ├── ContactUs.jsx
│   │   │   ├── PrivacyPolicy.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── ForgotPassword.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Authentication context
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── tailwind.config.js     # Tailwind configuration
│   ├── package.json
│   └── .env
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Python 3.10+
- Node.js 14+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create `.env` file:
```env
FLASK_APP=app.py
FLASK_ENV=development
JWT_SECRET_KEY=your-secret-key-change-in-production
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5000
```

6. Initialize database:
```bash
python init_db.py
```

7. Start Flask server:
```bash
python app.py
```

Backend will run on: **http://localhost:5000**

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start development server:
```bash
npm run dev
```

Frontend will run on: **http://localhost:5173**

## 📖 Usage

### 1. Register/Login
- Create a new account or login with existing credentials
- Default admin account (created automatically):
  - Email: `admin@heartpredict.com`
  - Password: `admin123`

### 2. Health Assessment
- Navigate to "Health Check" page
- Fill in 14 medical parameters:
  - Age, Sex, Chest Pain Type
  - Blood Pressure, Cholesterol
  - Fasting Blood Sugar, Resting ECG
  - Max Heart Rate, Exercise Induced Angina
  - ST Depression, Slope
  - Major Vessels, Thalassemia, Age Category
- Select ML model (Random Forest, K-NN, or SVM)
- Click "Analyze Heart Health"

### 3. View Results
- See prediction result (Heart Disease Detected / No Heart Disease)
- View risk level (Low / Moderate / High)
- Check confidence percentage
- Read personalized health recommendations
- Compare results from all three models

### 4. Track History
- View all past predictions in the History page
- See detailed statistics on Dashboard
- Click "View Details" to see complete prediction information
- Track risk trends over time

### 5. Emergency Contact
- Access "Emergency Doctor Contact" page (SOS)
- View list of certified cardiologists
- Contact doctors via Call, Message (WhatsApp), or Email
- Available 24/7 for urgent consultations

### 6. AI Chatbot
- Click the chatbot icon in the bottom right
- Ask questions about heart health, risk factors, symptoms
- Get instant answers and recommendations

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Predictions
- `POST /api/predict/check` - Make heart disease prediction
- `POST /api/predict/compare` - Compare all three models

### History
- `GET /api/history/` - Get prediction history
- `GET /api/history/:id` - Get specific prediction details
- `GET /api/history/stats` - Get user statistics

### Health Profile
- `GET /api/profile/health` - Get health profile
- `PUT /api/profile/health` - Update health profile

### Chatbot
- `POST /api/chatbot/message` - Send message to chatbot

## 🤖 ML Models

The platform uses three pre-trained machine learning models:

1. **Random Forest** (`rfmodel`) - Best for complex patterns
   - Ensemble learning method
   - High accuracy and robustness
   - File: `models/heart.pkl`

2. **K-Nearest Neighbors** (`knnmodel`) - Best for similarity matching
   - Instance-based learning
   - Good for pattern recognition
   - File: `models/knheart.pkl`

3. **Support Vector Machine** (`svcmodel`) - Best for accuracy
   - Kernel-based classification
   - Effective in high-dimensional spaces
   - File: `models/svheart.pkl`

All models are trained on the Cleveland Heart Disease dataset with 14 medical parameters.

## 🗄️ Database Schema

### Users Table
- `id`, `name`, `email`, `password_hash`
- `role` (user/doctor/admin)
- `phone`, `city`
- `created_at`, `updated_at`

### Predictions Table
- `id`, `user_id`, `timestamp`
- All 14 medical input parameters (age, sex, cp, trestbps, chol, fbs, restecg, thalach, exang, oldpeak, slope, ca, thal, age_category)
- `model_used`, `prediction_result` (0 or 1)
- `confidence`, `risk_level`, `recommendations` (JSON)

### Health Profiles Table
- `id`, `user_id`
- Basic info (DOB, gender, height, weight)
- Medical history (allergies, conditions, medications)
- Lifestyle (smoking, alcohol, exercise)

## 🎨 Design & Styling

### Color Scheme
- **Heart Red**: `#D32F2F` (primary), `#C62828` (dark)
- **Health Blue**: `#2196F3` (primary), `#1E88E5` (dark)
- **Medical White**: `#FFFFFF`

Custom Tailwind colors are defined in `tailwind.config.js`:
- `heartRed` / `heartRedDark`
- `healthBlue` / `healthBlueDark`
- `medicalWhite`

## 🚀 Deployment

### Backend Deployment (Render/Heroku)
1. Set environment variables in platform settings
2. Use provided `Procfile` or create one:
   ```
   web: python app.py
   ```
3. Deploy Flask app
4. Ensure `ALLOWED_ORIGINS` includes your frontend URL

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Set `VITE_API_URL` environment variable to your backend URL
3. Deploy `dist` folder
4. Configure redirects for React Router (see `_redirects` file)

## 🔒 Security Features

- Password hashing with Werkzeug (Flask's built-in)
- JWT token authentication (24-hour expiration)
- SQLite database with SQLAlchemy ORM (prevents SQL injection)
- Input validation and sanitization
- CORS protection with configurable origins
- Environment variable management
- Request logging middleware for debugging

## 📱 Pages & Routes

- `/` - Home page
- `/login` - User login
- `/signup` - User registration
- `/forgot-password` - Password recovery
- `/health-check` - Heart disease assessment form
- `/results` - Prediction results
- `/history` - Prediction history list
- `/history/:id` - Detailed prediction view
- `/dashboard` - User dashboard with statistics
- `/profile` - User profile management
- `/sos` - Emergency doctor contact
- `/faqs` - Frequently asked questions
- `/contact` - Contact us page
- `/privacy` - Privacy policy

## 👥 Contact & Support

- **Email**: support@heartpredict.com
- **Phone**: +91 9948843999
- **Location**: Worldwide Service

### Social Media
- **Instagram**: [@pahaadan_777](https://www.instagram.com/pahaadan_777/)
- **GitHub**: [Kashish604](https://github.com/Kashish604)
- **LinkedIn**: [Kashish Bhakuni](https://www.linkedin.com/in/kashish-bhakuni-54178b256)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- ML models trained on Cleveland Heart Disease Dataset
- UI design inspired by modern health applications
- Built with love for better healthcare accessibility

---

## ⚠️ Medical Disclaimer

**This application is for educational and informational purposes only. It is NOT a substitute for professional medical advice, diagnosis, or treatment.**

- Always seek the advice of qualified healthcare providers with any questions you may have regarding medical conditions
- Never disregard professional medical advice or delay in seeking it because of something you have read on this platform
- If you think you may have a medical emergency, call your doctor or emergency services immediately
- For life-threatening emergencies, call **108** or **102** immediately

The predictions provided by this platform are based on machine learning models and should be used as a screening tool only. Always consult with a qualified cardiologist for proper medical evaluation and treatment.

---

**Made with ❤️ for better heart health**
