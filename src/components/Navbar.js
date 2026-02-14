import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToFeatures = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById("features");
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 200);
    } else {
      const section = document.getElementById("features");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.nav
      style={{
        ...styles.navbar,
        background: isScrolled
          ? "rgba(15, 23, 42, 0.95)"
          : "rgba(15, 23, 42, 0.75)",
        backdropFilter: "blur(20px)",
        padding: isScrolled ? "12px 40px" : "20px 40px",
      }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Logo */}
      <NavLink to="/" style={styles.logoLink}>
        <span style={styles.logo}>
          Health<span style={styles.dot}>.io</span>
        </span>
      </NavLink>

      {/* Navigation Links */}
      <div style={styles.links}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            ...styles.link,
            color: isActive ? "#FACC15" : "white",
          })}
        >
          🏠 Home
        </NavLink>

        <div
          style={{
            ...styles.link,
            color:
              location.pathname === "/" ? "white" : "white",
          }}
          onClick={handleScrollToFeatures}
        >
          ✨ Features
        </div>

        <NavLink
          to="/about"
          style={({ isActive }) => ({
            ...styles.link,
            color: isActive ? "#FACC15" : "white",
          })}
        >
          ℹ️ About
        </NavLink>
      </div>

      {/* CTA Button */}
      <motion.button
        style={styles.ctaButton}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Get Started →
      </motion.button>
    </motion.nav>
  );
}

const styles = {
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    transition: "all 0.3s ease",
  },

  logoLink: {
    textDecoration: "none",
  },

  logo: {
    fontSize: "22px",
    fontWeight: "800",
    color: "white",
  },

  dot: {
    color: "#FACC15",
  },

  links: {
    display: "flex",
    gap: "40px",
  },

  link: {
    cursor: "pointer",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    position: "relative",
    textDecoration: "none",
  },

  ctaButton: {
    background: "linear-gradient(135deg,#FACC15,#FDE047)",
    color: "#0F172A",
    padding: "10px 24px",
    borderRadius: "50px",
    border: "none",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default Navbar;
