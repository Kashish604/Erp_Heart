import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axiosConfig';
import { FaHeartbeat, FaStethoscope } from 'react-icons/fa';

const HealthCheck = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    age: '',
    sex: '1',
    cp: '0',
    trestbps: '',
    chol: '',
    fbs: '0',
    restecg: '0',
    thalach: '',
    exang: '0',
    oldpeak: '',
    slope: '0',
    ca: '0',
    thal: '0',
    age_category: '1',
    model_choice: 'rfmodel'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('/predict/check', formData);
      navigate('/results', { state: { result: response.data, input: formData } });
    } catch (error) {
      alert('Prediction failed: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-block bg-heartRed text-white p-4 rounded-2xl mb-4"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <FaHeartbeat className="text-5xl" />
          </motion.div>
          <h1 className="text-5xl font-black text-gray-800 mb-4">
            Heart Health <span className="text-heartRed">Assessment</span>
          </h1>
          <p className="text-xl text-gray-600">Enter your health parameters for AI-powered risk analysis</p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Age (years)</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
                placeholder="Enter your age"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Sex</label>
              <select
                name="sex"
                value={formData.sex}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="1">Male</option>
                <option value="0">Female</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Chest Pain Type</label>
              <select
                name="cp"
                value={formData.cp}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="0">Typical Angina</option>
                <option value="1">Atypical Angina</option>
                <option value="2">Non-anginal Pain</option>
                <option value="3">Asymptomatic</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Resting Blood Pressure (mm Hg)</label>
              <input
                type="number"
                name="trestbps"
                value={formData.trestbps}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
                placeholder="e.g., 120"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Serum Cholesterol (mg/dl)</label>
              <input
                type="number"
                name="chol"
                value={formData.chol}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
                placeholder="e.g., 200"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Fasting Blood Sugar {'>'} 120 mg/dl</label>
              <select
                name="fbs"
                value={formData.fbs}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Resting ECG Results</label>
              <select
                name="restecg"
                value={formData.restecg}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="0">Normal</option>
                <option value="1">ST-T Wave Abnormality</option>
                <option value="2">Left Ventricular Hypertrophy</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Maximum Heart Rate Achieved</label>
              <input
                type="number"
                name="thalach"
                value={formData.thalach}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
                placeholder="e.g., 150"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Exercise Induced Angina</label>
              <select
                name="exang"
                value={formData.exang}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">ST Depression (oldpeak)</label>
              <input
                type="number"
                step="0.1"
                name="oldpeak"
                value={formData.oldpeak}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
                placeholder="e.g., 1.5"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Slope of Peak Exercise ST Segment</label>
              <select
                name="slope"
                value={formData.slope}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="0">Upsloping</option>
                <option value="1">Flat</option>
                <option value="2">Downsloping</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Major Vessels Colored (0-3)</label>
              <select
                name="ca"
                value={formData.ca}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="0">0</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Thalassemia</label>
              <select
                name="thal"
                value={formData.thal}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="0">Normal</option>
                <option value="1">Fixed Defect</option>
                <option value="2">Reversible Defect</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Age Category</label>
              <select
                name="age_category"
                value={formData.age_category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-healthBlue focus:outline-none transition"
              >
                <option value="0">Youth ({'<'}40)</option>
                <option value="1">Adult (40-60)</option>
                <option value="2">Senior ({'>'}60)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-700 font-semibold mb-2">Select AI Model</label>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { value: 'rfmodel', name: 'Random Forest', icon: '🌲', desc: 'Best for complex patterns' },
                  { value: 'knnmodel', name: 'K-Nearest Neighbors', icon: '🎯', desc: 'Best for similarity matching' },
                  { value: 'svcmodel', name: 'Support Vector Machine', icon: '⚡', desc: 'Best for accuracy' }
                ].map((model) => (
                  <motion.div
                    key={model.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`cursor-pointer p-4 rounded-xl border-2 transition ${
                      formData.model_choice === model.value
                        ? 'border-heartRed bg-blue-50'
                        : 'border-gray-200 hover:border-healthBlue'
                    }`}
                    onClick={() => setFormData({ ...formData, model_choice: model.value })}
                  >
                    <div className="text-3xl mb-2">{model.icon}</div>
                    <div className="font-bold text-gray-800">{model.name}</div>
                    <div className="text-sm text-gray-600">{model.desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full mt-8 bg-heartRed hover:bg-heartRedDark text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <motion.div
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Analyzing...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <FaStethoscope /> Analyze Heart Health
              </span>
            )}
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
};

export default HealthCheck;

