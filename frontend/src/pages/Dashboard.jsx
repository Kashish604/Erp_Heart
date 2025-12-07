import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "../api/axiosConfig";
import { FaHeartbeat, FaChartLine, FaHistory, FaExclamationTriangle, FaCheckCircle, FaStethoscope } from "react-icons/fa";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentPredictions, setRecentPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Check if user is logged in
      const token = localStorage.getItem('token');
      if (!token) {
        console.log("No token found, user not logged in");
        setLoading(false);
        return;
      }

      const [statsRes, historyRes] = await Promise.all([
        axios.get("/history/stats"),
        axios.get("/history/")
      ]);
      
      setStats(statsRes.data);
      setRecentPredictions(historyRes.data.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      // Set empty defaults so dashboard still shows
      setStats({
        total_predictions: 0,
        risk_distribution: {},
        recent_trends: [],
        average_confidence: 0
      });
      setRecentPredictions([]);
      setLoading(false);
    }
  };
 
  const getRiskColor = (riskLevel) => {
    if (riskLevel?.includes('Low')) return 'bg-green-100 text-green-800';
    if (riskLevel?.includes('Moderate')) return 'bg-yellow-100 text-yellow-800';
    if (riskLevel?.includes('High')) return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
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
          className="mb-12"
        >
          <h1 className="text-5xl font-black text-gray-800 mb-4">
            Your Health <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">Dashboard</span>
          </h1>
          <p className="text-xl text-gray-600">Monitor your heart health journey</p>
        </motion.div>

        {/* Statistics Cards */}
        {stats && stats.total_predictions > 0 ? (
          <>
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              <motion.div
                className="bg-white p-6 rounded-2xl shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <FaHistory className="text-4xl text-red-600 mb-3" />
                <h3 className="text-gray-600 font-semibold mb-1">Total Assessments</h3>
                <p className="text-4xl font-black text-gray-800">{stats.total_predictions}</p>
              </motion.div>

        <motion.div
                className="bg-white p-6 rounded-2xl shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
                <FaChartLine className="text-4xl text-rose-600 mb-3" />
                <h3 className="text-gray-600 font-semibold mb-1">Avg Confidence</h3>
                <p className="text-4xl font-black text-gray-800">{stats.average_confidence?.toFixed(1)}%</p>
        </motion.div>

              <motion.div
                className="bg-white p-6 rounded-2xl shadow-lg col-span-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <FaHeartbeat className="text-4xl text-pink-600 mb-3" />
                <h3 className="text-gray-600 font-semibold mb-2">Risk Distribution</h3>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  {Object.entries(stats.risk_distribution).map(([risk, count]) => (
                    <div key={risk} className={`px-3 py-2 rounded-lg font-bold ${getRiskColor(risk)}`}>
                      <div className="text-2xl">{count}</div>
                      <div className="text-xs">{risk}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Recent Predictions */}
            <motion.div
              className="bg-white rounded-2xl shadow-lg p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-black text-gray-800">Recent Assessments</h2>
                <Link
                  to="/history"
                  className="text-red-600 hover:text-red-700 font-bold flex items-center gap-2"
                >
                  View All <FaHistory />
                </Link>
              </div>

              <div className="space-y-4">
                {recentPredictions.map((prediction, index) => (
                  <motion.div
                    key={prediction.id}
                    className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-full ${
                        prediction.result.prediction === 1 ? 'bg-red-100' : 'bg-green-100'
                      }`}>
                        {prediction.result.prediction === 1 ? 
                          <FaExclamationTriangle className="text-2xl text-red-600" /> :
                          <FaCheckCircle className="text-2xl text-green-600" />
                        }
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{prediction.result.result_text}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(prediction.timestamp).toLocaleDateString()} • 
                          {prediction.result.model_used === 'rfmodel' && ' Random Forest'}
                          {prediction.result.model_used === 'knnmodel' && ' K-NN'}
                          {prediction.result.model_used === 'svcmodel' && ' SVM'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`px-4 py-2 rounded-full font-bold text-sm ${getRiskColor(prediction.result.risk_level)}`}>
                        {prediction.result.risk_level}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {prediction.result.confidence.toFixed(1)}% confident
                      </div>
                    </div>
              </motion.div>
            ))}
          </div>
            </motion.div>
          </>
        ) : (
          /* Empty State */
          <motion.div
            className="bg-white rounded-2xl shadow-lg p-12 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <FaHeartbeat className="text-8xl text-gray-300 mx-auto mb-6" />
            <h2 className="text-3xl font-black text-gray-800 mb-4">No Assessment History Yet</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Start your first heart health assessment to track your progress and get personalized recommendations
            </p>
            <Link
              to="/health-check"
              className="inline-block bg-gradient-to-r from-red-600 to-rose-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              Get Your First Assessment
            </Link>
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link
            to="/health-check"
            className="bg-gradient-to-r from-red-600 to-rose-600 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition group"
          >
            <FaStethoscope className="text-5xl mb-4 group-hover:scale-110 transition" />
            <h3 className="text-2xl font-bold mb-2">New Assessment</h3>
            <p className="opacity-90">Check your heart health now</p>
          </Link>

          <Link
            to="/profile"
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition border-2 border-red-100 group"
          >
            <FaHeartbeat className="text-5xl text-red-600 mb-4 group-hover:scale-110 transition" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Update Profile</h3>
            <p className="text-gray-600">Manage your health information</p>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
