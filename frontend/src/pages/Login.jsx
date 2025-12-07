import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "../api/axiosConfig";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ 
      ...formData, 
      [name]: value 
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log('Attempting login with data:', {
        email: formData.email,
        password: formData.password ? '[REDACTED]' : 'MISSING'
      });
      
      // Log the API base URL being used
      console.log('API Base URL:', axios.defaults.baseURL);
      
      const response = await axios.post("/auth/login", {
        email: formData.email,
        password: formData.password
      });

      console.log('Login response:', response.data);
      
      // Verify token exists in response
      if (!response.data.access_token) {
        setError("Login failed: No token received from server");
        return;
      }
      
      // Store user data and token separately
      login(response.data.user, response.data.access_token);
      
      // Verify token was stored
      const storedToken = localStorage.getItem('token');
      console.log('Token stored:', storedToken ? 'Yes' : 'No', storedToken ? storedToken.substring(0, 20) + '...' : '');
      
      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error('Login error:', err);
      if (err.response) {
        // Server responded with error status
        console.error('Error response:', err.response);
        const errorMessage = err.response.data?.message || "Login failed. Please try again.";
        setError(errorMessage);
      } else if (err.request) {
        // Request made but no response received
        console.error('Network Error Details:', err.request);
        console.error('Request config:', err.config);
        setError("Network error. Please check your connection and try again.");
      } else {
        // Something else happened
        console.error('Unexpected Error:', err.message);
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
      
      <motion.div
        className="max-w-md w-full relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            className="inline-block p-4 bg-heartRed rounded-3xl mb-6 shadow-2xl"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <FaLock className="text-5xl text-white" />
          </motion.div>
          <h1 className="text-5xl font-black mb-3">
            <span className="text-heartRed">
              Welcome Back
            </span>
          </h1>
          <p className="text-gray-600 text-lg">Sign in to continue your journey</p>
        </div>

        {/* Login Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-2xl p-8 space-y-6 border border-gray-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-healthBlue focus:outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Password</label>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="text-right">
            <Link to="/forgot-password" className="text-healthBlue font-medium hover:underline text-sm">
              Forgot Password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-heartRed hover:bg-heartRedDark text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          {/* Divider */}
          <div className="text-center text-gray-500">
            Don't have an account?{" "}
            <Link to="/signup" className="text-heartRed font-bold hover:underline">
              Sign Up
            </Link>
          </div>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default Login;