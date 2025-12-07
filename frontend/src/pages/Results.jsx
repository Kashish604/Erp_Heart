import React from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FaHeartbeat, FaCheckCircle, FaExclamationTriangle, FaChartLine, FaArrowLeft } from 'react-icons/fa';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result, input } = location.state || {};

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-rose-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No results found</h2>
          <Link to="/health-check" className="text-red-600 hover:text-red-700 font-semibold">
            Go to Health Check
          </Link>
        </div>
      </div>
    );
  }

  const getRiskColor = (riskLevel) => {
    if (riskLevel.includes('Low')) return 'text-green-600 bg-green-100 border-green-300';
    if (riskLevel.includes('Moderate')) return 'text-yellow-600 bg-yellow-100 border-yellow-300';
    if (riskLevel.includes('High')) return 'text-red-600 bg-red-100 border-red-300';
    return 'text-gray-600 bg-gray-100 border-gray-300';
  };

  const getRiskIcon = (prediction) => {
    return prediction === 1 ? <FaExclamationTriangle className="text-5xl" /> : <FaCheckCircle className="text-5xl" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-rose-50 py-20">
      <div className="container mx-auto px-6">
        <motion.button
          onClick={() => navigate('/health-check')}
          className="mb-6 flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <FaArrowLeft /> Back to Health Check
        </motion.button>

        <motion.div
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-center mb-8">
            <motion.div
              className={`inline-block p-6 rounded-full mb-4 ${
                result.result.prediction === 1 ? 'bg-red-100' : 'bg-green-100'
              }`}
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              {getRiskIcon(result.result.prediction)}
            </motion.div>
            
            <h1 className="text-4xl font-black text-gray-800 mb-2">
              {result.result.result_text}
            </h1>
            
            <div className={`inline-block px-6 py-3 rounded-full font-bold text-lg border-2 ${getRiskColor(result.result.risk_level)}`}>
              {result.result.risk_level}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div
              className="bg-gradient-to-br from-red-50 to-rose-50 p-6 rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <FaHeartbeat className="text-3xl text-red-600" />
                <h3 className="text-xl font-bold text-gray-800">Confidence Level</h3>
              </div>
              <div className="relative w-full bg-gray-200 rounded-full h-4 mb-2">
                <motion.div
                  className="bg-gradient-to-r from-red-600 to-rose-600 h-4 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${result.result.confidence}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <p className="text-3xl font-black text-gray-800">{result.result.confidence.toFixed(1)}%</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <FaChartLine className="text-3xl text-blue-600" />
                <h3 className="text-xl font-bold text-gray-800">Model Used</h3>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {result.result.model_used === 'rfmodel' && 'Random Forest'}
                {result.result.model_used === 'knnmodel' && 'K-Nearest Neighbors'}
                {result.result.model_used === 'svcmodel' && 'Support Vector Machine'}
              </p>
            </motion.div>
          </div>

          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Health Recommendations</h3>
            <div className="space-y-3">
              {result.result.recommendations.map((rec, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <span className="text-2xl">{rec.split(' ')[0]}</span>
                  <p className="text-gray-700 font-medium">{rec.substring(rec.indexOf(' ') + 1)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="flex gap-4">
            <Link
              to="/history"
              className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-bold text-center hover:bg-gray-300 transition"
            >
              View History
            </Link>
            <Link
              to="/health-check"
              className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 text-white py-3 rounded-xl font-bold text-center hover:shadow-lg transition"
            >
              New Assessment
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Results;

