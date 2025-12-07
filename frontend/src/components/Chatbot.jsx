import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeartbeat, FaTimes, FaPaperPlane, FaUser, FaExpand, FaCompress, FaInfoCircle } from "react-icons/fa";
import axios from "../api/axiosConfig";
import { useAuth } from "../context/AuthContext.jsx";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! 👋 I'm your HeartPredict assistant powered by AI. How can I help you with heart health assessment today?",
      sender: "bot",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const welcomeTimeoutRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Show welcome message for 5 seconds when component mounts
    welcomeTimeoutRef.current = setTimeout(() => {
      setShowWelcome(false);
    }, 5000);
    
    return () => {
      if (welcomeTimeoutRef.current) {
        clearTimeout(welcomeTimeoutRef.current);
      }
    };
  }, []);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    // Add user message to chat
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Send message to chatbot API
      const response = await axios.post("/chatbot/message", {
        message: inputValue
      });

      const botMessage = {
        id: Date.now() + 1,
        text: response.data.response,
        sender: "bot",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chatbot error:", error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble responding right now. Please try again.",
        sender: "bot",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsMinimized(false);
      // Hide welcome message when chat is opened
      setShowWelcome(false);
      if (welcomeTimeoutRef.current) {
        clearTimeout(welcomeTimeoutRef.current);
      }
    }
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const closeWelcome = () => {
    setShowWelcome(false);
    if (welcomeTimeoutRef.current) {
      clearTimeout(welcomeTimeoutRef.current);
    }
  };

  return (
    <>
      {/* Floating Chat Button - Positioned on the right down side */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 bg-heartRed hover:bg-heartRedDark text-white p-3 rounded-full shadow-2xl z-50 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <FaHeartbeat className="text-xl" />
      </motion.button>

      {/* Welcome Popup Message */}
      <AnimatePresence>
        {showWelcome && !isOpen && (
          <motion.div
            className="fixed bottom-20 right-6 w-56 bg-white rounded-xl shadow-2xl z-40 p-3 border border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <FaInfoCircle className="text-healthBlue" />
                <span className="font-semibold text-gray-800">HeartPredict AI Assistant</span>
              </div>
              <button 
                onClick={closeWelcome}
                className="text-gray-400 hover:text-gray-600"
              >
                <FaTimes />
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Ask me anything about heart health, assessments, or the platform! I'm here to help. 💬
            </p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-1">
              <motion.div 
                className="bg-healthBlue h-1 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 5 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window - Positioned on the right down side */}
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            className="fixed bottom-20 right-6 w-full max-w-sm h-[400px] bg-white rounded-xl shadow-2xl z-50 flex flex-col border border-gray-200 overflow-hidden glassmorphism-effect"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Chat Header */}
            <div className="bg-heartRed text-white p-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FaHeartbeat className="text-lg" />
                <div>
                  <h3 className="font-bold text-sm">HeartPredict AI</h3>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={toggleMinimize}
                  className="text-red-100 hover:text-white transition-colors"
                >
                  <FaCompress className="text-lg" />
                </button>
                <button
                  onClick={toggleChat}
                  className="text-red-100 hover:text-white transition-colors"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-3 bg-gray-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`flex mb-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className={`max-w-[85%] rounded-xl p-3 ${
                      message.sender === "user"
                        ? "bg-heartRed text-white rounded-br-none"
                        : "bg-white border border-gray-200 rounded-bl-none shadow-sm"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {message.sender === "bot" && (
                        <div className="bg-heartRed text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                          <FaHeartbeat className="text-xs" />
                        </div>
                      )}
                      {message.sender === "user" && (
                        <div className="bg-white/20 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                          <FaUser className="text-xs" />
                        </div>
                      )}
                      <div>
                        <p className="whitespace-pre-wrap text-sm">{message.text}</p>
                        <p className={`text-xs mt-1 ${message.sender === "user" ? "text-red-100" : "text-gray-500"}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  className="flex justify-start mb-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="bg-white border border-gray-200 rounded-xl rounded-bl-none shadow-sm p-3">
                    <div className="flex items-center gap-2">
                      <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white w-5 h-5 rounded-full flex items-center justify-center">
                        <FaHeartbeat className="text-xs" />
                      </div>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="border-t border-gray-200 p-3 bg-white">
              <div className="flex gap-2">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about heart health..."
                  className="flex-1 border border-gray-300 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-healthBlue focus:border-transparent resize-none"
                  rows="1"
                  disabled={isLoading}
                />
                <button
                  onClick={sendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  className="bg-heartRed hover:bg-heartRedDark text-white p-2 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <FaPaperPlane className="text-sm" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1 text-center">
                AI-powered heart health assistant
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized Chat Window */}
      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.div
            className="fixed bottom-20 right-6 w-56 bg-white rounded-xl shadow-2xl z-50 flex flex-col border border-gray-200 overflow-hidden"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white p-2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FaHeartbeat className="text-sm" />
                <span className="font-bold text-xs">AI Assistant</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={toggleMinimize}
                  className="text-red-100 hover:text-white transition-colors"
                >
                  <FaExpand className="text-sm" />
                </button>
                <button
                  onClick={toggleChat}
                  className="text-red-100 hover:text-white transition-colors"
                >
                  <FaTimes className="text-sm" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;