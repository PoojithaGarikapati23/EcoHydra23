// src/pages/Admin/ManageAlerts.jsx
import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar';
import './ManageAlerts.css';

const ManageAlerts = () => {
  // State for creating an alert
  const [isCreating, setIsCreating] = useState(false);
  const [newAlert, setNewAlert] = useState({
    title: '',
    location: '',
    message: '',
    category: 'Water Quality',
    severity: 'Medium',
    delivery: 'In-App'
  });

  // Mock Data for Alerts List
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: 'High Turbidity Alert',
      message: 'Turbidity levels at Musi River have exceeded safe limits (45 NTU). Immediate water treatment required.',
      location: 'Musi River',
      severity: 'High',
      category: 'Water Quality',
      delivery: 'In-App',
      time: '5 mins ago'
    },
    {
      id: 2,
      title: 'Heavy Rainfall Warning',
      message: 'Heavy rainfall expected in Hyderabad region. Risk of flooding in low-lying areas near water bodies.',
      location: 'Hyderabad',
      severity: 'Medium',
      category: 'Weather',
      delivery: 'Email',
      time: '2 hours ago'
    },
    {
      id: 3,
      title: 'Groundwater Level Critical',
      message: 'Groundwater levels in Secunderabad have dropped to critical levels. Recharge measures needed.',
      location: 'Secunderabad',
      severity: 'High',
      category: 'Groundwater',
      delivery: 'SMS',
      time: '5 hours ago'
    },
    {
      id: 4,
      title: 'Coliform Contamination',
      message: 'Coliform count at Mir Alam tank is 320 MPN/100mL, above safe threshold of 100 MPN/100mL.',
      location: 'Mir Alam Tank',
      severity: 'Critical',
      category: 'Pollution',
      delivery: 'In-App',
      time: '1 day ago'
    },
    {
      id: 5,
      title: 'Pipe Leak Detected',
      message: 'Potential pipeline leak detected in zone 4. Estimated water loss: 2000 liters/day.',
      location: 'Zone 4, Hyderabad',
      severity: 'Medium',
      category: 'Pipe Leak',
      delivery: 'In-App',
      time: '2 days ago'
    }
  ]);

  // 🟢 Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewAlert({ ...newAlert, [name]: value });
  };

  // 🟢 Handle Send Alert (Create)
  const handleSendAlert = (e) => {
    e.preventDefault();
    const newEntry = {
      id: alerts.length + 1,
      ...newAlert,
      time: 'Just now'
    };
    setAlerts([newEntry, ...alerts]);
    setIsCreating(false);
    setNewAlert({
      title: '', location: '', message: '', category: 'Water Quality', severity: 'Medium', delivery: 'In-App'
    });
  };

  // 🟢 Handle Delete Alert
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this alert?")) {
      setAlerts(alerts.filter(alert => alert.id !== id));
    }
  };

  // 🟢 Cancel Create Mode
  const handleCancel = () => {
    setIsCreating(false);
    setNewAlert({
      title: '', location: '', message: '', category: 'Water Quality', severity: 'Medium', delivery: 'In-App'
    });
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main-content">
        {/* Admin Navbar */}
        <div className="admin-navbar">
          <h2>Manage Alerts</h2>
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

        <div className="manage-alerts-content">
          
          {/* Header Section */}
          <div className="ma-header">
            <div className="ma-header-left">
              <div className="ma-icon-box">🔔</div>
              <div>
                <h3>Manage Alerts</h3>
                <p>{alerts.length} total alerts</p>
              </div>
            </div>
            {!isCreating && (
              <button className="ma-add-btn" onClick={() => setIsCreating(true)}>
                + Send Alert
              </button>
            )}
          </div>

          {/* 🟢 Create Alert Form (Toggles on/off) */}
          {isCreating && (
            <div className="ma-create-container">
              <div className="ma-form-header">
                <div className="ma-form-title">
                  <span className="ma-form-icon">🔔</span>
                  <h4>Create New Alert</h4>
                </div>
                <button className="ma-cancel-btn" onClick={handleCancel}>
                  ✕ Cancel
                </button>
              </div>
              <form onSubmit={handleSendAlert} className="ma-form-grid">
                <div className="ma-form-row">
                  <div className="ma-form-group">
                    <input 
                      type="text" 
                      name="title" 
                      placeholder="Alert Title" 
                      value={newAlert.title} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                  <div className="ma-form-group">
                    <input 
                      type="text" 
                      name="location" 
                      placeholder="Location" 
                      value={newAlert.location} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                </div>
                <div className="ma-form-group">
                  <textarea 
                    name="message" 
                    rows="3" 
                    placeholder="Alert message..." 
                    value={newAlert.message} 
                    onChange={handleChange} 
                    required
                  ></textarea>
                </div>
                <div className="ma-form-row">
                  <div className="ma-form-group">
                    <select name="category" value={newAlert.category} onChange={handleChange}>
                      <option value="Water Quality">Water Quality</option>
                      <option value="Weather">Weather</option>
                      <option value="Groundwater">Groundwater</option>
                      <option value="Pollution">Pollution</option>
                      <option value="Pipe Leak">Pipe Leak</option>
                      <option value="System">System</option>
                    </select>
                  </div>
                  <div className="ma-form-group">
                    <select name="severity" value={newAlert.severity} onChange={handleChange}>
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div className="ma-form-group">
                    <select name="delivery" value={newAlert.delivery} onChange={handleChange}>
                      <option value="In-App">In-App</option>
                      <option value="Email">Email</option>
                      <option value="SMS">SMS</option>
                    </select>
                  </div>
                </div>
                <div className="ma-form-actions">
                  <button type="submit" className="ma-send-btn">✈️ Send Alert</button>
                </div>
              </form>
            </div>
          )}

          {/* 🟢 Alerts List */}
          <div className="ma-list-container">
            {alerts.map((alert) => (
              <div key={alert.id} className="ma-alert-card">
                <div className="ma-card-top">
                  <h4 className="ma-alert-title">{alert.title}</h4>
                  <button className="ma-delete-btn" onClick={() => handleDelete(alert.id)}>
                    🗑️
                  </button>
                </div>
                <div className="ma-card-meta">
                  <span className={`ma-severity ${alert.severity.toLowerCase()}`}>
                    {alert.severity}
                  </span>
                  <span className="ma-category">{alert.category}</span>
                  <span className="ma-delivery">{alert.delivery}</span>
                </div>
                <p className="ma-alert-desc">{alert.message}</p>
                <div className="ma-alert-footer">
                  <span className="ma-location">📍 {alert.location}</span>
                  <span className="ma-time">{alert.time}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ManageAlerts;