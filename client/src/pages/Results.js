import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../components/Results.css";

const Results = () => {
  const location = useLocation();
  const data = location.state;

  const [animatedScore, setAnimatedScore] = useState(0);

  // -----------------------------
  // Scroll to top on page load
  // -----------------------------
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  // -----------------------------
  // Animated score
  // -----------------------------
  useEffect(() => {
    if (!data) return;

    let start = 0;
    const end = data.score;
    const duration = 1500;
    const increment = end / (duration / 20);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setAnimatedScore(Math.floor(start));
    }, 20);

    return () => clearInterval(counter);
  }, [data]);

  if (!data) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "100px" }}>
        No Data Found
      </h2>
    );
  }

  return (
    <div className="results-container">
      <h1>AI Analysis Result</h1>

      <div className="score-card">
        <div
          className="score-circle"
          style={{
            background: `conic-gradient(#4f46e5 ${animatedScore * 3.6}deg, #222 0deg)`
          }}
        >
          <div className="inner-score">{animatedScore}%</div>
        </div>
      </div>

      <div className="analysis-section">
        <div className="analysis-card">
          <h2>✅ Strengths</h2>
          <ul>
            {data.strengths.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className="analysis-card">
          <h2>❌ Missing Skills</h2>
          <ul>
            {data.missing.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Results;