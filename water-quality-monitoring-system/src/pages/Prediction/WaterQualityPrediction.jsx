// src/pages/Prediction/WaterQualityPrediction.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import './WaterQualityPrediction.css';

const WaterQualityPrediction = () => {
  // State for form inputs
  const [formData, setFormData] = useState({
    ph: '',
    temperature: '',
    turbidity: '',
    dissolvedOxygen: '',
    conductivity: '',
    tds: '',
    nitrate: '',
    chloride: ''
  });

  // State for prediction result
  const [result, setResult] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🟢 Handle form submission (Prediction Logic)
  const handlePredict = (e) => {
    e.preventDefault();
    
    // 1. Input Validation check
    const warnings = [];
    if (parseFloat(formData.ph) < 6.5 || parseFloat(formData.ph) > 8.5) warnings.push("pH is out of normal range (6.5 - 8.5)");
    if (parseFloat(formData.tds) > 500) warnings.push("TDS is above safe limit (500 mg/L)");
    if (parseFloat(formData.nitrate) > 45) warnings.push("Nitrate exceeds safe limit (45 mg/L)");

    // 2. Generate Mock Result
    setResult({
      wqiScore: 82.5,
      status: 'Safe',
      risk: 'Low',
      confidence: '96%',
      suitableFor: ['Drinking', 'Agriculture', 'Domestic'],
      recommendation: 'Water quality is good. Continue monitoring every 24 hours.',
      warnings: warnings,
      predictionTime: new Date().toLocaleString(),
      // 🟢 Pie Chart Data (Mock distribution)
      pieData: [
        { name: 'Safe', value: 65 },
        { name: 'Moderate', value: 25 },
        { name: 'Unsafe', value: 10 },
      ],
      parameters: {
        pH: { value: formData.ph, range: '6.5 - 8.5', status: 'Normal' },
        Temperature: { value: formData.temperature, range: '15 - 30 °C', status: 'Normal' },
        Turbidity: { value: formData.turbidity, range: '0 - 5 NTU', status: 'Normal' },
        DO: { value: formData.dissolvedOxygen, range: '6 - 10 mg/L', status: 'Normal' },
        TDS: { value: formData.tds, range: '0 - 500 mg/L', status: parseFloat(formData.tds) > 500 ? 'High' : 'Normal' }
      }
    });
  };

  // 🟢 Download PDF (Text file simulation)
  const handleDownloadPDF = () => {
    if (!result) return;
    const content = `
    ECOHYDRA WATER QUALITY PREDICTION REPORT
    ========================================
    Generated: ${result.predictionTime}
    
    WQI Score: ${result.wqiScore}
    Status: ${result.status}
    Risk Level: ${result.risk}
    Confidence: ${result.confidence}
    
    Suitability:
    ${result.suitableFor.map(item => `✓ ${item}`).join('\n')}
    
    Recommendation:
    ${result.recommendation}
    
    Parameters:
    ${Object.entries(result.parameters).map(([key, val]) => `${key}: ${val.value} (${val.status})`).join('\n')}
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `WQI_Prediction_Report_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 🟢 Colors for the Pie Chart
  const PIE_COLORS = ['#00bfa5', '#ffb300', '#ff5252'];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="main-content">
        <Navbar />
        
        <div className="content-area prediction-page">
          <div className="page-header">
            <h1>💧 Water Quality Prediction</h1>
            <p>Enter the water parameters below to predict the Water Quality Index (WQI).</p>
          </div>

          <div className="prediction-layout">
            
            {/* --- LEFT COLUMN: INPUT FORM --- */}
            <div className="prediction-form-container">
              <h3>Enter Water Parameters</h3>
              <form onSubmit={handlePredict} className="prediction-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label>pH Level</label>
                    <input type="number" step="0.1" name="ph" placeholder="e.g. 7.2" value={formData.ph} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Temperature (°C)</label>
                    <input type="number" step="0.1" name="temperature" placeholder="e.g. 25" value={formData.temperature} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Turbidity (NTU)</label>
                    <input type="number" step="0.1" name="turbidity" placeholder="e.g. 5.4" value={formData.turbidity} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Dissolved Oxygen (mg/L)</label>
                    <input type="number" step="0.1" name="dissolvedOxygen" placeholder="e.g. 8.2" value={formData.dissolvedOxygen} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Conductivity (µS/cm)</label>
                    <input type="number" step="0.1" name="conductivity" placeholder="e.g. 450" value={formData.conductivity} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>TDS (mg/L)</label>
                    <input type="number" step="0.1" name="tds" placeholder="e.g. 300" value={formData.tds} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Nitrate (mg/L)</label>
                    <input type="number" step="0.1" name="nitrate" placeholder="e.g. 10" value={formData.nitrate} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Chloride (mg/L)</label>
                    <input type="number" step="0.1" name="chloride" placeholder="e.g. 250" value={formData.chloride} onChange={handleChange} required />
                  </div>
                </div>

                <button type="submit" className="predict-btn">🔮 Predict Water Quality</button>
              </form>
            </div>

            {/* --- RIGHT COLUMN: PREDICTION RESULT --- */}
            <div className="prediction-result-container">
              {result ? (
                <div className="result-card-full">
                  
                  <div className="result-header-row">
                    <div>
                      <h3>Prediction Result</h3>
                      <p className="result-time">Generated: {result.predictionTime}</p>
                    </div>
                    <button className="pdf-btn" onClick={handleDownloadPDF}>📄 Download PDF</button>
                  </div>

                  {/* WQI & Status */}
                  <div className="result-wqi-box">
                    <div className="wqi-left">
                      <span className="wqi-big">{result.wqiScore}</span>
                      <span className="wqi-label">WQI Score</span>
                    </div>
                    <div className="wqi-right">
                      <div className={`status-badge-pred ${result.status.toLowerCase()}`}>{result.status}</div>
                      <div className="risk-badge">Risk: {result.risk}</div>
                      <div className="conf-badge">Confidence: {result.confidence}</div>
                    </div>
                  </div>

                  {/* 🟢 Pie Chart Distribution */}
                  <div className="chart-section-box">
                    <h4>📊 Water Quality Distribution</h4>
                    <div className="pie-chart-wrapper" style={{ height: '150px', width: '100%' }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie 
                            data={result.pieData} 
                            cx="50%" 
                            cy="50%" 
                            innerRadius={40} 
                            outerRadius={60} 
                            paddingAngle={5} 
                            dataKey="value"
                          >
                            {result.pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{backgroundColor: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff'}}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="chart-legend" style={{ display: 'flex', justifyContent: 'center', gap: '15px', fontSize: '0.75rem', color: '#80cbc4', marginTop: '10px' }}>
                      <span><span style={{color:'#00bfa5'}}>●</span> Safe</span>
                      <span><span style={{color:'#ffb300'}}>●</span> Moderate</span>
                      <span><span style={{color:'#ff5252'}}>●</span> Unsafe</span>
                    </div>
                  </div>

                  {/* Suitability */}
                  <div className="suitability-box">
                    <h4>Suitable For</h4>
                    <div className="suitability-grid">
                      {result.suitableFor.map((item, idx) => (
                        <div key={idx} className="suit-item">✓ {item}</div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendation */}
                  <div className="recommendation-box">
                    <h4>🤖 Recommendation</h4>
                    <p>{result.recommendation}</p>
                  </div>

                  {/* Input Validation Warnings */}
                  {result.warnings.length > 0 && (
                    <div className="validation-box">
                      <h4>⚠️ Input Validation</h4>
                      {result.warnings.map((warn, idx) => (
                        <div key={idx} className="validation-item">{warn}</div>
                      ))}
                    </div>
                  )}

                  {/* Parameter Normal Range Table */}
                  <div className="param-table-box">
                    <h4>Parameter Normal Range</h4>
                    <table className="param-table">
                      <thead>
                        <tr>
                          <th>Parameter</th>
                          <th>Your Value</th>
                          <th>Normal Range</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(result.parameters).map(([key, val]) => (
                          <tr key={key}>
                            <td>{key}</td>
                            <td>{val.value}</td>
                            <td>{val.range}</td>
                            <td>
                              <span className={`param-status ${val.status.toLowerCase()}`}>
                                {val.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                </div>
              ) : (
                <div className="result-placeholder">
                  <span>📊</span>
                  <p>Submit the parameters to see the prediction results here.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterQualityPrediction;