import React from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaLock, FaUserShield, FaDatabase, FaEye, FaHeartbeat } from "react-icons/fa";

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: FaShieldAlt,
      title: "1. Information We Collect",
      content: [
        "Personal Information: Name, email address, and account credentials when you register.",
        "Health Data: Medical parameters you provide for heart disease predictions (age, blood pressure, cholesterol, etc.).",
        "Usage Data: Information about how you interact with our platform, including prediction history and preferences.",
        "Technical Data: IP address, browser type, device information, and usage patterns."
      ]
    },
    {
      icon: FaLock,
      title: "2. How We Use Your Information",
      content: [
        "To provide AI-powered heart disease predictions and health assessments.",
        "To maintain your prediction history and health profile for tracking purposes.",
        "To improve our machine learning models and platform functionality.",
        "To send important updates, health recommendations, and support communications.",
        "To ensure platform security and prevent fraudulent activities."
      ]
    },
    {
      icon: FaUserShield,
      title: "3. Data Security",
      content: [
        "We use industry-standard encryption (SSL/TLS) to protect data in transit.",
        "All passwords are hashed using secure algorithms (Bcrypt) and never stored in plain text.",
        "We implement JWT (JSON Web Tokens) for secure authentication.",
        "Access to your data is restricted to authorized personnel only.",
        "Regular security audits and updates are performed to maintain data protection."
      ]
    },
    {
      icon: FaDatabase,
      title: "4. Data Storage and Retention",
      content: [
        "Your data is stored in secure databases with restricted access.",
        "We retain your health assessment data to provide historical tracking and trend analysis.",
        "You can request deletion of your account and associated data at any time.",
        "Data is retained only as long as necessary to provide our services."
      ]
    },
    {
      icon: FaEye,
      title: "5. Data Sharing and Disclosure",
      content: [
        "We do NOT sell, trade, or rent your personal information to third parties.",
        "Your health data is never shared with advertisers or marketing companies.",
        "We may share anonymized, aggregated data for research purposes (no personal identifiers).",
        "Legal compliance: We may disclose information if required by law or to protect our rights."
      ]
    },
    {
      icon: FaHeartbeat,
      title: "6. Your Rights",
      content: [
        "Access: You can view all your stored data through your account dashboard.",
        "Correction: You can update your profile and health information at any time.",
        "Deletion: You can request account deletion, which will remove all your personal data.",
        "Export: You can download your prediction history and health data.",
        "Opt-out: You can unsubscribe from non-essential communications."
      ]
    },
    {
      icon: FaShieldAlt,
      title: "7. Medical Disclaimer",
      content: [
        "HeartPredict is an educational tool and NOT a replacement for professional medical advice.",
        "Our AI predictions are for informational purposes only and should not be used for diagnosis or treatment decisions.",
        "Always consult qualified healthcare providers for medical decisions.",
        "We are not responsible for any medical decisions made based on our predictions."
      ]
    },
    {
      icon: FaLock,
      title: "8. Cookies and Tracking",
      content: [
        "We use essential cookies for authentication and session management.",
        "Analytics cookies help us improve platform performance (anonymized data only).",
        "You can control cookie preferences through your browser settings.",
        "Disabling cookies may affect some platform functionality."
      ]
    },
    {
      icon: FaUserShield,
      title: "9. Children's Privacy",
      content: [
        "HeartPredict is not intended for users under 18 years of age.",
        "We do not knowingly collect personal information from children.",
        "If you believe a child has provided us with data, please contact us immediately."
      ]
    },
    {
      icon: FaDatabase,
      title: "10. Changes to Privacy Policy",
      content: [
        "We may update this Privacy Policy periodically to reflect changes in our practices.",
        "Significant changes will be notified via email or platform notifications.",
        "Continued use of the platform after changes constitutes acceptance of the updated policy.",
        "Last updated: " + new Date().toLocaleDateString()
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-block bg-gradient-to-r from-healthBlue to-healthBlueDark p-6 rounded-3xl mb-6 shadow-xl">
            <FaShieldAlt className="text-6xl text-white" />
          </div>
          <h1 className="text-5xl font-black text-gray-800 mb-4">
            Privacy <span className="bg-gradient-to-r from-heartRed to-healthBlue bg-clip-text text-transparent">Policy</span>
          </h1>
          <p className="text-xl text-gray-600">
            Your privacy and data security are our top priorities
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          className="bg-blue-50 border-l-4 border-healthBlue p-6 rounded-xl mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-gray-700 leading-relaxed">
            At <strong className="text-heartRed">HeartPredict</strong>, we are committed to protecting your privacy and ensuring the security of your personal and health information. 
            This Privacy Policy explains how we collect, use, store, and protect your data when you use our AI-powered heart disease prediction platform.
          </p>
        </motion.div>

        {/* Policy Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-heartRed to-heartRedDark p-4 rounded-xl">
                  <section.icon className="text-2xl text-white" />
                </div>
                <h2 className="text-2xl font-black text-gray-800 flex-1">
                  {section.title}
                </h2>
              </div>
              <ul className="space-y-3 ml-20">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3 text-gray-700">
                    <span className="text-heartRed mt-1">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          className="mt-12 bg-gradient-to-r from-heartRed to-heartRedDark text-white rounded-2xl p-8 text-center shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-2xl font-black mb-4">Questions About Privacy?</h3>
          <p className="text-white/90 mb-6">
            If you have any questions or concerns about our Privacy Policy or data practices, please contact us.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-heartRed px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

