import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHeartbeat, FaChartLine, FaHistory, FaStethoscope } from "react-icons/fa";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";

const Home = () => {
  return (
    <div className="overflow-hidden relative">
      {/* Floating Heart Particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`heart-particle-${i}`}
          className="absolute text-3xl pointer-events-none z-0 opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, Math.sin(i) * 30, 0],
            rotate: [0, 180, 360],
            scale: [0.8, 1.2, 0.8],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          ❤️
        </motion.div>
      ))}
      
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <Features />

      {/* How It Works Section */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-4">
            How <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">It Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get your heart health assessment in three simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              step: "1",
              icon: <FaStethoscope className="text-5xl" />,
              title: "Enter Health Data",
              description: "Fill in 14 medical parameters including age, blood pressure, cholesterol, and more",
              color: "from-red-500 to-rose-600"
            },
            {
              step: "2",
              icon: <FaChartLine className="text-5xl" />,
              title: "AI Analysis",
              description: "Our ML models analyze your data using Random Forest, K-NN, or SVM algorithms",
              color: "from-rose-500 to-pink-600"
            },
            {
              step: "3",
              icon: <FaHeartbeat className="text-5xl" />,
              title: "Get Results",
              description: "Receive instant risk assessment, confidence score, and personalized recommendations",
              color: "from-pink-500 to-red-600"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="relative bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              {/* Step Number */}
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-red-600 to-rose-600 text-white rounded-full flex items-center justify-center text-2xl font-black shadow-lg">
                {item.step}
              </div>

              {/* Icon */}
              <div className={`inline-block p-4 bg-gradient-to-br ${item.color} text-white rounded-xl mb-4 mt-6`}>
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-16 relative overflow-hidden">
        <motion.div
          className="relative bg-gradient-to-br from-red-600 via-rose-600 to-pink-600 text-white rounded-3xl p-12 text-center shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated Background */}
          <motion.div
            className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.5, 1],
              x: [0, 30, 0],
              y: [0, 20, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
          />

          {/* Floating Hearts */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl text-white/20"
              style={{
                left: `${15 + i * 15}%`,
                top: `${30 + (i % 2) * 40}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              ❤️
            </motion.div>
          ))}
          
          <div className="relative z-10">
            <motion.h2
              className="text-4xl md:text-5xl font-black mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Ready to Check Your Heart Health?
            </motion.h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Join thousands of users who monitor their heart health with our AI-powered platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/health-check"
                className="inline-block bg-white text-red-600 px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105"
              >
                Start Assessment Now
              </Link>
              <Link
                to="/signup"
                className="inline-block border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300"
              >
                Create Account
              </Link>
            </div>
            
            <div className="mt-8 flex justify-center gap-12 text-sm">
              {[
                { value: "< 1 min", label: "Assessment Time" },
                { value: "3 Models", label: "AI Options" },
                { value: "100%", label: "Free Service" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-3xl font-black">{stat.value}</div>
                  <div className="text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Info Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black text-gray-800 mb-6">
                Advanced Machine Learning for Your Heart
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our platform uses three state-of-the-art machine learning models trained on 
                thousands of medical records to provide accurate heart disease risk assessment.
              </p>
              <div className="space-y-4">
                {[
                  { icon: "🌲", text: "Random Forest: Ensemble learning for robust predictions" },
                  { icon: "🎯", text: "K-Nearest Neighbors: Pattern recognition based on similar cases" },
                  { icon: "⚡", text: "Support Vector Machine: High-accuracy classification" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="text-3xl">{item.icon}</span>
                    <p className="text-gray-700">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl p-8 shadow-2xl">
                <div className="text-center text-white">
                  <FaHistory className="text-6xl mx-auto mb-6" />
                  <h3 className="text-3xl font-black mb-4">Track Your Progress</h3>
                  <p className="text-lg mb-6 opacity-90">
                    View your prediction history, monitor trends, and see how your 
                    heart health improves over time
                  </p>
                  <Link
                    to="/history"
                    className="inline-block bg-white text-red-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition"
                  >
                    View History
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
