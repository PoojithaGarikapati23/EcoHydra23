// src/pages/Notifications/Notifications.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './Notifications.css';

const Notifications = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  // Mock Data for Alerts with different icons
  const [alertsData, setAlertsData] = useState([
    {
      id: 1,
      type: 'critical', // 🚨
      title: 'High Turbidity Alert',
      description: 'Turbidity levels at Musi River have exceeded safe limits (45 NTU). Immediate water treatment required.',
      level: 'High',
      category: 'Water Quality',
      time: '10 mins ago',
      unread: true
    },
    {
      id: 2,
      type: 'warning', // ⚠️
      title: 'Heavy Rainfall Warning',
      description: 'Heavy rainfall expected in Hyderabad region. Risk of flooding in low-lying areas near water bodies.',
      level: 'Medium',
      category: 'Weather',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 3,
      type: 'critical', // 🚨
      title: 'Groundwater Level Critical',
      description: 'Groundwater levels in Secunderabad have dropped to critical levels. Recharge measures needed.',
      level: 'High',
      category: 'Groundwater',
      time: '5 hours ago',
      unread: false
    },
    {
      id: 4,
      type: 'info', // ℹ️
      title: 'System Maintenance',
      description: 'Scheduled maintenance on October 15th from 2 AM to 4 AM. Downtime expected.',
      level: 'Low',
      category: 'System',
      time: '1 day ago',
      unread: false
    },
    {
      id: 5,
      type: 'warning', // ⚠️
      title: 'Pipe Leak Detected',
      description: 'Potential pipeline leak detected in zone 4. Estimated water loss: 2000 liters/day.',
      level: 'Medium',
      category: 'Pipe Leak',
      time: '2 days ago',
      unread: false
    }
  ]);

  // 🟢 Search & Filter Logic
  const filterPills = ['All', 'Unread', 'Water Quality', 'Weather', 'Flood Risk', 'Pollution', 'Pipe Leak', 'Groundwater', 'System'];
  
  let filteredAlerts = alertsData;

  // Step 1: Apply Filter Pills
  if (activeFilter !== 'All') {
    if (activeFilter === 'Unread') {
      filteredAlerts = filteredAlerts.filter(alert => alert.unread);
    } else {
      filteredAlerts = filteredAlerts.filter(alert => alert.category === activeFilter);
    }
  }

  // Step 2: Apply Search Query
  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase();
    filteredAlerts = filteredAlerts.filter(alert => 
      alert.title.toLowerCase().includes(query) ||
      alert.description.toLowerCase().includes(query) ||
      alert.category.toLowerCase().includes(query)
    );
  }

  // 🟢 Handle Mark All As Read
  const handleMarkAllRead = () => {
    setAlertsData(alertsData.map(alert => ({ ...alert, unread: false })));
    setSelectedIds([]);
  };

  // 🟢 Handle Mark Selected As Read
  const handleMarkSelectedRead = () => {
    setAlertsData(alertsData.map(alert => 
      selectedIds.includes(alert.id) ? { ...alert, unread: false } : alert
    ));
    setSelectedIds([]);
  };

  // 🟢 Handle Delete Alert
  const handleDeleteAlert = (id) => {
    setAlertsData(alertsData.filter(alert => alert.id !== id));
    setSelectedIds(selectedIds.filter(item => item !== id));
  };

  // 🟢 Handle Delete All
  const handleDeleteAll = () => {
    if (window.confirm("Are you sure you want to delete ALL notifications?")) {
      setAlertsData([]);
      setSelectedIds([]);
    }
  };

  // 🟢 Toggle Selected Checkbox
  const toggleSelected = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Calculate counts
  const unreadCount = alertsData.filter(alert => alert.unread).length;
  const totalCount = alertsData.length;

  // Icon mapping based on type
  const getIcon = (type) => {
    if (type === 'critical') return '🚨';
    if (type === 'warning') return '⚠️';
    if (type === 'info') return 'ℹ️';
    return '📌';
  };

  return (
    <div className="dashboard-layout notifications-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <div className="content-area notifications-page">
          
          {/* Header */}
          <div className="notifications-header">
            <div className="notif-title">
              <div className="notif-logo">🔔</div>
              <div>
                <h1>Notifications & Alerts</h1>
                <p>{unreadCount} unread • {totalCount} total</p>
              </div>
            </div>
            <div className="notif-actions">
              <button className="settings-btn" onClick={() => setShowSettings(true)}>⚙️ Settings</button>
              <button 
                className="mark-all-btn" 
                onClick={handleMarkAllRead}
                disabled={unreadCount === 0}
              >
                ✓ Mark All Read
              </button>
            </div>
          </div>

          {/* 🟢 Search Bar & Action Toolbar */}
          <div className="notif-toolbar">
            <div className="notif-search-box">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                placeholder="Search notifications..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="toolbar-actions">
              <button 
                className="toolbar-btn" 
                onClick={handleMarkSelectedRead}
                disabled={selectedIds.length === 0}
              >
                ✓ Mark Read
              </button>
              <button 
                className="toolbar-btn delete-all-btn" 
                onClick={handleDeleteAll}
              >
                🗑 Delete All
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="filter-pills-notif">
            {filterPills.map((pill) => (
              <button 
                key={pill}
                className={`pill-notif ${activeFilter === pill ? 'active' : ''}`}
                onClick={() => setActiveFilter(pill)}
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Alerts List */}
          <div className="alerts-list-notif">
            {filteredAlerts.length > 0 ? (
              filteredAlerts.map((alert) => (
                <div key={alert.id} className={`alert-card ${alert.type}`}>
                  
                  {/* 🟢 Checkbox for Selection */}
                  <div className="alert-checkbox">
                    <input 
                      type="checkbox" 
                      checked={selectedIds.includes(alert.id)}
                      onChange={() => toggleSelected(alert.id)}
                    />
                  </div>

                  {/* Delete Button */}
                  <button 
                    className="alert-delete-btn" 
                    onClick={() => handleDeleteAlert(alert.id)}
                  >
                    🗑
                  </button>

                  <div className="alert-content">
                    {/* Icon */}
                    <div className="alert-icon-wrapper">
                      <span className={`alert-icon ${alert.type}`}>
                        {getIcon(alert.type)}
                      </span>
                    </div>

                    {/* Text Content */}
                    <div className="alert-text">
                      <h3 className="alert-title">{alert.title}</h3>
                      <p className="alert-desc">{alert.description}</p>
                      
                      <div className="alert-meta">
                        <span className={`level-tag ${alert.level.toLowerCase()}`}>
                          {alert.level}
                        </span>
                        <span className="category-tag">
                          {alert.category}
                        </span>
                        <span className="alert-time">
                          {alert.time}
                        </span>
                        {alert.unread && <span className="unread-dot"></span>}
                      </div>
                    </div>
                  </div>

                </div>
              ))
            ) : (
              <div className="no-alerts-msg">
                <span>🎉</span>
                <p>No {activeFilter !== 'All' ? activeFilter : ''} alerts to show.</p>
              </div>
            )}
          </div>

          {/* 🟢 Notification Settings Modal */}
          {showSettings && (
            <div className="modal-overlay-notif" onClick={() => setShowSettings(false)}>
              <div className="modal-content-notif" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header-notif">
                  <h3>🔔 Notification Settings</h3>
                  <button className="modal-close-notif" onClick={() => setShowSettings(false)}>✕</button>
                </div>
                <div className="modal-body-notif">
                  <div className="setting-row-notif">
                    <label>Enable Email Alerts</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="setting-row-notif">
                    <label>Enable SMS Alerts</label>
                    <input type="checkbox" />
                  </div>
                  <div className="setting-row-notif">
                    <label>Push Notifications</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="setting-row-notif">
                    <label>Silent Mode (10 PM - 6 AM)</label>
                    <input type="checkbox" />
                  </div>
                </div>
                <div className="modal-footer-notif">
                  <button className="save-settings-btn" onClick={() => setShowSettings(false)}>Save Settings</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Notifications;