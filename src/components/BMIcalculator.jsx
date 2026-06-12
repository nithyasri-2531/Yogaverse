import { useState } from "react";
import Navbar from "../Navbar";

function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter weight and height");
      return;
    }

    const h = height / 100;
    const result = (weight / (h * h)).toFixed(2);

    setBmi(result);

    if (result < 18.5) setStatus("Underweight");
    else if (result < 25) setStatus("Normal Weight");
    else if (result < 30) setStatus("Overweight");
    else setStatus("Obese");
  };

  const getColor = () => {
    if (!bmi) return "#fff";
    if (status === "Underweight") return "#fff3cd";
    if (status === "Normal Weight") return "#d1fae5";
    if (status === "Overweight") return "#ffe4b5";
    return "#ffd6d6";
  };

  const getEmoji = () => {
    if (status === "Underweight") return "⚠️";
    if (status === "Normal Weight") return "✅";
    if (status === "Overweight") return "⚠️";
    if (status === "Obese") return "❌";
    return "";
  };

  return (
    <>
      <Navbar />

      <div style={styles.page}>
        <div style={styles.card}>
          <h1 style={styles.title}>BMI Calculator</h1>
          <p style={styles.subtitle}>
            Track your health easily and instantly
          </p>

          <input
            type="number"
            placeholder="Enter Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Enter Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            style={styles.input}
          />

          <button onClick={calculateBMI} style={styles.button}>
            Calculate BMI
          </button>

          {bmi && (
            <div
              style={{
                ...styles.resultBox,
                background: getColor(),
              }}
            >
              <h2 style={styles.bmiText}>
                {getEmoji()} BMI: {bmi}
              </h2>
              <h3 style={styles.status}>{status}</h3>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "380px",
    background: "#fff",
    padding: "30px",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
  },

  title: {
    marginBottom: "5px",
  },

  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "15px",
  },

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#667eea",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },

  resultBox: {
    marginTop: "20px",
    padding: "15px",
    borderRadius: "12px",
    transition: "0.3s",
  },

  bmiText: {
    margin: "0",
    fontSize: "22px",
  },

  status: {
    marginTop: "5px",
    fontSize: "16px",
  },
};

export default BMICalculator;