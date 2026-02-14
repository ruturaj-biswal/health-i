import React, { useRef, useState } from "react";
import Navbar from "../components/Navbar";

function Video() {
  const videoRef = useRef(null);
  const [isCalling, setIsCalling] = useState(false);

  const startVideoCall = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      videoRef.current.srcObject = stream;
      setIsCalling(true);
    } catch (error) {
      alert("Camera & Microphone permission required!");
    }
  };

  return (
    <div style={styles.wrapper}>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.title}>📹 Video Consultation</h1>
        <p style={styles.subtitle}>
          Connect with certified doctors in less than 60 seconds.
        </p>

        <div style={styles.card}>
          {!isCalling ? (
            <>
              <h3>Start Instant Consultation</h3>
              <p>
                Our AI system connects you with available doctors based on
                your symptoms and location.
              </p>

              <button style={styles.button} onClick={startVideoCall}>
                Join Consultation
              </button>
            </>
          ) : (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={styles.video}
            />
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0F172A, #1E293B)",
    color: "white",
    paddingTop: "100px",
  },

  container: {
    textAlign: "center",
    padding: "40px 20px",
  },

  title: {
    fontSize: "40px",
    fontWeight: "800",
    marginBottom: "10px",
  },

  subtitle: {
    opacity: 0.8,
    marginBottom: "40px",
  },

  card: {
    maxWidth: "600px",
    margin: "auto",
    padding: "40px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.1)",
  },

  button: {
    marginTop: "20px",
    padding: "12px 30px",
    borderRadius: "50px",
    border: "none",
    background: "linear-gradient(135deg,#10B981,#059669)",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
  },

  video: {
    width: "100%",
    borderRadius: "20px",
  },
};

export default Video;
