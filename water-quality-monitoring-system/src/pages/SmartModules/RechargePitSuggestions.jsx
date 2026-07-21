
// src/pages/SmartModules/RechargePitSuggestions.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './SmartModules.css';

const RechargePitSuggestions = () => {
  const [result, setResult] = useState(null);

  const handleRunAnalysis = (e) => {
    e.preventDefault();
    setResult({
      title: "Recommended Pits",
      value: "3 Pits Suggested",
      detail: "Based on the plot area and annual rainfall, we recommend constructing 3 recharge pits to effectively capture and store rainwater."
    });
  };

  return (
    <div className="dashboard-layout smart-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area smart-page">
          <div className="smart-header">
            <h1>🏠 Recharge Pit Suggestions</h1>
            <p>Home/Office recharge pit feasibility analysis</p>
          </div>
          <div className="analysis-layout">
            <div className="input-container">
              <div className="input-header">
                <span>🏠</span>
                <h2>Recharge Pit Suggestions — Input</h2>
              </div>
              <form onSubmit={handleRunAnalysis} className="smart-form">
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" placeholder="Enter location name" required />
                </div>
                <div className="form-group">
                  <label>Plot Area (sq ft)</label>
                  <input type="number" placeholder="e.g. 2500" required />
                </div>
                <div className="form-group">
                  <label>Soil Type</label>
                  <input type="text" placeholder="e.g. Sandy, Clay, Loamy" required />
                </div>
                <div className="form-group">
                  <label>Avg Annual Rainfall (mm)</label>
                  <input type="number" placeholder="e.g. 1000" required />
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
export default RechargePitSuggestions;