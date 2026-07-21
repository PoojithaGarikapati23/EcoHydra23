// src/pages/SmartModules/GroundwaterEstimation.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './SmartModules.css';

const GroundwaterEstimation = () => {
  const [result, setResult] = useState(null);

  const handleRunAnalysis = (e) => {
    e.preventDefault();
    setResult({
      title: "Groundwater Level Forecast",
      value: "Stable (+0.5m)",
      detail: "Based on the well depth of 50m, current water table of 30m, and an annual recharge rate of 450mm, the groundwater level is estimated to remain stable with a slight rise of 0.5 meters this year."
    });
  };

  return (
    <div className="dashboard-layout smart-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area smart-page">
          <div className="smart-header">
            <h1>💧 Groundwater Estimation</h1>
            <p>Estimate groundwater levels and recharge potential</p>
          </div>
          <div className="analysis-layout">
            <div className="input-container">
              <div className="input-header">
                <span>💧</span>
                <h2>Groundwater Estimation — Input</h2>
              </div>
              <form onSubmit={handleRunAnalysis} className="smart-form">
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" placeholder="Enter location name" required />
                </div>
                <div className="form-group">
                  <label>Well Depth (meters)</label>
                  <input type="number" placeholder="e.g. 50" required />
                </div>
                <div className="form-group">
                  <label>Current Water Table (m)</label>
                  <input type="number" placeholder="e.g. 30" required />
                </div>
                <div className="form-group">
                  <label>Annual Recharge Rate (mm)</label>
                  <input type="number" placeholder="e.g. 450" required />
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
export default GroundwaterEstimation;