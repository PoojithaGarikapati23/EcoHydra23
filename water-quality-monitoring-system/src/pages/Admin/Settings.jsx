// src/pages/Admin/Settings.jsx
import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar';
import './Settings.css';

const AdminSettings = () => {
  // 🟢 State for WQI Thresholds
  const [safeThreshold, setSafeThreshold] = useState(80);
  const [moderateThreshold, setModerateThreshold] = useState(50);
  const [unsafeThreshold, setUnsafeThreshold] = useState(25);

  // 🟢 State for ML Configuration
  const [selectedModel, setSelectedModel] = useState('Ensemble (All Models)');
  const [monitoringInterval, setMonitoringInterval] = useState(30);

  // 🟢 State for Notification Settings
  const [autoAlert, setAutoAlert] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);

  // 🟢 Handle Save Settings
  const handleSave = (e) => {
    e.preventDefault();
    alert(`✅ Settings Saved!\n\nModel: ${selectedModel}\nMonitoring Interval: ${monitoringInterval} min\nSafe: ≥${safeThreshold} | Moderate: ${moderateThreshold}-${safeThreshold} | Unsafe: <${unsafeThreshold}`);
  };

  // Available ML Models
  const mlModels = [
    'Ensemble (All Models)',
    'LSTM (Long Short-Term Memory)',
    'XGBoost',
    'Random Forest (RF)'
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main-content">
        {/* Admin Navbar */}
        <div className="admin-navbar">
          <h2>System Settings</h2>
          <div className="admin-nav-right">
            <div className="admin-search-box">
              <span>🔍</span>
              <input type="text" placeholder="Search..." />
            </div>
            <span className="admin-bell">🔔</span>
            <div className="admin-profile">
              <div className="admin-avatar">👤</div>
              <span>Haritha Ch</span>
            </div>
          </div>
        </div>

        <div className="admin-settings-content">
          
          {/* Header Section */}
          <div className="as-header">
            <div className="as-header-left">
              <div className="as-icon-box">⚙️</div>
              <div>
                <h3>System Settings</h3>
                <p>Configure system parameters</p>
              </div>
            </div>
          </div>

          {/* Main Settings Form */}
          <form onSubmit={handleSave} className="as-form-container">
            
            {/* 1. WQI Thresholds */}
            <div className="as-section">
              <div className="as-section-title">
                <span className="as-section-icon">📊</span>
                <h4>WQI Thresholds</h4>
              </div>
              <div className="as-row">
                <div className="as-group">
                  <label>Safe (≥)</label>
                  <input 
                    type="number" 
                    value={safeThreshold} 
                    onChange={(e) => setSafeThreshold(e.target.value)} 
                  />
                </div>
                <div className="as-group">
                  <label>Moderate (≥)</label>
                  <input 
                    type="number" 
                    value={moderateThreshold} 
                    onChange={(e) => setModerateThreshold(e.target.value)} 
                  />
                </div>
                <div className="as-group">
                  <label>Unsafe (≥)</label>
                  <input 
                    type="number" 
                    value={unsafeThreshold} 
                    onChange={(e) => setUnsafeThreshold(e.target.value)} 
                  />
                </div>
              </div>
            </div>

            {/* 2. ML Configuration (Updated with your models) */}
            <div className="as-section">
              <div className="as-section-title">
                <span className="as-section-icon">🤖</span>
                <h4>ML Configuration</h4>
              </div>
              <div className="as-row">
                <div className="as-group">
                  <label>Default Model</label>
                  <select 
                    value={selectedModel} 
                    onChange={(e) => setSelectedModel(e.target.value)}
                  >
                    {mlModels.map((model) => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                </div>
                <div className="as-group">
                  <label>Monitoring Interval (min)</label>
                  <input 
                    type="number" 
                    value={monitoringInterval} 
                    onChange={(e) => setMonitoringInterval(e.target.value)} 
                  />
                </div>
              </div>
            </div>

            {/* 3. Notification Settings */}
            <div className="as-section">
              <div className="as-section-title">
                <span className="as-section-icon">🔔</span>
                <h4>Notification Settings</h4>
              </div>
              
              <div className="as-toggle-row">
                <span>Automatic Alert Generation</span>
                <label className="as-switch">
                  <input type="checkbox" checked={autoAlert} onChange={() => setAutoAlert(!autoAlert)} />
                  <span className="as-slider round"></span>
                </label>
              </div>

              <div className="as-toggle-row">
                <span>Email Notifications</span>
                <label className="as-switch">
                  <input type="checkbox" checked={emailNotif} onChange={() => setEmailNotif(!emailNotif)} />
                  <span className="as-slider round"></span>
                </label>
              </div>

              <div className="as-toggle-row">
                <span>SMS Notifications</span>
                <label className="as-switch">
                  <input type="checkbox" checked={smsNotif} onChange={() => setSmsNotif(!smsNotif)} />
                  <span className="as-slider round"></span>
                </label>
              </div>
            </div>

            {/* Save Button */}
            <button type="submit" className="as-save-btn">💾 Save Settings</button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default AdminSettings;