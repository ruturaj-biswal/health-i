import React, { useState } from "react";

function Scanner() {
  const [medicine, setMedicine] = useState("");
  const [info, setInfo] = useState("");

  const checkMedicine = () => {
    if (medicine.toLowerCase().includes("paracetamol"))
      setInfo("💊 Used for fever & pain relief.");
    else if (medicine.toLowerCase().includes("aspirin"))
      setInfo("💊 Used for heart & pain treatment.");
    else
      setInfo("⚠️ Medicine not found in database.");
  };

  return (
    <div style={styles.wrapper}>
      <h1>💊 Medicine Scanner</h1>

      <div style={styles.card}>
        <input
          type="text"
          placeholder="Enter medicine name..."
          value={medicine}
          onChange={(e) => setMedicine(e.target.value)}
          style={styles.input}
        />

        <button style={styles.button} onClick={checkMedicine}>
          🔍 Check Medicine
        </button>

        {info && <p style={{ marginTop: "20px" }}>{info}</p>}
      </div>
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
  card: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.08)",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    marginBottom: "15px",
  },
  button: {
    padding: "12px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#EC4899",
    color: "white",
    cursor: "pointer",
  },
};

export default Scanner;
