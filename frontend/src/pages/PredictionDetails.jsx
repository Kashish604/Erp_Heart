import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from '../api/axiosConfig';
import { FaArrowLeft, FaHeartbeat, FaCheckCircle, FaExclamationTriangle, FaChartLine, FaCalendarAlt } from 'react-icons/fa';

const PredictionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPredictionDetails();
  }, [id]);

  const fetchPredictionDetails = async () => {
    try {
      const response = await axios.get(`/history/${id}`);
      setPrediction(response.data);
    } catch (error) {
      console.error('Error fetching prediction details:', error);
      setError('Failed to load prediction details');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (riskLevel) => {
    if (riskLevel?.includes('Low')) return 'text-green-600 bg-green-100 border-green-300';
    if (riskLevel?.includes('Moderate')) return 'text-yellow-600 bg-yellow-100 border-yellow-300';
    if (riskLevel?.includes('High')) return 'text-heartRed bg-red-100 border-red-300';
    return 'text-gray-600 bg-gray-100 border-gray-300';
  };

  const getModelName = (model) => {
    const models = {
      'rfmodel': 'Random Forest',
      'knnmodel': 'K-Nearest Neighbors',
      'svcmodel': 'Support Vector Machine'
    };
    return models[model] || model;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <motion.div
          className="w-16 h-16 border-4 border-heartRed border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    );
  }

  if (error || !prediction) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{error || 'Prediction not found'}</h2>
          <Link to="/history" className="text-heartRed hover:text-heartRedDark font-semibold">
            Back to History
          </Link>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-white py-20">
      <div className="container mx-auto px-6">
        <motion.button
          onClick={() => navigate('/history')}
          className="mb-6 flex items-center gap-2 text-heartRed hover:text-heartRedDark font-semibold"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <FaArrowLeft /> Back to History
        </motion.button>

        <motion.div
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8 border border-gray-100"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {/* Header */}
          <div className="text-center mb-8 pb-6 border-b border-gray-200">
            <motion.div
              className={`inline-block p-4 rounded-full mb-4 ${
                prediction.result?.prediction === 1 
                  ? 'bg-red-100 text-heartRed' 
                  : 'bg-green-100 text-green-600'
              }`}
            >
              {prediction.result?.prediction === 1 ? (
                <FaExclamationTriangle className="text-5xl" />
              ) : (
                <FaCheckCircle className="text-5xl" />
              )}
            </motion.div>
            <h1 className="text-4xl font-black text-gray-800 mb-2">
              Prediction Details
            </h1>
            <div className="flex items-center justify-center gap-4 text-gray-600">
              <FaCalendarAlt />
              <span>
                {new Date(prediction.timestamp).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
          </div>

          {/* Risk Level Badge */}
          <div className="text-center mb-8">
            <span className={`px-6 py-3 rounded-full font-bold text-lg border-2 ${getRiskColor(prediction.result?.risk_level)}`}>
              {prediction.result?.risk_level}
            </span>
          </div>

          {/* Main Results */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <FaChartLine className="text-3xl text-healthBlue mb-3" />
              <h3 className="text-gray-600 font-semibold mb-2">Confidence</h3>
              <p className="text-3xl font-black text-gray-800">{prediction.result?.confidence?.toFixed(1)}%</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <FaHeartbeat className="text-3xl text-heartRed mb-3" />
              <h3 className="text-gray-600 font-semibold mb-2">Result</h3>
              <p className="text-3xl font-black text-gray-800">
                {prediction.result?.prediction === 1 ? 'Disease' : 'No Disease'}
              </p>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <FaChartLine className="text-3xl text-healthBlue mb-3" />
              <h3 className="text-gray-600 font-semibold mb-2">Model Used</h3>
              <p className="text-lg font-black text-gray-800">{getModelName(prediction.result?.model_used)}</p>
            </div>
          </div>

          {/* Input Parameters */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Input Parameters</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Age:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.age} years</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Sex:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.sex === 1 ? 'Male' : 'Female'}</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Chest Pain Type:</span>
                <span className="font-bold text-gray-800 ml-2">
                  {['Typical Angina', 'Atypical Angina', 'Non-anginal Pain', 'Asymptomatic'][prediction.input_parameters?.cp]}
                </span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Resting BP:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.trestbps} mm Hg</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Cholesterol:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.chol} mg/dl</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Fasting Blood Sugar:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.fbs === 1 ? 'Yes (>120)' : 'No'}</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Resting ECG:</span>
                <span className="font-bold text-gray-800 ml-2">
                  {['Normal', 'ST-T Abnormality', 'LV Hypertrophy'][prediction.input_parameters?.restecg]}
                </span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Max Heart Rate:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.thalach} bpm</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Exercise Angina:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.exang === 1 ? 'Yes' : 'No'}</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">ST Depression:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.oldpeak}</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Slope:</span>
                <span className="font-bold text-gray-800 ml-2">
                  {['Upsloping', 'Flat', 'Downsloping'][prediction.input_parameters?.slope]}
                </span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Major Vessels:</span>
                <span className="font-bold text-gray-800 ml-2">{prediction.input_parameters?.ca}</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <span className="text-gray-600">Thalassemia:</span>
                <span className="font-bold text-gray-800 ml-2">
                  {['Normal', 'Fixed Defect', 'Reversible Defect'][prediction.input_parameters?.thal]}
                </span>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          {prediction.result?.recommendations && prediction.result.recommendations.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Recommendations</h2>
              <div className="space-y-3">
                {prediction.result.recommendations.map((rec, index) => (
                  <motion.div
                    key={index}
                    className="bg-blue-50 border-l-4 border-healthBlue p-4 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <p className="text-gray-800">{rec}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center pt-6 border-t border-gray-200">
            <Link
              to="/health-check"
              className="px-6 py-3 bg-heartRed hover:bg-heartRedDark text-white font-semibold rounded-xl transition"
            >
              New Assessment
            </Link>
            <Link
              to="/history"
              className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl transition"
            >
              Back to History
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PredictionDetails;

