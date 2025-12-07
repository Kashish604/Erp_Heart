import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FaStethoscope, 
  FaPhone, 
  FaEnvelope, 
  FaComment, 
  FaHospital,
  FaMapMarkerAlt,
  FaExclamationTriangle,
  FaHeartbeat
} from "react-icons/fa";

const SOS = () => {
  // Dummy doctor data
  const doctors = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      hospital: "Apollo Heart Institute",
      location: "New Delhi",
      phone: "+91 98765 43210",
      email: "dr.rajesh.kumar@apollo.com",
      experience: "15+ years",
      availability: "Available 24/7",
      rating: 4.9
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: "Cardiovascular Surgeon",
      hospital: "Fortis Healthcare",
      location: "Mumbai",
      phone: "+91 98765 43211",
      email: "dr.priya.sharma@fortis.com",
      experience: "12+ years",
      availability: "Available 24/7",
      rating: 4.8
    },
    {
      id: 3,
      name: "Dr. Amit Patel",
      specialization: "Interventional Cardiologist",
      hospital: "Max Super Specialty Hospital",
      location: "Bangalore",
      phone: "+91 98765 43212",
      email: "dr.amit.patel@max.com",
      experience: "18+ years",
      availability: "Available 24/7",
      rating: 4.9
    },
    {
      id: 4,
      name: "Dr. Anjali Mehta",
      specialization: "Heart Failure Specialist",
      hospital: "AIIMS",
      location: "New Delhi",
      phone: "+91 98765 43213",
      email: "dr.anjali.mehta@aiims.edu",
      experience: "20+ years",
      availability: "Available 24/7",
      rating: 5.0
    },
    {
      id: 5,
      name: "Dr. Vikram Singh",
      specialization: "Cardiac Electrophysiologist",
      hospital: "Medanta The Medicity",
      location: "Gurgaon",
      phone: "+91 98765 43214",
      email: "dr.vikram.singh@medanta.com",
      experience: "14+ years",
      availability: "Available 24/7",
      rating: 4.7
    },
    {
      id: 6,
      name: "Dr. Sneha Reddy",
      specialization: "Pediatric Cardiologist",
      hospital: "Narayana Health",
      location: "Hyderabad",
      phone: "+91 98765 43215",
      email: "dr.sneha.reddy@narayana.com",
      experience: "10+ years",
      availability: "Available 24/7",
      rating: 4.8
    }
  ];

  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const handleEmail = (email) => {
    window.location.href = `mailto:${email}?subject=Emergency Heart Health Consultation&body=Hello Doctor, I need urgent consultation regarding my heart health.`;
  };

  const handleMessage = (phone) => {
    // Open WhatsApp or SMS
    const message = encodeURIComponent("Hello Doctor, I need urgent consultation regarding my heart health.");
    window.open(`https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Emergency Banner */}
        <motion.div
          className="bg-gradient-to-r from-heartRed to-heartRedDark text-white rounded-3xl p-8 mb-8 shadow-2xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-6">
            <div className="bg-white/20 p-6 rounded-2xl">
              <FaExclamationTriangle className="text-5xl" />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-black mb-2">🚨 Emergency Doctor Contact</h1>
              <p className="text-white/90 text-lg">
                Need immediate medical consultation? Contact our network of certified cardiologists 24/7
              </p>
            </div>
            <div className="hidden md:block">
              <FaHeartbeat className="text-6xl text-white/30" />
            </div>
          </div>
        </motion.div>

        {/* Important Notice */}
        <motion.div
          className="bg-blue-50 border-l-4 border-healthBlue p-6 rounded-xl mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-start gap-4">
            <FaExclamationTriangle className="text-2xl text-healthBlue mt-1" />
            <div>
              <h3 className="font-bold text-gray-800 mb-2">⚠️ For Life-Threatening Emergencies</h3>
              <p className="text-gray-700">
                If you're experiencing severe chest pain, difficulty breathing, or signs of a heart attack, 
                call <strong className="text-heartRed">108</strong> or <strong className="text-heartRed">102</strong> immediately. 
                Do not wait for an online consultation.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Doctor Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-heartRed to-heartRedDark p-4 rounded-xl">
                  <FaStethoscope className="text-2xl text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-black text-gray-800 mb-1">{doctor.name}</h3>
                  <p className="text-healthBlue font-semibold text-sm mb-2">{doctor.specialization}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-bold">
                      ⭐ {doctor.rating}
                    </span>
                    <span>•</span>
                    <span>{doctor.experience}</span>
                  </div>
                </div>
              </div>

              {/* Hospital & Location */}
              <div className="mb-4 space-y-2">
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <FaHospital className="text-heartRed" />
                  <span className="font-semibold">{doctor.hospital}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <FaMapMarkerAlt className="text-healthBlue" />
                  <span>{doctor.location}</span>
                </div>
                <div className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full inline-block">
                  ✓ {doctor.availability}
                </div>
              </div>

              {/* Contact Information */}
              <div className="border-t border-gray-100 pt-4 space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaPhone className="text-heartRed" />
                  <span>{doctor.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaEnvelope className="text-healthBlue" />
                  <span className="truncate">{doctor.email}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <motion.button
                  onClick={() => handleCall(doctor.phone)}
                  className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-1"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaPhone className="text-xs" />
                  <span className="hidden sm:inline">Call</span>
                </motion.button>
                
                <motion.button
                  onClick={() => handleMessage(doctor.phone)}
                  className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-1"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaComment className="text-xs" />
                  <span className="hidden sm:inline">Msg</span>
                </motion.button>
                
                <motion.button
                  onClick={() => handleEmail(doctor.email)}
                  className="bg-healthBlue hover:bg-healthBlueDark text-white p-3 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-1"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaEnvelope className="text-xs" />
                  <span className="hidden sm:inline">Email</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          className="mt-12 bg-gray-50 rounded-2xl p-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-gray-600 mb-2">
            <strong className="text-heartRed">Note:</strong> These are emergency contact numbers for consultation purposes.
          </p>
          <p className="text-sm text-gray-500">
            For immediate life-threatening situations, please call emergency services (108/102) or visit the nearest hospital.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SOS;
