import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./UploadResume.css";

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleAnalyze = () => {
    if (!file) return alert("Please upload a resume");

    setAnalyzing(true);
    setProgress(0);
    setResult(null);

    let interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setAnalyzing(false);
          const resultData = {
  score: 82,
  strengths: ["React", "Node.js", "Communication"],
  missing: ["AWS", "Docker"],
};

navigate("/results", { state: resultData });
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  return (
    <div className="upload-container">
      <h2>Upload Your Resume</h2>

      <input type="file" onChange={handleFileChange} />
      <button onClick={handleAnalyze} disabled={analyzing}>
        {analyzing ? "Analyzing..." : "Analyze Resume"}
      </button>

      {analyzing && (
        <div className="progress-section">
          <p>Scanning skills... {progress}%</p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="spinner"></div>
        </div>
      )}

      {result && (
        <div className="result-section">
          <div className="score-circle">
            <div className="inner-score">{result.score}%</div>
          </div>

          <div className="result-details">
            <h3>Strengths</h3>
            <ul>
              {result.strengths.map((skill, index) => (
                <li key={index}>✅ {skill}</li>
              ))}
            </ul>

            <h3>Missing Skills</h3>
            <ul>
              {result.missing.map((skill, index) => (
                <li key={index}>❌ {skill}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadResume;