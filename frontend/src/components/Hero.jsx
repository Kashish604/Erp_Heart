import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHeartbeat, FaStethoscope, FaChartLine } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      {/* Animated Background Decorations */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Floating Hearts Animation */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          ❤️
        </motion.div>
      ))}
      
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center relative z-10">
        {/* Text Content */}
        <motion.div
          className="md:w-1/2 text-center md:text-left mt-8 md:mt-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-4 px-4 py-2 bg-blue-100 text-healthBlue rounded-full text-sm font-semibold"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            ❤️ AI-Powered Heart Health
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-heartRed">
              Predict Heart Disease
            </span>
            <br />
            <span className="text-gray-800">with AI Technology</span>
          </h1>
          
          <p className="mb-8 text-gray-600 text-lg md:text-xl leading-relaxed max-w-lg">
            Advanced machine learning models analyze your health parameters to provide 
            accurate heart disease risk assessment with personalized recommendations.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <Link
              to="/health-check"
              className="group relative bg-heartRed hover:bg-heartRedDark text-white px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 font-bold text-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <FaStethoscope /> Check Your Heart Health
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </Link>
            
            <Link
              to="/history"
              className="border-2 border-healthBlue text-healthBlue hover:bg-healthBlue hover:text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-bold text-lg"
            >
              View History
            </Link>
          </div>
          
          {/* Stats */}
          <motion.div
            className="mt-12 grid grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div>
              <div className="text-3xl font-black text-heartRed">3</div>
              <div className="text-sm text-gray-600">ML Models</div>
            </div>
            <div>
              <div className="text-3xl font-black text-healthBlue">14</div>
              <div className="text-sm text-gray-600">Parameters</div>
            </div>
            <div>
              <div className="text-3xl font-black text-heartRed">95%+</div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Animated Heart Illustration */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            {/* Pulsing Heart Icon */}
            <motion.div
              className="relative bg-heartRed rounded-full p-16 shadow-2xl"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <FaHeartbeat className="text-9xl text-white" />
              
              {/* Pulse Rings */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 border-4 border-heartRed opacity-50 rounded-full"
                  animate={{
                    scale: [1, 1.5, 2],
                    opacity: [0.6, 0.3, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.7,
                  }}
                />
              ))}
            </motion.div>
            
            {/* Floating Medical Icons */}
            {[
              { icon: <FaStethoscope />, pos: { top: '10%', left: '-10%' } },
              { icon: <FaChartLine />, pos: { top: '80%', right: '-10%' } },
              { icon: '🩺', pos: { top: '50%', right: '-20%' } },
              { icon: '📊', pos: { top: '20%', right: '-15%' } },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="absolute text-4xl bg-white rounded-full p-4 shadow-lg"
                style={item.pos}
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              >
                {item.icon}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
