import React, { useState, useEffect } from "react";

function DigitalRecords() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    disease: "",
    doctor: "",
    date: "",
  });

  // Load records from localStorage (Offline Mode)
  useEffect(() => {
    const savedRecords = localStorage.getItem("healthRecords");
    if (savedRecords) {
      setRecords(JSON.parse(savedRecords));
    }
  }, []);

  // Save records to localStorage
  useEffect(() => {
    localStorage.setItem("healthRecords", JSON.stringify(records));
  }, [records]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addRecord = () => {
    if (!form.patientName || !form.disease) return;

    const newRecord = {
      ...form,
      id: Date.now(),
    };

    setRecords([...records, newRecord]);
    setForm({
      patientName: "",
      disease: "",
      doctor: "",
      date: "",
    });
  };

  const deleteRecord = (id) => {
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
  };

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>📋 Digital Health Records</h1>
      <p style={styles.subtitle}>
        Secure Offline Medical Record Storage
      </p>

      {/* FORM */}
      <div style={styles.formCard}>
        <input
          type="text"
          name="patientName"
          placeholder="Patient Name"
          value={form.patientName}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="disease"
          placeholder="Disease / Condition"
          value={form.disease}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="doctor"
          placeholder="Doctor Name"
          value={form.doctor}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          style={styles.input}
        />

        <button onClick={addRecord} style={styles.primaryButton}>
          ➕ Save Record
        </button>
      </div>

      {/* RECORD LIST */}
      <div style={styles.grid}>
        {records.length === 0 && (
          <p style={{ opacity: 0.6 }}>No records saved yet</p>
        )}

        {records.map((record) => (
          <div key={record.id} style={styles.card}>
            <h3>{record.patientName}</h3>
            <p><strong>Disease:</strong> {record.disease}</p>
            <p><strong>Doctor:</strong> {record.doctor}</p>
            <p><strong>Date:</strong> {record.date}</p>

            <button
              onClick={() => deleteRecord(record.id)}
              style={styles.deleteButton}
            >
              🗑 Delete
            </button>
          </div>
        ))}
      </div>

      <p style={styles.offlineText}>
        🔒 Works Fully Offline — Data stored in your device
      </p>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    padding: "120px 20px",
    background: "linear-gradient(135deg,#0F172A,#1E293B)",
    color: "white",
    textAlign: "center",
  },

  title: {
    fontSize: "34px",
    fontWeight: "800",
  },

  subtitle: {
    opacity: 0.8,
    marginBottom: "40px",
  },

  formCard: {
    maxWidth: "600px",
    margin: "auto",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "50px",
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    fontSize: "15px",
  },

  primaryButton: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg,#3B82F6,#6366F1)",
    color: "white",
    fontWeight: "600",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
    gap: "20px",
    maxWidth: "1100px",
    margin: "auto",
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(15px)",
    padding: "20px",
    borderRadius: "15px",
    border: "1px solid rgba(255,255,255,0.2)",
    textAlign: "left",
  },

  deleteButton: {
    marginTop: "10px",
    padding: "8px 12px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#EF4444",
    color: "white",
  },

  offlineText: {
    marginTop: "40px",
    opacity: 0.7,
  },
};

export default DigitalRecords;
