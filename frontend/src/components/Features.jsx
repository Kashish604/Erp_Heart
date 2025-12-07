import React from "react";
import { motion } from "framer-motion";
import { FaBrain, FaChartLine, FaLock, FaHistory, FaUserMd, FaClock } from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaBrain className="text-5xl" />,
      title: "AI-Powered Analysis",
      description: "Three advanced ML models (Random Forest, K-NN, SVM) for accurate heart disease prediction",
      color: "from-red-500 to-rose-600",
    },
    {
      icon: <FaChartLine className="text-5xl" />,
      title: "Instant Results",
      description: "Get your heart health assessment in seconds with confidence scores and risk levels",
      color: "from-rose-500 to-pink-600",
    },
    {
      icon: <FaLock className="text-5xl" />,
      title: "Secure & Private",
      description: "Your health data is encrypted and protected with industry-standard security",
      color: "from-pink-500 to-red-600",
    },
    {
      icon: <FaHistory className="text-5xl" />,
      title: "Track Progress",
      description: "Monitor your heart health over time with detailed history and trend analysis",
      color: "from-red-600 to-rose-500",
    },
    {
      icon: <FaUserMd className="text-5xl" />,
      title: "Expert Recommendations",
      description: "Receive personalized health advice based on your assessment results",
      color: "from-rose-600 to-pink-500",
    },
    {
      icon: <FaClock className="text-5xl" />,
      title: "24/7 Available",
      description: "Access heart health predictions anytime, anywhere from any device",
      color: "from-pink-600 to-red-500",
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-100 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
              HeartPredict
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Advanced technology meets healthcare to provide you with accurate, 
            reliable heart disease risk assessment
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-red-200 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {/* Animated Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
              
              <motion.div
                className={`inline-block p-4 bg-gradient-to-br ${feature.color} text-white rounded-xl mb-6 relative z-10`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {feature.icon}
              </motion.div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4 relative z-10">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed relative z-10">
                {feature.description}
              </p>

              {/* Decorative Element */}
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-red-100 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-600 mb-6">
            Ready to check your heart health?
          </p>
          <motion.a
            href="/health-check"
            className="inline-block bg-gradient-to-r from-red-600 to-rose-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Assessment Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
