import React, { useState } from "react";

function Dashboard() {
  const [age, setAge] = useState("");
  const [bp, setBp] = useState("");
  const [result, setResult] = useState("");

  const predict = () => {
    if (age > 50 && bp > 140)
      setResult("⚠️ High Heart Risk Detected");
    else
      setResult("✅ Low Risk Profile");
  };

  return (
    <div style={styles.wrapper}>
      <h1>📊 Health Risk Prediction</h1>

      <div style={styles.card}>
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Blood Pressure"
          value={bp}
          onChange={(e) => setBp(e.target.value)}
          style={styles.input}
        />

        <button style={styles.button} onClick={predict}>
          📈 Predict Risk
        </button>

        {result && <h3 style={{ marginTop: "20px" }}>{result}</h3>}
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
    background: "#EF4444",
    color: "white",
    cursor: "pointer",
  },
};

export default Dashboard;
