// src/pages/SmartModules/PipeLeakDetection.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './SmartModules.css';

const PipeLeakDetection = () => {
  const [result, setResult] = useState(null);

  const handleRunAnalysis = (e) => {
    e.preventDefault();
    setResult({
      title: "Leak Risk Assessment",
      value: "High Risk Detected",
      detail: "With 5 km of pipe at 25 years old and a 15% pressure drop, there is a high probability of corrosion and minor leaks. Immediate inspection is recommended."
    });
  };

  return (
    <div className="dashboard-layout smart-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area smart-page">
          <div className="smart-header">
            <h1>🔧 Pipe Leak Detection</h1>
            <p>AI-powered pipeline leak detection and analysis</p>
          </div>
          <div className="analysis-layout">
            <div className="input-container">
              <div className="input-header">
                <span>🔧</span>
                <h2>Pipe Leak Detection — Input</h2>
              </div>
              <form onSubmit={handleRunAnalysis} className="smart-form">
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" placeholder="Enter location name" required />
                </div>
                <div className="form-group">
                  <label>Pipe Length (km)</label>
                  <input type="number" placeholder="e.g. 5" required />
                </div>
                <div className="form-group">
                  <label>Pipe Age (years)</label>
                  <input type="number" placeholder="e.g. 25" required />
                </div>
                <div className="form-group">
                  <label>Pressure Drop (%)</label>
                  <input type="number" placeholder="e.g. 15" required />
                </div>
                <button type="submit" className="run-btn">⚡ Run Analysis</button>
              </form>
            </div>
            <div className="result-container">
              <h3>Analysis Result</h3>
              {result ? (
                <div className="result-card">
                  <div className="result-item">
                    <h4>{result.title}</h4>
                    <p>{result.value}</p>
                  </div>
                  <div className="result-item" style={{borderLeftColor: '#80cbc4'}}>
                    <h4>Detailed Insight</h4>
                    <p>{result.detail}</p>
                  </div>
                </div>
              ) : (
                <div className="result-placeholder">
                  <div className="icon">📊</div>
                  <p>Fill in the parameters and run analysis</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PipeLeakDetection;