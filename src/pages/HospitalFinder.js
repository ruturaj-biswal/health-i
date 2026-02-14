import React, { useState } from "react";

function HospitalFinder() {
  const [disease, setDisease] = useState("");
  const [location, setLocation] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const hospitals = [
    {
      name: "MKCG Government Medical College",
      type: "Government",
      specialization: ["Fever", "Accident", "Heart Problem"],
      lat: 19.3149,
      lng: 84.7941,
    },
    {
      name: "City Care Private Hospital",
      type: "Private",
      specialization: ["Fever", "Pregnancy"],
      lat: 19.3155,
      lng: 84.7950,
    },
    {
      name: "District Government Hospital",
      type: "Government",
      specialization: ["Pregnancy", "Fever"],
      lat: 19.3120,
      lng: 84.7920,
    },
  ];

  // Distance Calculator
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const detectLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition((position) => {
      setLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      });
      setLoading(false);
    });
  };

  const findHospitals = () => {
    if (!disease) return;

    let filtered = hospitals.filter((h) =>
      h.specialization.includes(disease)
    );

    if (location) {
      filtered = filtered.map((h) => ({
        ...h,
        distance: getDistance(location.lat, location.lng, h.lat, h.lng).toFixed(2),
      }));

      // Sort: Government first → Then nearest
      filtered.sort((a, b) => {
        if (a.type === "Government" && b.type !== "Government") return -1;
        if (a.type !== "Government" && b.type === "Government") return 1;
        return a.distance - b.distance;
      });
    }

    setResults(filtered);
  };

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>🏥 Smart Hospital Finder</h1>
      <p style={styles.subtitle}>
        Find nearest hospitals with government priority
      </p>

      <div style={styles.controls}>
        <select
          value={disease}
          onChange={(e) => setDisease(e.target.value)}
          style={styles.select}
        >
          <option value="">Select Disease</option>
          <option>Fever</option>
          <option>Heart Problem</option>
          <option>Accident</option>
          <option>Pregnancy</option>
        </select>

        <button onClick={detectLocation} style={styles.button}>
          {loading ? "Detecting..." : "📍 Detect Location"}
        </button>

        <button onClick={findHospitals} style={styles.primaryButton}>
          🔍 Find Hospitals
        </button>
      </div>

      {location && (
        <p style={styles.locationText}>
          📌 Location Detected Successfully
        </p>
      )}

      <div style={styles.resultGrid}>
        {results.map((hospital, index) => (
          <div key={index} style={styles.card}>
            <h3>{hospital.name}</h3>
            <p>
              <strong>Type:</strong>{" "}
              <span
                style={{
                  color:
                    hospital.type === "Government" ? "#10B981" : "#F59E0B",
                }}
              >
                {hospital.type}
              </span>
            </p>

            {hospital.distance && (
              <p>📏 Distance: {hospital.distance} km</p>
            )}

            <button style={styles.callButton}>🚑 Book Ambulance</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    padding: "120px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg,#0F172A,#1E293B)",
    color: "white",
  },

  title: {
    fontSize: "36px",
    fontWeight: "800",
    marginBottom: "10px",
  },

  subtitle: {
    opacity: 0.8,
    marginBottom: "40px",
  },

  controls: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "40px",
  },

  select: {
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    fontSize: "16px",
  },

  button: {
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#334155",
    color: "white",
  },

  primaryButton: {
    padding: "12px 25px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg,#3B82F6,#6366F1)",
    color: "white",
    fontWeight: "600",
  },

  locationText: {
    marginBottom: "20px",
    color: "#10B981",
  },

  resultGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
    gap: "25px",
    maxWidth: "1100px",
    margin: "auto",
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(15px)",
    padding: "25px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.2)",
    textAlign: "left",
  },

  callButton: {
    marginTop: "15px",
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#EF4444",
    color: "white",
    fontWeight: "600",
  },
};

export default HospitalFinder;
