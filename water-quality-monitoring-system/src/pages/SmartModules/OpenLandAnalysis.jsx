// src/pages/SmartModules/OpenLandAnalysis.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './SmartModules.css';

const OpenLandAnalysis = () => {
  const [result, setResult] = useState(null);

  const handleRunAnalysis = (e) => {
    e.preventDefault();
    setResult({
      title: "Water Conservation Potential",
      value: "High (750,000 Liters/year)",
      detail: "With 50 hectares of land and a 5% slope, this area has high potential for rainwater harvesting and surface water conservation."
    });
  };

  return (
    <div className="dashboard-layout smart-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area smart-page">
          <div className="smart-header">
            <h1>⛰ Open Land Analysis</h1>
            <p>Analyze open land potential for water conservation</p>
          </div>
          <div className="analysis-layout">
            <div className="input-container">
              <div className="input-header">
                <span>⛰</span>
                <h2>Open Land Analysis — Input</h2>
              </div>
              <form onSubmit={handleRunAnalysis} className="smart-form">
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" placeholder="Enter location name" required />
                </div>
                <div className="form-group">
                  <label>Land Area (hectares)</label>
                  <input type="number" placeholder="e.g. 50" required />
                </div>
                <div className="form-group">
                  <label>Current Land Use</label>
                  <input type="text" placeholder="e.g. Agricultural, Forest, Barren" required />
                </div>
                <div className="form-group">
                  <label>Terrain Slope (%)</label>
                  <input type="number" placeholder="e.g. 5" required />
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
export default OpenLandAnalysis;