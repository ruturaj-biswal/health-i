import React, { useState } from "react";

function Voice() {
  const [text, setText] = useState("");

  const startListening = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.onresult = (event) => {
      setText(event.results[0][0].transcript);
    };
    recognition.start();
  };

  return (
    <div style={styles.wrapper}>
      <h1>🎤 Voice Health Assistant</h1>

      <div style={styles.card}>
        <button style={styles.button} onClick={startListening}>
          🎙 Start Speaking
        </button>

        {text && <p style={{ marginTop: "20px" }}>You said: {text}</p>}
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
  button: {
    padding: "15px 25px",
    borderRadius: "10px",
    border: "none",
    background: "#8B5CF6",
    color: "white",
    cursor: "pointer",
  },
};

export default Voice;
