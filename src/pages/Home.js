import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const features = [
    { icon: "📹", name: "Video Consultation", color: "#10B981", desc: "Connect with doctors in 60 seconds", path: "/video" },
    { icon: "🏥", name: "Smart Hospital Finder", color: "#06B6D4", desc: "Nearest hospitals with live beds", path: "/hospitalfinder" },
    { icon: "📋", name: "Digital Health Records", color: "#F59E0B", desc: "Secure cloud storage forever", path: "/records" },
    { icon: "🧠", name: "Mental Health Support", color: "#6366F1", desc: "24/7 AI therapist companion", path: "/mental" },
    { icon: "🚑", name: "Emergency Ambulance Service", color: "#EF4444", desc: "Instant emergency response", path: "/ambulance" },
    // { icon: "🤖", name: "AI Health Chatbot", color: "#10B981", desc: "Smart AI assistant", path: "/chatbot" },
    { icon: "🩺", name: "AI Symptom Checker", color: "#3B82F6", desc: "Instant diagnosis", path: "/symptom" },
    // { icon: "🎤", name: "Voice Assistant", color: "#8B5CF6", desc: "Natural health queries", path: "/voice" },
    { icon: "💊", name: "Medicine Scanner", color: "#EC4899", desc: "Scan medicines instantly", path: "/scanner" },
    { icon: "📊", name: "Health Risk Prediction", color: "#EF4444", desc: "AI-powered insights", path: "/dashboard" },
  ];

  return (
    <div style={{ overflow: "hidden" }}>
      
      {/* HERO */}
      <div style={styles.hero}>
        <motion.div
          style={styles.glassCard}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 style={styles.title}>
            Welcome to <span style={styles.brand}>Health.io</span>
          </h1>

          <p style={styles.subtitle}>
            Telemedicine • Digital Health • Smart Diagnosis • AI Health Support
          </p>

          <motion.button
            style={styles.freeButton}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/consultation")}
          >
            Start Free Consultation
          </motion.button>
        </motion.div>
      </div>

      {/* FEATURES */}
      <div style={styles.featureSection}>
        <h2 style={styles.sectionTitle}>Our Smart Features</h2>

        <div style={styles.grid}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              style={styles.card}
              onClick={() => navigate(feature.path)}
              whileHover={{ scale: 1.05 }}
            >
              <div
                style={{
                  ...styles.iconContainer,
                  background: feature.color,
                }}
              >
                {feature.icon}
              </div>

              <h3>{feature.name}</h3>
              <p style={{ color: "#6B7280" }}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Buttons */}
      <motion.div
        style={styles.floatingVoice}
        onClick={() => navigate("/voice")}
        whileHover={{ scale: 1.1 }}
      >
        🎤
      </motion.div>

      <motion.div
        style={styles.floatingChatbot}
        onClick={() => navigate("/chatbot")}
        whileHover={{ scale: 1.1 }}
      >
        🤖
      </motion.div>
    </div>
  );
}

const styles = {
  hero: {
    minHeight: "95vh",
    background: "linear-gradient(135deg, #0F172A, #1E293B)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "140px 20px",
    textAlign: "center",
  },
  glassCard: {
    background: "rgba(255,255,255,0.08)",
    padding: "80px 60px",
    borderRadius: "40px",
  },
  title: {
    fontSize: "56px",
    fontWeight: "900",
    color: "white",
  },
  brand: {
    color: "#FACC15",
  },
  subtitle: {
    color: "white",
    margin: "20px 0",
  },
  freeButton: {
    background: "#FACC15",
    padding: "18px 45px",
    borderRadius: "50px",
    border: "none",
    cursor: "pointer",
    fontWeight: "700",
  },
  featureSection: {
    padding: "120px 20px",
    background: "#F9FAFB",
  },
  sectionTitle: {
    fontSize: "40px",
    textAlign: "center",
    marginBottom: "60px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "auto",
  },
  card: {
    padding: "40px",
    borderRadius: "25px",
    background: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    textAlign: "center",
    cursor: "pointer",
  },
  iconContainer: {
    width: "90px",
    height: "90px",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
    color: "white",
    fontSize: "40px",
  },
  floatingChatbot: {
    position: "fixed",
    bottom: "35px",
    right: "35px",
    width: "85px",
    height: "85px",
    borderRadius: "50%",
    background: "#10B981",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "36px",
    cursor: "pointer",
    zIndex: 9999,
  },
  floatingVoice: {
    position: "fixed",
    bottom: "140px",
    right: "35px",
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "#8B5CF6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "34px",
    cursor: "pointer",
    zIndex: 9999,
  },
};

export default Home;
