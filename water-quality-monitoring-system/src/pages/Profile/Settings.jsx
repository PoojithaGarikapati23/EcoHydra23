// src/pages/Profile/Settings.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './Settings.css';

const Settings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Appearance');

  // State for Appearance
  const [theme, setTheme] = useState('Light');
  const [accentColor, setAccentColor] = useState('Teal');
  const [layout, setLayout] = useState('WQ Prediction');
  const [compactMode, setCompactMode] = useState(false);

  // State for Preferences
  const [defaultLocation, setDefaultLocation] = useState('guntur');
  const [measurementUnits, setMeasurementUnits] = useState('Metric (mg/L, °C, km)');
  const [language, setLanguage] = useState('English');
  const [refreshInterval, setRefreshInterval] = useState('Every 30 seconds');
  const [exportFormat, setExportFormat] = useState('PDF (formatted)');

  // State for Privacy
  const [profileVisibility, setProfileVisibility] = useState('Private — Only me');
  const [dataSharing, setDataSharing] = useState(false);
  const [activityTracking, setActivityTracking] = useState(true);

  // 🟢 NEW: Function to apply the theme & accent color dynamically
  useEffect(() => {
    const root = document.documentElement;

    // 1. Apply Theme (Dark / Light)
    if (theme === 'Dark') {
      root.style.setProperty('--bg-primary', '#031714');
      root.style.setProperty('--bg-secondary', '#0a2a25');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#80cbc4');
      root.style.setProperty('--border-color', '#1a3a35');
    } else if (theme === 'Light') {
      root.style.setProperty('--bg-primary', '#f8f9fa');
      root.style.setProperty('--bg-secondary', '#ffffff');
      root.style.setProperty('--text-primary', '#1a1a2e');
      root.style.setProperty('--text-secondary', '#6c757d');
      root.style.setProperty('--border-color', '#eef2f6');
    } else if (theme === 'Auto') {
      // Auto mode: Checks user's system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        root.style.setProperty('--bg-primary', '#031714');
        root.style.setProperty('--bg-secondary', '#0a2a25');
        root.style.setProperty('--text-primary', '#ffffff');
        root.style.setProperty('--text-secondary', '#80cbc4');
        root.style.setProperty('--border-color', '#1a3a35');
      } else {
        root.style.setProperty('--bg-primary', '#f8f9fa');
        root.style.setProperty('--bg-secondary', '#ffffff');
        root.style.setProperty('--text-primary', '#1a1a2e');
        root.style.setProperty('--text-secondary', '#6c757d');
        root.style.setProperty('--border-color', '#eef2f6');
      }
    }

    // 2. Apply Accent Color
    let accentHex = '#00bfa5'; // Default Teal
    if (accentColor === 'Emerald') accentHex = '#2ecc71';
    if (accentColor === 'Teal') accentHex = '#00bfa5';
    if (accentColor === 'Cyan') accentHex = '#00bcd4';
    if (accentColor === 'Amber') accentHex = '#ffb300';
    if (accentColor === 'Violet') accentHex = '#9b59b6';

    root.style.setProperty('--accent-color', accentHex);
  }, [theme, accentColor]);

  // Handle Save
  const handleSaveAll = () => {
    alert('✅ All settings saved successfully!');
  };

  const handleResetPassword = () => {
    navigate('/forgot-password');
  };

  const handleExportData = () => {
    const data = {
      user: 'Cherukuri Meghana Sai',
      settings: {
        appearance: { theme, accentColor, layout, compactMode },
        preferences: { defaultLocation, measurementUnits, language, refreshInterval, exportFormat },
        privacy: { profileVisibility, dataSharing, activityTracking }
      },
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SmartWater_Data_Backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteAccount = () => {
    if (window.confirm("⚠️ Are you sure you want to permanently delete your account and all data? This action cannot be undone!")) {
      alert("Account deletion request submitted. You will be logged out.");
      navigate('/login');
    }
  };

  // Tab Content Renderer
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Appearance':
        return (
          <div className="settings-section">
            <div className="setting-group">
              <h4>THEME</h4>
              <div className="theme-options">
                <div className={`theme-card ${theme === 'Dark' ? 'active' : ''}`} onClick={() => setTheme('Dark')}>
                  <span className="theme-icon">🌙</span>
                  <span>Dark</span>
                </div>
                <div className={`theme-card ${theme === 'Light' ? 'active' : ''}`} onClick={() => setTheme('Light')}>
                  <span className="theme-icon">☀️</span>
                  <span>Light</span>
                </div>
                <div className={`theme-card ${theme === 'Auto' ? 'active' : ''}`} onClick={() => setTheme('Auto')}>
                  <span className="theme-icon">🖥</span>
                  <span>Auto</span>
                </div>
              </div>
            </div>

            <div className="setting-group">
              <h4>🎨 Accent Color</h4>
              <div className="color-options">
                {['Emerald', 'Teal', 'Cyan', 'Amber', 'Violet'].map((color) => (
                  <div 
                    key={color} 
                    className={`color-card ${accentColor === color ? 'active' : ''}`}
                    onClick={() => setAccentColor(color)}
                  >
                    <div className={`color-dot ${color.toLowerCase()}`}></div>
                    <span>{color}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="setting-group">
              <h4>📋 Dashboard Layout</h4>
              <select className="settings-select" value={layout} onChange={(e) => setLayout(e.target.value)}>
                <option>WQ Prediction</option>
                <option>Weather Monitoring</option>
                <option>GIS Dashboard</option>
              </select>
            </div>

            <div className="setting-group setting-row">
              <div className="setting-info">
                <h4>👁 Compact Mode</h4>
                <p>Reduce spacing and card sizes for more content</p>
              </div>
              <label className="toggle-switch-set">
                <input type="checkbox" checked={compactMode} onChange={() => setCompactMode(!compactMode)} />
                <span className="slider-set round"></span>
              </label>
            </div>
          </div>
        );

      case 'Preferences':
        return (
          <div className="settings-section">
            <div className="setting-group">
              <h4>📍 Default Location</h4>
              <input 
                type="text" 
                className="settings-input" 
                value={defaultLocation} 
                onChange={(e) => setDefaultLocation(e.target.value)} 
              />
              <p className="setting-hint">This location will be used as default for weather and water quality data.</p>
            </div>

            <div className="setting-group">
              <h4>⚖️ Measurement Units</h4>
              <select className="settings-select" value={measurementUnits} onChange={(e) => setMeasurementUnits(e.target.value)}>
                <option>Metric (mg/L, °C, km)</option>
                <option>Imperial (mg/L, °F, miles)</option>
              </select>
            </div>

            <div className="setting-group">
              <h4>🌐 Language</h4>
              <select className="settings-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option>English</option>
                <option>Telugu</option>
                <option>Hindi</option>
              </select>
            </div>

            <div className="setting-group">
              <h4>⏱ Auto-Refresh Interval</h4>
              <select className="settings-select" value={refreshInterval} onChange={(e) => setRefreshInterval(e.target.value)}>
                <option>Every 30 seconds</option>
                <option>Every 1 minute</option>
                <option>Every 5 minutes</option>
              </select>
              <p className="setting-hint">How often dashboard data refreshes automatically.</p>
            </div>

            <div className="setting-group">
              <h4>📥 Data Export Format</h4>
              <select className="settings-select" value={exportFormat} onChange={(e) => setExportFormat(e.target.value)}>
                <option>PDF (formatted)</option>
                <option>CSV (Excel)</option>
                <option>Both formats</option>
              </select>
            </div>
          </div>
        );

      case 'Privacy':
        return (
          <div className="settings-section">
            <div className="setting-group">
              <h4>PRIVACY</h4>
              <div className="setting-subgroup">
                <h4>👤 Profile Visibility</h4>
                <select className="settings-select" value={profileVisibility} onChange={(e) => setProfileVisibility(e.target.value)}>
                  <option>Private — Only me</option>
                  <option>Public — Everyone</option>
                  <option>Friends only</option>
                </select>
              </div>

              <div className="setting-row">
                <div className="setting-info">
                  <h4>🔒 Data Sharing Consent</h4>
                  <p>Share anonymized data for research and analysis</p>
                </div>
                <label className="toggle-switch-set">
                  <input type="checkbox" checked={dataSharing} onChange={() => setDataSharing(!dataSharing)} />
                  <span className="slider-set round"></span>
                </label>
              </div>

              <div className="setting-row">
                <div className="setting-info">
                  <h4>📈 Activity Tracking</h4>
                  <p>Log my actions in the Activity Log</p>
                </div>
                <label className="toggle-switch-set">
                  <input type="checkbox" checked={activityTracking} onChange={() => setActivityTracking(!activityTracking)} />
                  <span className="slider-set round"></span>
                </label>
              </div>
            </div>

            <div className="setting-group">
              <h4>SECURITY</h4>
              <div className="setting-row-action">
                <div className="setting-info">
                  <h4>🔑 Change Password</h4>
                  <p>Reset your account password</p>
                </div>
                <button className="settings-btn-small" onClick={handleResetPassword}>Reset</button>
              </div>

              <div className="setting-row-action">
                <div className="setting-info">
                  <h4>🔐 Two-Factor Authentication</h4>
                  <p>Add an extra layer of security</p>
                </div>
                <span className={`status-badge ${false ? 'active' : 'inactive'}`}>
                  Not configured
                </span>
              </div>
            </div>

            <div className="setting-group">
              <h4>DATA MANAGEMENT</h4>
              <div className="setting-row-action">
                <div className="setting-info">
                  <h4>📥 Export My Data</h4>
                  <p>Download all your preferences and activity</p>
                </div>
                <button className="settings-btn-small" onClick={handleExportData}>Export</button>
              </div>

              <div className="setting-row-action danger-zone">
                <div className="setting-info">
                  <h4>🗑 Delete Account</h4>
                  <p>Permanently remove your account and data</p>
                </div>
                <button className="settings-btn-small danger-btn" onClick={handleDeleteAccount}>Delete</button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <div className="content-area settings-page">
          
          {/* Header */}
          <div className="settings-header">
            <div className="settings-title">
              <span className="settings-icon">⚙️</span>
              <div>
                <h1>Settings</h1>
                <p>Manage your appearance, preferences, and privacy</p>
              </div>
            </div>
          </div>

          {/* Tabs - Only 3 buttons now */}
          <div className="settings-tabs">
            {['Appearance', 'Preferences', 'Privacy'].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'Appearance' && '🎨 '}
                {tab === 'Preferences' && '⚙️ '}
                {tab === 'Privacy' && '🔒 '}
                {tab}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="settings-content">
            {renderTabContent()}
          </div>

          {/* Save Button */}
          <div className="settings-save-container">
            <button className="settings-save-btn" onClick={handleSaveAll}>
              💾 Save All Settings
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;