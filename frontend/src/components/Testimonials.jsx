import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      avatar: "👩‍⚕️",
      rating: 5,
      text: "HeartPredict's AI analysis helped me understand my heart health better. The recommendations were spot-on and easy to follow. I've already made positive changes!",
      highlight: "Life-changing platform",
    },
    {
      name: "Dr. Michael Chen",
      role: "Cardiologist",
      avatar: "👨‍⚕️",
      rating: 5,
      text: "As a medical professional, I'm impressed by the accuracy of the ML models. This is an excellent screening tool that I recommend to my patients.",
      highlight: "Highly accurate",
    },
    {
      name: "Emily Rodriguez",
      role: "Health Enthusiast",
      avatar: "👩",
      rating: 5,
      text: "The interface is beautiful and so easy to use. I love tracking my heart health over time and seeing my progress. It keeps me motivated!",
      highlight: "Easy to use",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 relative overflow-hidden">
      {/* Background Decorations */}
      <motion.div
        className="absolute top-10 left-10 w-72 h-72 bg-red-200 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
              Users Say
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of people who trust HeartPredict for their heart health monitoring
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-red-200 opacity-50">
                <FaQuoteLeft className="text-4xl" />
              </div>

              {/* Avatar */}
              <div className="text-6xl mb-4">{testimonial.avatar}</div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>

              {/* Highlight Badge */}
              <div className="inline-block px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
                {testimonial.highlight}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-600 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* User Info */}
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-800">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-16 flex flex-wrap justify-center items-center gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="text-4xl font-black text-red-600">5000+</div>
            <div className="text-gray-600">Assessments Done</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-rose-600">95%</div>
            <div className="text-gray-600">Accuracy Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-pink-600">4.9/5</div>
            <div className="text-gray-600">User Rating</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
