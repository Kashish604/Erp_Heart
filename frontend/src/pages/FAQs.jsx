import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaQuestionCircle, FaChevronDown, FaChevronUp, FaHeartbeat } from "react-icons/fa";

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is HeartPredict?",
      answer: "HeartPredict is an AI-powered platform that uses machine learning models to assess your risk of heart disease based on medical parameters. It provides instant predictions with confidence scores and personalized health recommendations."
    },
    {
      question: "How accurate are the predictions?",
      answer: "Our AI models (Random Forest, K-NN, and SVM) are trained on medical datasets and achieve high accuracy. However, these predictions are for informational purposes only and should not replace professional medical diagnosis. Always consult a qualified healthcare provider for medical decisions."
    },
    {
      question: "What medical parameters do I need to provide?",
      answer: "You need to provide 14 parameters including age, sex, chest pain type, resting blood pressure, cholesterol levels, fasting blood sugar, resting ECG results, maximum heart rate, exercise-induced angina, ST depression, slope, number of major vessels, thalassemia, and age category."
    },
    {
      question: "Is my medical data secure?",
      answer: "Yes, we take data security seriously. All your information is encrypted, stored securely, and never shared with third parties. We use JWT authentication and follow industry-standard security practices to protect your privacy."
    },
    {
      question: "Can I track my health over time?",
      answer: "Yes! The History page allows you to view all your past assessments, track trends, and monitor changes in your risk levels over time. The Dashboard provides statistics and visualizations of your health journey."
    },
    {
      question: "What do the risk levels mean?",
      answer: "Risk levels are categorized as Low, Moderate, or High based on the AI prediction and confidence score. Low risk suggests minimal likelihood, Moderate indicates some risk factors, and High risk suggests you should consult a cardiologist immediately."
    },
    {
      question: "Which ML model should I use?",
      answer: "You can choose from Random Forest (best for complex patterns), K-Nearest Neighbors (similarity-based), or Support Vector Machine (high accuracy). You can also compare all three models to see consistent results across different algorithms."
    },
    {
      question: "Is this a replacement for medical consultation?",
      answer: "No, HeartPredict is NOT a replacement for professional medical advice, diagnosis, or treatment. It's an educational tool to help you understand your heart health risk. Always consult qualified healthcare providers for medical decisions, especially if you receive a high-risk prediction."
    },
    {
      question: "What should I do if I get a high-risk prediction?",
      answer: "If you receive a high-risk prediction, consult a cardiologist immediately. Use our Emergency Doctor Contact page to find qualified cardiologists in your area. Do not ignore symptoms or delay seeking professional medical care."
    },
    {
      question: "How often should I do a health assessment?",
      answer: "We recommend regular assessments every 3-6 months, or as advised by your healthcare provider. However, if you experience any symptoms like chest pain, shortness of breath, or irregular heartbeat, seek immediate medical attention rather than relying on online assessments."
    },
    {
      question: "Can I share my results with my doctor?",
      answer: "Yes, you can view detailed results including all input parameters, prediction outcomes, and recommendations. You can share this information with your healthcare provider to aid in your medical consultation."
    },
    {
      question: "Is the service free?",
      answer: "Yes, HeartPredict is currently free to use. Simply create an account to start tracking your heart health assessments and access all features including predictions, history, and health recommendations."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-block bg-gradient-to-r from-heartRed to-heartRedDark p-6 rounded-3xl mb-6 shadow-xl">
            <FaQuestionCircle className="text-6xl text-white" />
          </div>
          <h1 className="text-5xl font-black text-gray-800 mb-4">
            Frequently Asked <span className="bg-gradient-to-r from-heartRed to-healthBlue bg-clip-text text-transparent">Questions</span>
          </h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about HeartPredict
          </p>
        </motion.div>

        {/* FAQs List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="bg-heartRed/10 p-3 rounded-xl mt-1">
                    <FaHeartbeat className="text-heartRed text-xl" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 flex-1">
                    {faq.question}
                  </h3>
                </div>
                <div className="text-heartRed">
                  {openIndex === index ? (
                    <FaChevronUp className="text-xl" />
                  ) : (
                    <FaChevronDown className="text-xl" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pl-20">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          className="mt-12 bg-gradient-to-r from-healthBlue to-healthBlueDark text-white rounded-2xl p-8 text-center shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-2xl font-black mb-4">Still have questions?</h3>
          <p className="text-white/90 mb-6">
            Can't find what you're looking for? Our support team is here to help!
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-healthBlue px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQs;

