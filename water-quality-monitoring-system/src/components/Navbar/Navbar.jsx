// src/components/Navbar/Navbar.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // 🟢 Added useLocation
import './Navbar.css'; 

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const navigate = useNavigate();
  const location = useLocation(); // 🟢 Hook to detect which page we are on
  const [notificationCount, setNotificationCount] = useState(3);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // 🟢 Detect if we are in the Admin Dashboard
  const isAdmin = location.pathname.startsWith('/admin-dashboard');

  // 🟢 Handle Search Button (Opens Sidebar)
  const handleSearchClick = () => {
    setIsSearchOpen(true);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  // 🟢 Handle Notification Click
  const handleNotificationClick = () => {
    setNotificationCount(0);
    if (isAdmin) {
      navigate('/admin-dashboard/manage-alerts'); // Admin Alerts page
    } else {
      navigate('/dashboard/notifications'); // User Notifications page
    }
  };

  // 🟢 Handle Mark All As Read
  const handleMarkAllRead = () => {
    setNotificationCount(3);
    alert("Marked all notifications as read! 3 new notifications will appear again.");
  };

  // 🟢 SMART: Handle Profile Click (Redirects to the correct profile)
  const handleProfileClick = () => {
    if (isAdmin) {
      navigate('/admin-dashboard/profile'); // Go to Admin Profile
    } else {
      navigate('/dashboard/profile'); // Go to User Profile
    }
  };

  // 🟢 Clean Theme Toggle
  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="navbar-dash">
      <div className="navbar-left">
        <span>☰</span>
        <span>{isAdmin ? 'Admin Dashboard' : 'Dashboard'}</span>
      </div>

      <div className="navbar-right">
        {/* Search Button - Opens Sidebar */}
        <button className="nav-icon-btn" onClick={handleSearchClick}>🔍</button>
        
        {/* Notification Bell */}
        <button className="nav-icon-btn" onClick={handleNotificationClick}>
          🔔
          {notificationCount > 0 && <span className="badge">{notificationCount}</span>}
        </button>
        
        {/* Theme Toggle */}
        <button 
          className="theme-toggle-btn" 
          onClick={handleThemeToggle}
          title="Toggle Theme"
        >
          {isDarkMode ? '🌙' : '☀️'}
        </button>

        {/* Profile Icon - Now works for Admin and User */}
        <div className="profile-dropdown" onClick={handleProfileClick} style={{ cursor: 'pointer' }}>
          <div className="profile-icon-box">
            👤
          </div>
        </div>
      </div>

      {/* Search Sidebar Panel */}
      <div className={`search-sidebar ${isSearchOpen ? 'open' : ''}`}>
        <div className="search-sidebar-header">
          <h3>🔍 Search</h3>
          <button className="close-search-btn" onClick={closeSearch}>✕</button>
        </div>
        <div className="search-sidebar-body">
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="search-sidebar-input"
          />
          <div className="search-results">
            <p style={{color: '#4a7872', fontSize: '0.9rem'}}>Start typing to see results...</p>
          </div>
        </div>
      </div>
      {/* Search Sidebar Overlay */}
      {isSearchOpen && <div className="search-overlay" onClick={closeSearch}></div>}
    </div>
  );
};

export default Navbar;