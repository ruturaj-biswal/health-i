import React, { useState } from "react";

function MentalHealth() {
  const [stress, setStress] = useState(50);

  const getMessage = () => {
    if (stress < 30) return "😊 You are feeling good!";
    if (stress < 70) return "😐 Try deep breathing exercises.";
    return "😟 High stress detected. Consider talking to a counselor.";
  };

  return (
    <div style={styles.wrapper}>
      <h1>🧠 Mental Health Support</h1>
      <p>Check your stress level and get AI suggestions</p>

      <div style={styles.card}>
        <input
          type="range"
          min="0"
          max="100"
          value={stress}
          onChange={(e) => setStress(e.target.value)}
          style={{ width: "100%" }}
        />

        <h2>Stress Score: {stress}</h2>
        <p>{getMessage()}</p>

        <button style={styles.button}>📞 Connect to Counselor</button>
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
    backdropFilter: "blur(20px)",
  },
  button: {
    marginTop: "20px",
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#6366F1",
    color: "white",
    cursor: "pointer",
  },
};

export default MentalHealth;
