// src/components/Sidebar/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import WaterNatureIcon from '../../assets/icons/WaterNatureIcon';
import './Sidebar.css'; // <--- 🟢 THIS LINE RESTORES YOUR STYLING!

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/dashboard/prediction', icon: '💧', label: 'Water Prediction' },
    
    // ✅ NEW: Added Prediction History right under Water Prediction
    { path: '/dashboard/prediction/history', icon: '📜', label: 'Prediction History' },
    
    { path: '/dashboard/weather', icon: '🌦', label: 'Weather Monitoring' },
    { path: '/dashboard/gis', icon: '🗺', label: 'GIS Dashboard' },
    { path: '/dashboard/smart-modules', icon: '🌱', label: 'Smart Modules' },
    { path: '/dashboard/reports', icon: '📊', label: 'Reports & Analytics' },
    { path: '/dashboard/notifications', icon: '🔔', label: 'Notifications & Alerts' },
    { path: '/dashboard/feedback', icon: '💬', label: 'Feedback' },
    { path: '/dashboard/profile', icon: '👤', label: 'Profile' },
    { path: '/dashboard/settings', icon: '⚙', label: 'Settings' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <WaterNatureIcon width={40} height={40} />
        <h2>EcoHydra</h2>
      </div>

      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link 
              to={item.path} 
              className={location.pathname === item.path ? 'active' : ''}
            >
              <span className="icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <Link to="/login">
          <span className="icon">🚪</span>
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;