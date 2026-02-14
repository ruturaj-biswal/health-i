import React, { useState } from "react";

function Symptom() {
  const [symptom, setSymptom] = useState("");
  const [result, setResult] = useState("");

  const analyze = () => {
    if (symptom.toLowerCase().includes("fever"))
      setResult("🤒 Possible Viral Fever. Stay hydrated.");
    else if (symptom.toLowerCase().includes("chest"))
      setResult("❤️ Possible Heart Issue. Consult doctor immediately.");
    else if (symptom.toLowerCase().includes("head"))
      setResult("🤕 Possible Migraine or Stress.");
    else
      setResult("⚠️ Unable to detect. Please consult doctor.");
  };

  return (
    <div style={styles.wrapper}>
      <h1>🩺 AI Symptom Checker</h1>

      <div style={styles.card}>
        <input
          type="text"
          placeholder="Describe your symptoms..."
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
          style={styles.input}
        />
        <button onClick={analyze} style={styles.button}>
          🔍 Analyze
        </button>

        {result && <p style={styles.result}>{result}</p>}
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
    background: "#3B82F6",
    color: "white",
    cursor: "pointer",
  },
  result: {
    marginTop: "20px",
    fontSize: "18px",
  },
};

export default Symptom;
