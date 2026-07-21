// src/pages/SmartModules/SmartModules.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './SmartModules.css';

const SmartModules = () => {
  const [activeModule, setActiveModule] = useState('Rainfall Alerts');
  
  // 🟢 State to store user inputs dynamically
  const [inputValues, setInputValues] = useState({});
  const [result, setResult] = useState(null);

  const modules = [
    { 
      id: 1, 
      name: 'Rainfall Alerts', 
      icon: '🌧', 
      desc: 'Flood risk prediction based on rainfall patterns',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter location name', key: 'location' },
        { label: 'Current Rainfall (mm)', type: 'number', placeholder: 'e.g. 23', key: 'rainfall' },
        { label: 'Duration (hours)', type: 'number', placeholder: 'e.g. 1', key: 'duration' },
        { label: 'Soil Saturation (%)', type: 'number', placeholder: 'e.g. 123', key: 'saturation' },
      ]
    },
    { 
      id: 2, 
      name: 'Tree & CO₂ Analysis', 
      icon: '🌲', 
      desc: 'Analyze tree coverage impact on carbon dioxide levels',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter location name', key: 'location' },
        { label: 'Area (sq km)', type: 'number', placeholder: 'e.g. 5', key: 'area' },
        { label: 'Estimated Tree Count', type: 'number', placeholder: 'e.g. 500', key: 'trees' },
        { label: 'Dominant Tree Type', type: 'text', placeholder: 'e.g. Neem, Banyan', key: 'treeType' },
      ]
    },
    { 
      id: 3, 
      name: 'Recharge Pit Suggestions', 
      icon: '🏠', 
      desc: 'Home/Office recharge pit feasibility analysis',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter location name', key: 'location' },
        { label: 'Plot Area (sq ft)', type: 'number', placeholder: 'e.g. 2500', key: 'plotArea' },
        { label: 'Soil Type', type: 'text', placeholder: 'e.g. Sandy, Clay, Loamy', key: 'soilType' },
        { label: 'Avg Annual Rainfall (mm)', type: 'number', placeholder: 'e.g. 1000', key: 'rainfall' },
      ]
    },
    { 
      id: 4, 
      name: 'Open Land Analysis', 
      icon: '⛰', 
      desc: 'Analyze open land potential for water conservation',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter location name', key: 'location' },
        { label: 'Land Area (hectares)', type: 'number', placeholder: 'e.g. 50', key: 'landArea' },
        { label: 'Current Land Use', type: 'text', placeholder: 'e.g. Agricultural, Forest', key: 'landUse' },
        { label: 'Terrain Slope (%)', type: 'number', placeholder: 'e.g. 5', key: 'slope' },
      ]
    },
    { 
      id: 5, 
      name: 'Runoff Estimation', 
      icon: '〰️', 
      desc: 'Estimate surface runoff and water collection potential',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter location name', key: 'location' },
        { label: 'Catchment Area (sq km)', type: 'number', placeholder: 'e.g. 10', key: 'catchment' },
        { label: 'Rainfall (mm)', type: 'number', placeholder: 'e.g. 500', key: 'rainfall' },
        { label: 'Runoff Coefficient', type: 'number', placeholder: 'e.g. 0.9', key: 'coefficient' },
      ]
    },
    { 
      id: 6, 
      name: 'Pipe Leak Detection', 
      icon: '🔧', 
      desc: 'AI-powered pipeline leak detection and analysis',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter location name', key: 'location' },
        { label: 'Pipe Length (km)', type: 'number', placeholder: 'e.g. 5', key: 'length' },
        { label: 'Pipe Age (years)', type: 'number', placeholder: 'e.g. 25', key: 'age' },
        { label: 'Pressure Drop (%)', type: 'number', placeholder: 'e.g. 15', key: 'pressureDrop' },
      ]
    },
    { 
      id: 7, 
      name: 'Groundwater Estimation', 
      icon: '💧', 
      desc: 'Estimate groundwater levels and recharge potential',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter location name', key: 'location' },
        { label: 'Well Depth (meters)', type: 'number', placeholder: 'e.g. 50', key: 'depth' },
        { label: 'Current Water Table (m)', type: 'number', placeholder: 'e.g. 30', key: 'waterTable' },
        { label: 'Annual Recharge Rate (mm)', type: 'number', placeholder: 'e.g. 450', key: 'recharge' },
      ]
    },
    { 
      id: 8, 
      name: 'Pollution Prediction', 
      icon: '☁️', 
      desc: 'Predict pollutant levels based on industrial and traffic data',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter city name', key: 'location' },
        { label: 'Industry Density', type: 'text', placeholder: 'Low / Medium / High', key: 'industry' },
        { label: 'Traffic Index', type: 'number', placeholder: 'e.g. 85', key: 'traffic' },
        { label: 'Wind Speed (km/h)', type: 'number', placeholder: 'e.g. 12', key: 'wind' },
      ]
    },
    { 
      id: 9, 
      name: 'Flood Risk', 
      icon: '🌊', 
      desc: 'Real-time flood hazard assessment based on river levels & rainfall',
      inputs: [
        { label: 'Location', type: 'text', placeholder: 'Enter area name', key: 'location' },
        { label: 'River Level (m)', type: 'number', placeholder: 'e.g. 5.2', key: 'riverLevel' },
        { label: 'Rainfall (mm)', type: 'number', placeholder: 'e.g. 45', key: 'rainfall' },
        { label: 'Elevation (m)', type: 'number', placeholder: 'e.g. 10', key: 'elevation' },
      ]
    },
    { 
      id: 10, 
      name: 'Rainwater Harvesting', 
      icon: '☔', 
      desc: 'Calculate optimal rainwater harvesting potential for your property',
      inputs: [
        { label: 'Roof Area (sq ft)', type: 'number', placeholder: 'e.g. 1500', key: 'roofArea' },
        { label: 'Avg Annual Rainfall (mm)', type: 'number', placeholder: 'e.g. 1000', key: 'rainfall' },
        { label: 'Storage Tank Size (L)', type: 'number', placeholder: 'e.g. 5000', key: 'tankSize' },
        { label: 'Number of Downspouts', type: 'number', placeholder: 'e.g. 4', key: 'downspouts' },
      ]
    },
    { 
      id: 11, 
      name: 'AI Chat Assistant', 
      icon: '🤖', 
      desc: 'Ask our intelligent AI any environmental or water-related question',
      inputs: [
        { label: 'Your Question', type: 'text', placeholder: 'e.g. How can I save water at home?', key: 'question' },
        { label: 'Category', type: 'select', placeholder: 'Select a topic', key: 'category' },
      ]
    },
    { 
      id: 12, 
      name: 'Water Demand Forecast', 
      icon: '📈', 
      desc: 'Predict future water consumption based on population and usage data',
      inputs: [
        { label: 'Population', type: 'number', placeholder: 'e.g. 50000', key: 'population' },
        { label: 'Avg Daily Usage (L/person)', type: 'number', placeholder: 'e.g. 150', key: 'dailyUsage' },
        { label: 'Growth Rate (%)', type: 'number', placeholder: 'e.g. 2.5', key: 'growthRate' },
        { label: 'Forecast Years', type: 'number', placeholder: 'e.g. 10', key: 'years' },
      ]
    },
  ];

  const currentModule = modules.find(m => m.name === activeModule);

  // 🟢 Handle Input Change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputValues({ ...inputValues, [name]: value });
  };

  // 🟢 DYNAMIC SMART LOGIC ENGINE
  const handleRunAnalysis = (e) => {
    e.preventDefault();
    
    let status = '';
    let message = '';
    let recommendation = '';

    // 1. RAINFALL ALERTS
    if (activeModule === 'Rainfall Alerts') {
      const rainfall = parseFloat(inputValues.rainfall) || 0;
      const saturation = parseFloat(inputValues.saturation) || 0;
      if (rainfall > 50 && saturation > 80) {
        status = '⚠️ High Flood Risk';
        message = `Extreme rainfall (${rainfall}mm) and high soil saturation (${saturation}%) detected.`;
        recommendation = 'Immediate evacuation of low-lying areas advised.';
      } else if (rainfall > 25) {
        status = '🟡 Moderate Risk';
        message = `Moderate rainfall detected (${rainfall}mm). Keep monitoring.`;
        recommendation = 'Keep an eye on local weather updates.';
      } else {
        status = '✅ Safe';
        message = `Current rainfall levels (${rainfall}mm) are within safe limits.`;
        recommendation = 'No immediate action required.';
      }
    }

    // 2. TREE & CO2 ANALYSIS
    else if (activeModule === 'Tree & CO₂ Analysis') {
      const trees = parseFloat(inputValues.trees) || 0;
      const area = parseFloat(inputValues.area) || 1;
      const density = trees / area;
      if (density > 100) {
        status = '🌳 Excellent Carbon Sequestration';
        message = `High tree density (${density.toFixed(1)} trees/sq km).`;
        recommendation = 'Your area is a strong carbon sink. Maintain green cover.';
      } else if (density > 50) {
        status = '👍 Good Coverage';
        message = `Moderate tree density (${density.toFixed(1)} trees/sq km).`;
        recommendation = 'Consider planting more native species.';
      } else {
        status = '⚠️ Low Coverage';
        message = `Low tree density (${density.toFixed(1)} trees/sq km).`;
        recommendation = 'Initiate a tree plantation drive in your area.';
      }
    }

    // 3. FLOOD RISK
    else if (activeModule === 'Flood Risk') {
      const riverLevel = parseFloat(inputValues.riverLevel) || 0;
      const elevation = parseFloat(inputValues.elevation) || 10;
      const riskFactor = riverLevel / elevation;
      if (riskFactor > 0.8) {
        status = '🚨 Critical Flood Risk';
        message = `River level (${riverLevel}m) dangerously high relative to elevation (${elevation}m).`;
        recommendation = 'Immediate evacuation and flood barrier deployment needed.';
      } else if (riskFactor > 0.5) {
        status = '🟡 Moderate Flood Risk';
        message = `River level (${riverLevel}m) is rising. Stay alert.`;
        recommendation = 'Keep monitoring water levels and have an emergency kit ready.';
      } else {
        status = '✅ Safe';
        message = `River levels (${riverLevel}m) are currently safe.`;
        recommendation = 'No flood risk at the moment.';
      }
    }

    // 4. WATER DEMAND FORECAST
    else if (activeModule === 'Water Demand Forecast') {
      const population = parseFloat(inputValues.population) || 0;
      const dailyUsage = parseFloat(inputValues.dailyUsage) || 150;
      const growthRate = parseFloat(inputValues.growthRate) || 2.5;
      const years = parseFloat(inputValues.years) || 10;
      const futurePop = population * Math.pow(1 + (growthRate/100), years);
      const futureDemand = (futurePop * dailyUsage * 365) / 1000000; // in Million Liters/year
      status = '📊 Forecast Complete';
      message = `In ${years} years, your population will be ~${Math.round(futurePop)}.`;
      recommendation = `Annual water demand will reach ${futureDemand.toFixed(2)} Million Liters. Upgrade infrastructure now.`;
    }

    // 5. POLLUTION PREDICTION
    else if (activeModule === 'Pollution Prediction') {
      const traffic = parseFloat(inputValues.traffic) || 0;
      const industry = (inputValues.industry || 'Medium').toLowerCase();
      let industryFactor = 0;
      if (industry === 'high') industryFactor = 30;
      else if (industry === 'medium') industryFactor = 20;
      else industryFactor = 10;
      const pollutionScore = traffic + industryFactor;
      if (pollutionScore > 100) {
        status = '☁️ High Pollution';
        message = `Pollution index is critical (${pollutionScore}).`;
        recommendation = 'Wear masks outdoors and limit physical activity.';
      } else if (pollutionScore > 60) {
        status = '🟡 Moderate Pollution';
        message = `Pollution index is moderate (${pollutionScore}).`;
        recommendation = 'Reduce outdoor exposure during peak traffic hours.';
      } else {
        status = '🍃 Clean Air';
        message = `Pollution index is low (${pollutionScore}).`;
        recommendation = 'Air quality is good. Enjoy the outdoors!';
      }
    }

    // 6. GROUNDWATER ESTIMATION
    else if (activeModule === 'Groundwater Estimation') {
      const depth = parseFloat(inputValues.depth) || 0;
      const table = parseFloat(inputValues.waterTable) || 0;
      const recharge = parseFloat(inputValues.recharge) || 0;
      const safetyMargin = depth - table;
      if (safetyMargin < 5) {
        status = '🚨 Critical Depletion';
        message = `Water table only ${safetyMargin}m above the well bottom.`;
        recommendation = 'Pump less water and increase recharge pits.';
      } else {
        status = '💧 Healthy Levels';
        message = `Water table is stable (${safetyMargin}m above bottom).`;
        recommendation = 'Maintain regular monitoring and sustainable usage.';
      }
    }

    // 7. Default for others (Placeholder logic)
    else {
      status = '✅ Analysis Complete';
      message = `The ${activeModule} analysis has been successfully run.`;
      recommendation = 'Thank you for using EcoHydra Smart Modules.';
    }

    setResult({ status, message, recommendation });
  };

  return (
    <div className="dashboard-layout smart-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area smart-page">
          <div className="smart-header">
            <div className="smart-title">
              <div className="smart-logo">⚡</div>
              <div>
                <h1>Smart Modules</h1>
                <p>Advanced environmental analysis tools</p>
              </div>
            </div>
          </div>
          <div className="modules-grid">
            {modules.map((mod) => (
              <div 
                key={mod.id} 
                className={`module-card ${activeModule === mod.name ? 'active' : ''}`}
                onClick={() => {
                  setActiveModule(mod.name);
                  setResult(null);
                  setInputValues({});
                }}
              >
                <div className="mod-icon">{mod.icon}</div>
                <div className="mod-content">
                  <h3>{mod.name}</h3>
                  <p>{mod.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="analysis-layout">
            <div className="input-container">
              <div className="input-header">
                <span className="input-icon">{currentModule.icon}</span>
                <h2>{activeModule} — Input</h2>
              </div>
              <form onSubmit={handleRunAnalysis} className="smart-form">
                {currentModule.inputs.map((input, index) => (
                  <div key={index} className="form-group">
                    <label>{input.label}</label>
                    {input.type === 'select' ? (
                      <select name={input.key} onChange={handleInputChange} required>
                        <option value="">Select a topic</option>
                        <option value="Water Conservation">Water Conservation</option>
                        <option value="Water Quality">Water Quality</option>
                        <option value="Pollution">Pollution</option>
                        <option value="Climate Change">Climate Change</option>
                      </select>
                    ) : (
                      <input 
                        type={input.type} 
                        name={input.key}
                        placeholder={input.placeholder} 
                        onChange={handleInputChange}
                        required 
                      />
                    )}
                  </div>
                ))}
                <button type="submit" className="run-btn">⚡ Run Analysis</button>
              </form>
            </div>
            <div className="result-container">
              <h3>Analysis Result</h3>
              {result ? (
                <div className="result-card">
                  <div className="result-alert">
                    <span className="alert-icon">📊</span>
                    <div>
                      <h4>{result.status}</h4>
                      <p>{result.message}</p>
                      <p style={{marginTop: '10px', color: '#80cbc4', fontSize: '0.9rem'}}>
                        <strong>💡 Recommendation:</strong> {result.recommendation}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="result-placeholder">
                  <span className="placeholder-icon">📊</span>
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

export default SmartModules;