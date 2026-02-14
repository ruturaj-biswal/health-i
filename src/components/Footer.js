import React from "react";
import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      style={styles.footer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div style={styles.container}>
        <h3 style={styles.logo}>
          Health<span style={styles.dot}>.io</span>
        </h3>

        <p style={styles.text}>
          AI-powered healthcare platform transforming medical services
          through digital innovation.
        </p>

        <div style={styles.links}>
          <span>Privacy Policy</span>
          <span>Terms & Conditions</span>
          <span>Support</span>
        </div>

        <p style={styles.copy}>
          © {new Date().getFullYear()} Health.io — All Rights Reserved
        </p>
      </div>
    </motion.footer>
  );
}

const styles = {
  footer: {
    background: "linear-gradient(135deg,#0F172A,#1E293B)",
    color: "white",
    padding: "60px 20px 30px",
    textAlign: "center",
  },

  container: {
    maxWidth: "1000px",
    margin: "auto",
  },

  logo: {
    fontSize: "22px",
    fontWeight: "800",
    marginBottom: "10px",
  },

  dot: {
    color: "#FACC15",
  },

  text: {
    opacity: 0.8,
    marginBottom: "25px",
  },

  links: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    marginBottom: "20px",
    fontSize: "14px",
    opacity: 0.8,
    cursor: "pointer",
  },

  copy: {
    fontSize: "13px",
    opacity: 0.6,
  },
};

export default Footer;
