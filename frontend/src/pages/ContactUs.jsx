import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaPaperPlane,
  FaHeartbeat,
  FaClock,
  FaGlobe
} from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: "Email",
      value: "support@heartpredict.com",
      link: "mailto:support@heartpredict.com",
      color: "text-heartRed"
    },
    {
      icon: FaPhone,
      title: "Phone",
      value: "+91 7393019961",
      link: "tel:+917393019961",
      color: "text-healthBlue"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      value: "Worldwide Service",
      link: "#",
      color: "text-heartRed"
    },
    {
      icon: FaClock,
      title: "Support Hours",
      value: "24/7 Available",
      link: "#",
      color: "text-healthBlue"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-block bg-gradient-to-r from-heartRed to-heartRedDark p-6 rounded-3xl mb-6 shadow-xl">
            <FaEnvelope className="text-6xl text-white" />
          </div>
          <h1 className="text-5xl font-black text-gray-800 mb-4">
            Get in <span className="bg-gradient-to-r from-heartRed to-healthBlue bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-xl text-gray-600">
            Have questions or need support? We're here to help!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-heartRed to-heartRedDark text-white rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
                <FaHeartbeat className="text-4xl" />
                Contact Information
              </h2>
              <p className="text-white/90 mb-8">
                Reach out to us through any of these channels. We're available 24/7 to assist you with your heart health journey.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  className="block bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-heartRed hover:shadow-lg transition-all group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`bg-gray-50 group-hover:bg-heartRed/10 p-4 rounded-xl transition ${info.color}`}>
                      <info.icon className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">{info.title}</h3>
                      <p className="text-gray-600">{info.value}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Emergency Notice */}
            <motion.div
              className="bg-red-50 border-l-4 border-heartRed p-6 rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <h3 className="font-bold text-gray-800 mb-2">⚠️ Medical Emergency?</h3>
              <p className="text-gray-700 text-sm">
                For life-threatening emergencies, call <strong className="text-heartRed">108</strong> or <strong className="text-heartRed">102</strong> immediately. 
                Visit our <a href="/sos" className="text-healthBlue hover:underline font-semibold">Emergency Doctor Contact</a> page for urgent consultations.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-xl"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-black text-gray-800 mb-6">Send us a Message</h2>
            
            {submitted ? (
              <motion.div
                className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <FaPaperPlane className="text-4xl text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                <p className="text-green-700">We'll get back to you as soon as possible.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-heartRed focus:border-heartRed transition-all"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-heartRed focus:border-heartRed transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-heartRed focus:border-heartRed transition-all"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-heartRed focus:border-heartRed transition-all resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-heartRed to-heartRedDark text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaPaperPlane />
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

