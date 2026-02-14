import React from "react";

function Chatbot() {
  return (
    <div style={styles.wrapper}>
      <h1>🤖 AI Health Chatbot</h1>
      <p>Ask your health-related questions</p>

      <div style={styles.chatContainer}>
        <div style={styles.messageBot}>
          👋 Hello! How can I help you today?
        </div>

        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Type your message..."
            style={styles.input}
          />
          <button style={styles.sendBtn}>Send</button>
        </div>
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
  chatContainer: {
    maxWidth: "600px",
    margin: "40px auto",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    padding: "20px",
    borderRadius: "20px",
  },
  messageBot: {
    background: "#3B82F6",
    padding: "12px",
    borderRadius: "12px",
    textAlign: "left",
    marginBottom: "20px",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "none",
  },
  sendBtn: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    background: "#10B981",
    color: "white",
    cursor: "pointer",
  },
};

export default Chatbot;
