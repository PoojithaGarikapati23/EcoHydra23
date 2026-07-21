// src/pages/SmartModules/TreeAnalysis.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './SmartModules.css';

const TreeAnalysis = () => {
  const [result, setResult] = useState(null);

  const handleRunAnalysis = (e) => {
    e.preventDefault();
    setResult({
      title: "CO₂ Absorption Estimate",
      value: "12.5 tons/year",
      detail: "Based on the estimated tree count, this area absorbs approximately 12.5 tons of CO₂ annually."
    });
  };

  return (
    <div className="dashboard-layout smart-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area smart-page">
          <div className="smart-header">
            <h1>🌲 Tree & CO₂ Analysis</h1>
            <p>Analyze tree coverage impact on carbon dioxide levels</p>
          </div>
          <div className="analysis-layout">
            <div className="input-container">
              <div className="input-header">
                <span>🌲</span>
                <h2>Tree & CO₂ Analysis — Input</h2>
              </div>
              <form onSubmit={handleRunAnalysis} className="smart-form">
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" placeholder="Enter location name" required />
                </div>
                <div className="form-group">
                  <label>Area (sq km)</label>
                  <input type="number" placeholder="e.g. 5" required />
                </div>
                <div className="form-group">
                  <label>Estimated Tree Count</label>
                  <input type="number" placeholder="e.g. 500" required />
                </div>
                <div className="form-group">
                  <label>Dominant Tree Type</label>
                  <input type="text" placeholder="e.g. Neem, Banyan" required />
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
export default TreeAnalysis;