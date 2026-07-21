// src/components/AdminSidebar/AdminSidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import WaterNatureIcon from '../../assets/icons/WaterNatureIcon'; // ✅ IMPORT THE ICON
import './AdminSidebar.css';

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/admin-dashboard', icon: '🛡️', label: 'Admin Panel' },
    { path: '/admin-dashboard/users', icon: '👤', label: 'Manage Users' },
    { path: '/admin-dashboard/analytics', icon: '📈', label: 'Analytics' },
    { path: '/admin-dashboard/manage-alerts', icon: '🔔', label: 'Manage Alerts' },
    { path: '/admin-dashboard/manage-reports', icon: '📄', label: 'Manage Reports' },
    { path: '/admin-dashboard/feedback', icon: '💬', label: 'Feedback' },
    { path: '/admin-dashboard/settings', icon: '⚙️', label: 'Settings' },
     { path: '/admin-dashboard/profile', icon: '👤', label: 'Profile' },
  ];

  const logoutItem = { path: '/login', icon: '🚪', label: 'Logout' };

  return (
    <div className="admin-sidebar">
      <div className="admin-sidebar-logo">
        {/* ✅ REPLACED THE EMOJI WITH THE CUSTOM ICON */}
        <div className="admin-logo-icon-wrapper">
          <WaterNatureIcon width={40} height={40} />
        </div>
        <h2>EcoHydra</h2>
      </div>

      <ul className="admin-sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link 
              to={item.path} 
              className={location.pathname === item.path ? 'admin-active' : ''}
            >
              <span className="admin-icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="admin-sidebar-footer">
        <Link to={logoutItem.path} className="admin-logout-btn">
          <span className="admin-icon">{logoutItem.icon}</span>
          <span>{logoutItem.label}</span>
        </Link>
      </div>
    </div>
  );
};

export default AdminSidebar;