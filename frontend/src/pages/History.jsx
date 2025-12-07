import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from '../api/axiosConfig';
import { FaHistory, FaHeartbeat, FaCalendarAlt, FaChartLine } from 'react-icons/fa';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchHistory();
    fetchStats();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('/history/');
      setHistory(response.data);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/history/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const getRiskColor = (riskLevel) => {
    if (riskLevel.includes('Low')) return 'bg-green-100 text-green-800 border-green-300';
    if (riskLevel.includes('Moderate')) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    if (riskLevel.includes('High')) return 'bg-red-100 text-red-800 border-red-300';
    return 'bg-gray-100 text-gray-800 border-gray-300';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-rose-50">
        <motion.div
          className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-rose-50 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-block bg-gradient-to-r from-red-600 to-rose-600 text-white p-4 rounded-2xl mb-4"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <FaHistory className="text-5xl" />
          </motion.div>
          <h1 className="text-5xl font-black text-gray-800 mb-4">
            Prediction <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">History</span>
          </h1>
          <p className="text-xl text-gray-600">Track your heart health assessments over time</p>
        </motion.div>

        {stats && (
          <motion.div
            className="grid md:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <FaChartLine className="text-4xl text-red-600 mb-3" />
              <h3 className="text-gray-600 font-semibold mb-2">Total Assessments</h3>
              <p className="text-4xl font-black text-gray-800">{stats.total_predictions}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <FaHeartbeat className="text-4xl text-rose-600 mb-3" />
              <h3 className="text-gray-600 font-semibold mb-2">Average Confidence</h3>
              <p className="text-4xl font-black text-gray-800">{stats.average_confidence?.toFixed(1)}%</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <FaCalendarAlt className="text-4xl text-pink-600 mb-3" />
              <h3 className="text-gray-600 font-semibold mb-2">Risk Distribution</h3>
              <div className="text-sm space-y-1">
                {Object.entries(stats.risk_distribution).map(([risk, count]) => (
                  <div key={risk} className="flex justify-between">
                    <span className="text-gray-600">{risk}:</span>
                    <span className="font-bold text-gray-800">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {history.length === 0 ? (
          <motion.div
            className="text-center py-12 bg-white rounded-2xl shadow-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <FaHistory className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-600 mb-4">No Assessment History</h3>
            <p className="text-gray-500 mb-6">Start your first heart health assessment</p>
            <Link
              to="/health-check"
              className="inline-block bg-gradient-to-r from-red-600 to-rose-600 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition"
            >
              Get Started
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {history.map((prediction, index) => (
              <motion.div
                key={prediction.id}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-4 py-2 rounded-full font-bold text-sm border-2 ${getRiskColor(prediction.result.risk_level)}`}>
                        {prediction.result.risk_level}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {new Date(prediction.timestamp).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {prediction.result.result_text}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span>Confidence: <strong>{prediction.result.confidence.toFixed(1)}%</strong></span>
                      <span>Model: <strong>
                        {prediction.result.model_used === 'rfmodel' && 'Random Forest'}
                        {prediction.result.model_used === 'knnmodel' && 'K-NN'}
                        {prediction.result.model_used === 'svcmodel' && 'SVM'}
                      </strong></span>
                      <span>Age: <strong>{prediction.input_parameters.age}</strong></span>
                      <span>BP: <strong>{prediction.input_parameters.trestbps} mm Hg</strong></span>
                      <span>Cholesterol: <strong>{prediction.input_parameters.chol} mg/dl</strong></span>
                    </div>
                  </div>
                  <Link
                    to={`/history/${prediction.id}`}
                    className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl transition whitespace-nowrap"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;

