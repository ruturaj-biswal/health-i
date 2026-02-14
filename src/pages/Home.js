import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "../components/Navbar";

function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const features = [
    { icon: "🩺", name: "AI Symptom Checker", color: "#3B82F6", desc: "Instant diagnosis with 95% accuracy" },
    { icon: "🎤", name: "Voice Assistant", color: "#8B5CF6", desc: "Natural language health queries" },
    { icon: "💊", name: "Medicine Scanner", color: "#EC4899", desc: "Scan & verify medications instantly" },
    { icon: "📊", name: "Health Risk Prediction", color: "#EF4444", desc: "AI-powered preventive insights" },
    { icon: "📹", name: "Video Consultation", color: "#10B981", desc: "Connect with doctors in 60 seconds" },
    { icon: "🏥", name: "Smart Hospital Finder", color: "#06B6D4", desc: "Nearest hospitals with live beds" },
    { icon: "📋", name: "Digital Health Records", color: "#F59E0B", desc: "Secure cloud storage forever" },
    { icon: "🧠", name: "Mental Health Support", color: "#6366F1", desc: "24/7 AI therapist companion" },
    {
  icon: "🚑",
  name: "Emergency Ambulance Service",
  color: "#EF4444",
  desc: "Instant emergency response with live location tracking"
},

{
  icon: "🤖",
  name: "AI Health Chatbot",
  color: "#10B981",
  desc: "Smart AI assistant for instant health guidance"
},


  ];

  const reviews = [
    {
      name: "Ramesh Kumar",
      role: "Tech Professional",
      text: "Health.io helped me consult a doctor within minutes. Very easy to use!",
      rating: 5,
      avatar: "👨‍💼",
    },
    {
      name: "Anita Sharma",
      role: "Working Mother",
      text: "The AI symptom checker is amazing and saved my time.",
      rating: 5,
      avatar: "👩‍⚕️",
    },
    {
      name: "Rahul Verma",
      role: "Entrepreneur",
      text: "Digital health records feature is very helpful for my parents.",
      rating: 5,
      avatar: "👨‍💻",
    },
  ];

  return (
    <div style={{ overflow: "hidden" }}>
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <div id="home" style={styles.hero}>
        {/* Animated Background Gradients */}
        <motion.div
          style={{
            ...styles.bgGradient1,
            x: useTransform(scrollY, [0, 500], [0, -100]),
            y: useTransform(scrollY, [0, 500], [0, -50]),
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          style={{
            ...styles.bgGradient2,
            x: useTransform(scrollY, [0, 500], [0, 100]),
            y: useTransform(scrollY, [0, 500], [0, 50]),
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          style={styles.bgGradient3}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              ...styles.particle,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Main Hero Content */}
        <motion.div
          style={{
            ...styles.glassCard,
            transform: `perspective(1000px) rotateX(${mousePosition.y * 5 - 2.5}deg) rotateY(${mousePosition.x * 5 - 2.5}deg)`,
          }}
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
        >
          {/* Shimmer Effect */}
          <motion.div
            style={styles.shimmer}
            animate={{
              x: ["-100%", "200%"],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
          />

          <motion.h1
            style={styles.title}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Welcome to{" "}
            <motion.span
              style={styles.brand}
              animate={{
                textShadow: [
                  "0 0 20px rgba(250, 204, 21, 0.5)",
                  "0 0 40px rgba(250, 204, 21, 0.8)",
                  "0 0 20px rgba(250, 204, 21, 0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Health
              <motion.span
                animate={{
                  scale: [1, 1.3, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ display: "inline-block" }}
              >
                .
              </motion.span>
              io
            </motion.span>
          </motion.h1>

          <motion.p
            style={styles.subtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <motion.span
              animate={{
                opacity: [0.7, 1, 0.7],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Telemedicine • Digital Health • Smart Diagnosis • AI Health Support
            </motion.span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            style={styles.ctaContainer}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <motion.button
              style={styles.primaryCTA}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 60px rgba(250, 204, 21, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={styles.ctaText}
              >
                Start Free Consultation
              </motion.span>
              <motion.span
                animate={{
                  x: [0, 5, 0],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.button>

            <motion.button
              style={styles.secondaryCTA}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.25)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Watch Demo</span>
              <span>▶</span>
            </motion.button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            style={styles.trustBadges}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {["🔒 HIPAA Compliant", "⚡ Instant Access", "🌍 24/7 Available"].map((badge, i) => (
              <motion.span
                key={i}
                style={styles.badge}
                whileHover={{ scale: 1.1, y: -5 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.1 }}
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ================= FEATURES SECTION ================= */}
      <div id="features" style={styles.featureSection}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={styles.sectionTitle}>
            Our Smart <span style={styles.highlight}>Features</span>
          </h2>
          <p style={styles.sectionSubtitle}>
            Experience next-generation healthcare powered by artificial intelligence
          </p>
        </motion.div>

        <div style={styles.grid}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              style={{
                ...styles.card,
                background: `linear-gradient(135deg, ${feature.color}08, ${feature.color}03)`,
              }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{
                scale: 1.05,
                y: -10,
                boxShadow: `0 25px 50px ${feature.color}25`,
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Gradient Border */}
              <div
                style={{
                  ...styles.cardBorder,
                  background: `linear-gradient(135deg, ${feature.color}, ${feature.color}80)`,
                }}
              />

              {/* Icon Container */}
              <motion.div
                style={{
                  ...styles.iconContainer,
                  background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                  border: `2px solid ${feature.color}30`,
                }}
                whileHover={{
                  rotate: 360,
                  scale: 1.2,
                }}
                transition={{ duration: 0.6 }}
              >
                <span style={styles.icon}>{feature.icon}</span>
              </motion.div>

              {/* Feature Name */}
              <h3 style={styles.featureName}>{feature.name}</h3>

              {/* Feature Description */}
              <p style={styles.featureDesc}>{feature.desc}</p>

              {/* Animated Accent Line */}
              <motion.div
                style={{
                  ...styles.accentLine,
                  background: `linear-gradient(90deg, ${feature.color}, transparent)`,
                }}
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
              />

              {/* Hover Glow */}
              <motion.div
                style={{
                  ...styles.cardGlow,
                  background: `radial-gradient(circle at center, ${feature.color}40, transparent)`,
                }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= REVIEWS SECTION ================= */}
      <div style={styles.reviewSection}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 style={styles.sectionTitle}>
            What Our <span style={styles.highlight}>Patients Say</span>
          </h2>
          <p style={styles.sectionSubtitle}>
            Join thousands of satisfied users transforming their healthcare experience
          </p>
        </motion.div>

        <div style={styles.reviewGrid}>
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              style={styles.reviewCard}
              initial={{ opacity: 0, y: 50, rotateY: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                boxShadow: "0 30px 60px rgba(0, 0, 0, 0.15)",
              }}
            >
              {/* Quote Icon */}
              <div style={styles.quoteIcon}>"</div>

              {/* Stars */}
              <div style={styles.stars}>
                {[...Array(review.rating)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + i * 0.1 }}
                  >
                    ⭐
                  </motion.span>
                ))}
              </div>

              {/* Review Text */}
              <p style={styles.reviewText}>"{review.text}"</p>

              {/* Author Info */}
              <div style={styles.authorSection}>
                <div style={styles.avatar}>{review.avatar}</div>
                <div>
                  <h4 style={styles.reviewName}>{review.name}</h4>
                  <p style={styles.reviewRole}>{review.role}</p>
                </div>
              </div>

              {/* Verified Badge */}
              <motion.div
                style={styles.verifiedBadge}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                ✓ Verified User
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  /* ================= HERO SECTION ================= */
  hero: {
    position: "relative",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "120px 20px 80px",
    overflow: "hidden",
  },

  bgGradient1: {
    position: "absolute",
    width: "600px",
    height: "600px",
    background: "radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent)",
    borderRadius: "50%",
    filter: "blur(100px)",
    top: "-200px",
    right: "-100px",
  },

  bgGradient2: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(139, 92, 246, 0.3), transparent)",
    borderRadius: "50%",
    filter: "blur(100px)",
    bottom: "-150px",
    left: "-100px",
  },

  bgGradient3: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "radial-gradient(circle, rgba(250, 204, 21, 0.2), transparent)",
    borderRadius: "50%",
    filter: "blur(80px)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },

  particle: {
    position: "absolute",
    width: "4px",
    height: "4px",
    background: "rgba(250, 204, 21, 0.6)",
    borderRadius: "50%",
    boxShadow: "0 0 10px rgba(250, 204, 21, 0.8)",
  },

  glassCard: {
    position: "relative",
    backdropFilter: "blur(30px) saturate(180%)",
    background: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    borderRadius: "40px",
    padding: "70px 50px",
    textAlign: "center",
    maxWidth: "900px",
    boxShadow: "0 30px 80px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
    overflow: "hidden",
    zIndex: 1,
  },

  shimmer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "50%",
    height: "100%",
    background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent)",
    transform: "skewX(-20deg)",
    pointerEvents: "none",
  },

  title: {
    fontSize: "clamp(36px, 6vw, 64px)",
    fontWeight: "900",
    marginBottom: "25px",
    color: "white",
    lineHeight: "1.2",
    letterSpacing: "-0.02em",
  },

  brand: {
    background: "linear-gradient(135deg, #FACC15 0%, #FDE047 50%, #FEF08A 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    display: "inline-block",
  },

  subtitle: {
    fontSize: "clamp(16px, 2vw, 20px)",
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: "40px",
    fontWeight: "300",
    letterSpacing: "0.05em",
  },

  ctaContainer: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    marginBottom: "40px",
    flexWrap: "wrap",
  },

  primaryCTA: {
    background: "linear-gradient(135deg, #FACC15, #FDE047)",
    color: "#0F172A",
    padding: "18px 40px",
    fontSize: "18px",
    fontWeight: "800",
    border: "none",
    borderRadius: "50px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    boxShadow: "0 15px 40px rgba(250, 204, 21, 0.4)",
    transition: "all 0.3s ease",
  },

  ctaText: {
    background: "linear-gradient(90deg, #0F172A, #1E293B, #0F172A)",
    backgroundSize: "200% 100%",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },

  secondaryCTA: {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    color: "white",
    padding: "18px 40px",
    fontSize: "18px",
    fontWeight: "700",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "50px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    transition: "all 0.3s ease",
  },

  trustBadges: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  badge: {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    padding: "10px 20px",
    borderRadius: "50px",
    fontSize: "14px",
    fontWeight: "600",
    color: "white",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    cursor: "pointer",
  },

  /* ================= FEATURES SECTION ================= */
  featureSection: {
    padding: "120px 20px",
    background: "linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)",
    textAlign: "center",
  },

  sectionTitle: {
    fontSize: "clamp(32px, 5vw, 52px)",
    marginBottom: "20px",
    fontWeight: "900",
    color: "#1F2937",
    letterSpacing: "-0.02em",
  },

  highlight: {
    background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },

  sectionSubtitle: {
    fontSize: "18px",
    color: "#6B7280",
    marginBottom: "70px",
    maxWidth: "700px",
    margin: "0 auto 70px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "35px",
    maxWidth: "1300px",
    margin: "auto",
    padding: "0 20px",
  },

  card: {
    position: "relative",
    background: "white",
    padding: "45px 30px",
    borderRadius: "28px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
    cursor: "pointer",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    overflow: "hidden",
  },

  cardBorder: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    borderRadius: "28px 28px 0 0",
  },

  iconContainer: {
    width: "90px",
    height: "90px",
    margin: "0 auto 25px",
    borderRadius: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.6s ease",
  },

  icon: {
    fontSize: "44px",
  },

  featureName: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: "12px",
    letterSpacing: "-0.01em",
  },

  featureDesc: {
    fontSize: "15px",
    color: "#6B7280",
    lineHeight: "1.6",
    marginBottom: "20px",
  },

  accentLine: {
    height: "3px",
    borderRadius: "2px",
    marginTop: "20px",
  },

  cardGlow: {
    position: "absolute",
    inset: 0,
    borderRadius: "28px",
    filter: "blur(40px)",
    pointerEvents: "none",
    transition: "opacity 0.3s ease",
  },

  /* ================= REVIEWS SECTION ================= */
  reviewSection: {
    padding: "120px 20px",
    background: "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
    textAlign: "center",
  },

  reviewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "35px",
    maxWidth: "1200px",
    margin: "auto",
  },

  reviewCard: {
    position: "relative",
    background: "white",
    padding: "40px 35px",
    borderRadius: "28px",
    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.1)",
    textAlign: "left",
    transition: "all 0.4s ease",
  },

  quoteIcon: {
    fontSize: "80px",
    color: "#FACC15",
    opacity: 0.2,
    position: "absolute",
    top: "20px",
    right: "30px",
    fontFamily: "Georgia, serif",
    lineHeight: "1",
  },

  stars: {
    fontSize: "18px",
    marginBottom: "20px",
    display: "flex",
    gap: "5px",
  },

  reviewText: {
    fontSize: "16px",
    marginBottom: "25px",
    fontStyle: "italic",
    color: "#4B5563",
    lineHeight: "1.7",
    position: "relative",
    zIndex: 1,
  },

  authorSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "15px",
  },

  avatar: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
  },

  reviewName: {
    fontWeight: "800",
    color: "#1E3A8A",
    marginBottom: "3px",
    fontSize: "16px",
  },

  reviewRole: {
    fontSize: "14px",
    color: "#6B7280",
  },

  verifiedBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    background: "linear-gradient(135deg, #10B981, #059669)",
    color: "white",
    padding: "6px 15px",
    borderRadius: "50px",
    fontSize: "12px",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default Home;