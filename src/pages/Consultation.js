import React from "react";
import { motion } from "framer-motion";

function Consultation() {

  const doctors = [
    {
      name: "Dr. Priya Sharma",
      specialization: "Cardiologist",
      phone: "+91 9876543210",
      email: "priya@health.io",
      experience: "10 Years"
    },
    {
      name: "Dr. Amit Verma",
      specialization: "General Physician",
      phone: "+91 9123456780",
      email: "amit@health.io",
      experience: "8 Years"
    },
    {
      name: "Dr. Sneha Reddy",
      specialization: "Gynecologist",
      phone: "+91 9988776655",
      email: "sneha@health.io",
      experience: "12 Years"
    }
  ];

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>👨‍⚕️ Available Doctors</h1>

      <div style={styles.grid}>
        {doctors.map((doc, index) => (
          <motion.div
            key={index}
            style={styles.card}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <h2 style={styles.name}>{doc.name}</h2>
            <p><strong>Specialization:</strong> {doc.specialization}</p>
            <p><strong>Experience:</strong> {doc.experience}</p>
            <p>📞 {doc.phone}</p>
            <p>📧 {doc.email}</p>

            <button style={styles.bookBtn}>
              Book Appointment
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0F172A,#1E293B)",
    padding: "120px 20px",
    textAlign: "center",
    color: "white"
  },

  title: {
    fontSize: "42px",
    marginBottom: "50px",
    fontWeight: "800"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
    gap: "30px",
    maxWidth: "1100px",
    margin: "auto"
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    padding: "30px",
    borderRadius: "20px",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)"
  },

  name: {
    color: "#FACC15",
    marginBottom: "15px"
  },

  bookBtn: {
    marginTop: "20px",
    background: "linear-gradient(135deg,#FACC15,#F59E0B)",
    border: "none",
    padding: "12px 25px",
    borderRadius: "30px",
    fontWeight: "700",
    cursor: "pointer"
  }
};

export default Consultation;
