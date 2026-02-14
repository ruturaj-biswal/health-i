import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "../components/Navbar";

function About() {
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
    { icon: "🩺", title: "AI Symptom Checker", color: "#3B82F6" },
    { icon: "📹", title: "Video Consultation", color: "#8B5CF6" },
    { icon: "🚑", title: "Emergency Ambulance Service", color: "#EF4444" },
    { icon: "📋", title: "Digital Health Records", color: "#F59E0B" },
    { icon: "🏥", title: "Smart Hospital Finder", color: "#06B6D4" },
    { icon: "🤖", title: "AI Health Chatbot", color: "#10B981" },
    { icon: "🧠", title: "Mental Health Support", color: "#6366F1" },
  ];

  const stats = [
    { value: "10M+", label: "Lives Impacted", icon: "❤️" },
    { value: "5000+", label: "Villages Covered", icon: "🏘️" },
    { value: "24/7", label: "Available", icon: "⏰" },
    { value: "95%", label: "Success Rate", icon: "📈" },
  ];

  return (
    <div style={styles.wrapper}>
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <div style={styles.hero}>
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
        {[...Array(15)].map((_, i) => (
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

        {/* Hero Content */}
        <motion.div
          style={styles.heroContent}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
        >
          <motion.h1
            style={styles.title}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            About{" "}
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
                  scale: [1, 1.4, 1],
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
              Bridging the Healthcare Gap Between Cities and Villages
            </motion.span>
          </motion.p>
        </motion.div>

        {/* Floating Stats */}
        <motion.div
          style={styles.statsContainer}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              style={styles.statCard}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{
                y: -10,
                boxShadow: "0 30px 60px rgba(0, 0, 0, 0.3)",
              }}
            >
              <div style={styles.statIcon}>{stat.icon}</div>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div style={styles.section}>
        <div style={styles.contentGrid}>
          {/* PROBLEM SECTION */}
          <motion.div
            style={{
              ...styles.card,
              transform: `perspective(1000px) rotateY(${mousePosition.x * 3 - 1.5}deg) rotateX(${-mousePosition.y * 3 + 1.5}deg)`,
            }}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 30px 70px rgba(239, 68, 68, 0.3)",
            }}
          >
            {/* Shimmer Effect */}
            <motion.div
              style={styles.cardShimmer}
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
            />

            {/* Icon Circle */}
            <motion.div
              style={{ ...styles.iconCircle, background: "linear-gradient(135deg, #EF4444, #DC2626)" }}
              animate={{
                boxShadow: [
                  "0 0 30px rgba(239, 68, 68, 0.5)",
                  "0 0 50px rgba(239, 68, 68, 0.8)",
                  "0 0 30px rgba(239, 68, 68, 0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              whileHover={{ rotate: 360, scale: 1.2 }}
            >
              🚨
            </motion.div>

            <h2 style={styles.heading}>The Problem</h2>
            <p style={styles.text}>
              Millions of rural villagers do not receive proper medical treatment.
              There are limited hospitals, shortage of doctors, lack of awareness,
              and delayed emergency services. Many patients travel long distances
              for basic consultation, which results in delayed diagnosis and serious
              health complications.
            </p>

            {/* Accent Line */}
            <motion.div
              style={{ ...styles.accentLine, background: "linear-gradient(90deg, #EF4444, transparent)" }}
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </motion.div>

          {/* SOLUTION SECTION */}
          <motion.div
            style={{
              ...styles.card,
              transform: `perspective(1000px) rotateY(${mousePosition.x * 3 - 1.5}deg) rotateX(${-mousePosition.y * 3 + 1.5}deg)`,
            }}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 30px 70px rgba(16, 185, 129, 0.3)",
            }}
          >
            {/* Shimmer Effect */}
            <motion.div
              style={styles.cardShimmer}
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
            />

            {/* Icon Circle */}
            <motion.div
              style={{ ...styles.iconCircle, background: "linear-gradient(135deg, #10B981, #059669)" }}
              animate={{
                boxShadow: [
                  "0 0 30px rgba(16, 185, 129, 0.5)",
                  "0 0 50px rgba(16, 185, 129, 0.8)",
                  "0 0 30px rgba(16, 185, 129, 0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              whileHover={{ rotate: 360, scale: 1.2 }}
            >
              💡
            </motion.div>

            <h2 style={styles.heading}>Our Solution</h2>
            <p style={styles.text}>
              Health.io provides an AI-powered digital healthcare platform that
              connects rural communities with modern medical services. Through
              video consultation, AI symptom checking, digital health records,
              and smart hospital suggestions, we bring healthcare directly to
              people's homes.
            </p>

            {/* Accent Line */}
            <motion.div
              style={{ ...styles.accentLine, background: "linear-gradient(90deg, #10B981, transparent)" }}
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.8 }}
            />
          </motion.div>

          {/* WHAT WE PROVIDE SECTION */}
          <motion.div
            style={{
              ...styles.largeCard,
              transform: `perspective(1000px) rotateY(${mousePosition.x * 3 - 1.5}deg) rotateX(${-mousePosition.y * 3 + 1.5}deg)`,
            }}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 30px 70px rgba(250, 204, 21, 0.3)",
            }}
          >
            {/* Shimmer Effect */}
            <motion.div
              style={styles.cardShimmer}
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
            />

            {/* Icon Circle */}
            <motion.div
              style={{ ...styles.iconCircle, background: "linear-gradient(135deg, #FACC15, #FDE047)" }}
              animate={{
                boxShadow: [
                  "0 0 30px rgba(250, 204, 21, 0.5)",
                  "0 0 50px rgba(250, 204, 21, 0.8)",
                  "0 0 30px rgba(250, 204, 21, 0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              whileHover={{ rotate: 360, scale: 1.2 }}
            >
              🩺
            </motion.div>

            <h2 style={{ ...styles.heading, color: "#FACC15" }}>What We Provide</h2>

            {/* Feature Grid */}
            <div style={styles.featureGrid}>
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  style={styles.featureItem}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{
                    scale: 1.05,
                    x: 10,
                    backgroundColor: `${feature.color}20`,
                  }}
                >
                  <motion.div
                    style={{
                      ...styles.featureIcon,
                      background: `linear-gradient(135deg, ${feature.color}30, ${feature.color}10)`,
                      border: `2px solid ${feature.color}40`,
                    }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <span style={styles.featureText}>{feature.title}</span>
                  <motion.div
                    style={{
                      ...styles.featureAccent,
                      backgroundColor: feature.color,
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Accent Line */}
            <motion.div
              style={{ ...styles.accentLine, background: "linear-gradient(90deg, #FACC15, transparent)" }}
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 0.8 }}
            />
          </motion.div>
        </div>
      </div>

      {/* ================= MISSION SECTION ================= */}
      <motion.div
        style={styles.missionSection}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Animated Background */}
        <motion.div
          style={styles.missionBg1}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          style={styles.missionBg2}
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />

        <motion.h2
          style={styles.missionTitle}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Mission
        </motion.h2>

        <motion.p
          style={styles.missionText}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          To make quality healthcare accessible to every individual, regardless of their location or economic status. We believe that everyone deserves access to modern medical services, and we're committed to bridging the healthcare gap through innovative technology.
        </motion.p>

        <motion.div
          style={styles.missionQuote}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div style={styles.quoteIcon}>"</div>
          <p style={styles.quoteText}>
            Healthcare is not a privilege, it's a fundamental human right
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)",
    color: "white",
    overflow: "hidden",
  },

  /* ================= HERO SECTION ================= */
  hero: {
    position: "relative",
    minHeight: "90vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "140px 20px 80px",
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

  heroContent: {
    textAlign: "center",
    zIndex: 1,
    maxWidth: "900px",
  },

  title: {
    fontSize: "clamp(36px, 6vw, 64px)",
    fontWeight: "900",
    marginBottom: "25px",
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
    fontSize: "clamp(16px, 2vw, 22px)",
    opacity: 0.9,
    fontWeight: "300",
    letterSpacing: "0.05em",
  },

  statsContainer: {
    display: "flex",
    gap: "30px",
    marginTop: "60px",
    flexWrap: "wrap",
    justifyContent: "center",
    zIndex: 1,
  },

  statCard: {
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    borderRadius: "24px",
    padding: "30px 40px",
    textAlign: "center",
    transition: "all 0.3s ease",
    minWidth: "150px",
  },

  statIcon: {
    fontSize: "32px",
    marginBottom: "10px",
  },

  statValue: {
    fontSize: "36px",
    fontWeight: "900",
    background: "linear-gradient(135deg, #FACC15, #FDE047)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    marginBottom: "5px",
  },

  statLabel: {
    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.8)",
    fontWeight: "500",
  },

  /* ================= CONTENT SECTION ================= */
  section: {
    padding: "80px 20px",
    position: "relative",
    zIndex: 1,
  },

  contentGrid: {
    maxWidth: "1200px",
    margin: "auto",
    display: "grid",
    gap: "40px",
  },

  card: {
    position: "relative",
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(30px) saturate(180%)",
    padding: "50px 40px",
    borderRadius: "32px",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    overflow: "hidden",
  },

  largeCard: {
    position: "relative",
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(30px) saturate(180%)",
    padding: "50px 40px",
    borderRadius: "32px",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    overflow: "hidden",
  },

  cardShimmer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "40%",
    height: "100%",
    background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)",
    transform: "skewX(-20deg)",
    pointerEvents: "none",
  },

  iconCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "40px",
    marginBottom: "30px",
    transition: "all 0.6s ease",
    cursor: "pointer",
  },

  heading: {
    fontSize: "32px",
    fontWeight: "900",
    marginBottom: "20px",
    color: "#FFFFFF",
    letterSpacing: "-0.02em",
  },

  text: {
    lineHeight: "1.8",
    opacity: 0.9,
    fontSize: "17px",
    color: "rgba(255, 255, 255, 0.9)",
  },

  accentLine: {
    height: "4px",
    borderRadius: "2px",
    marginTop: "30px",
  },

  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },

  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "20px",
    borderRadius: "16px",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
  },

  featureIcon: {
    width: "50px",
    height: "50px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    flexShrink: 0,
    transition: "all 0.5s ease",
  },

  featureText: {
    fontSize: "16px",
    fontWeight: "600",
    color: "white",
    flex: 1,
  },

  featureAccent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    height: "3px",
    borderRadius: "2px",
  },

  /* ================= MISSION SECTION ================= */
  missionSection: {
    position: "relative",
    padding: "100px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
    overflow: "hidden",
  },

  missionBg1: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "rgba(250, 204, 21, 0.2)",
    borderRadius: "50%",
    filter: "blur(80px)",
    top: "-100px",
    right: "10%",
  },

  missionBg2: {
    position: "absolute",
    width: "350px",
    height: "350px",
    background: "rgba(139, 92, 246, 0.2)",
    borderRadius: "50%",
    filter: "blur(80px)",
    bottom: "-100px",
    left: "10%",
  },

  missionTitle: {
    position: "relative",
    zIndex: 1,
    fontSize: "clamp(32px, 5vw, 48px)",
    fontWeight: "900",
    color: "white",
    marginBottom: "30px",
    letterSpacing: "-0.02em",
  },

  missionText: {
    position: "relative",
    zIndex: 1,
    fontSize: "20px",
    color: "rgba(255, 255, 255, 0.9)",
    maxWidth: "800px",
    margin: "0 auto 50px",
    lineHeight: "1.8",
  },

  missionQuote: {
    position: "relative",
    zIndex: 1,
    maxWidth: "700px",
    margin: "0 auto",
    padding: "40px",
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(20px)",
    borderRadius: "24px",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },

  quoteIcon: {
    fontSize: "80px",
    color: "#FACC15",
    opacity: 0.3,
    lineHeight: "1",
    fontFamily: "Georgia, serif",
  },

  quoteText: {
    fontSize: "24px",
    fontStyle: "italic",
    color: "white",
    fontWeight: "600",
    marginTop: "-20px",
  },
};

export default About;