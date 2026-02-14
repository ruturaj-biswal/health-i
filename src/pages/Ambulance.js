import React, { useState } from "react";

function Ambulance() {
  const [location, setLocation] = useState(null);

  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setLocation({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      });
    });
  };

  return (
    <div style={styles.wrapper}>
      <h1>🚑 Emergency Ambulance Service</h1>
      <p>Instant emergency response system</p>

      <div style={styles.card}>
        <button style={styles.primaryBtn} onClick={detectLocation}>
          📍 Detect My Location
        </button>

        {location && (
          <p>
            Location Detected: <br />
            {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
          </p>
        )}

        <button style={styles.emergencyBtn}>
          🚨 Request Ambulance
        </button>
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
  primaryBtn: {
    padding: "12px 20px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "none",
    background: "#06B6D4",
    color: "white",
    cursor: "pointer",
  },
  emergencyBtn: {
    padding: "15px 25px",
    borderRadius: "12px",
    border: "none",
    background: "#EF4444",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default Ambulance;
