// src/pages/Auth/AdminLogin.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // 🟢 ADDED useNavigate
import WaterNatureIcon from '../../assets/icons/WaterNatureIcon';
import './Auth.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate(); // 🟢 Hook to navigate between pages

  const handleAdminLogin = (e) => {
    e.preventDefault();
    console.log('Admin Logging in:', { email, password });
    
    // 🔥 THIS LINE REDIRECTS TO THE ADMIN DASHBOARD 🔥
    navigate('/admin-dashboard'); 
  };

  return (
    <div className="middle-layout">
      <div className="auth-card admin-card">
        <div className="auth-header">
          <div className="auth-logo-container">
            <WaterNatureIcon width={60} height={60} />
          </div>
          <h2>Admin Portal</h2>
          <p>Secure access for system administrators</p>
        </div>
        
        <form onSubmit={handleAdminLogin} className="auth-form">
          <div className="form-group">
            <label>Admin Email</label>
            <input 
              type="email" 
              placeholder="admin@system.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Admin Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          
          {/* --- ADMIN FORM OPTIONS (Remember Me & Forgot Password) --- */}
          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" /> Remember Me
            </label>
            <Link to="/forgot-password" className="forgot-link">Forgot Password?</Link>
          </div>
          {/* ---------------------------------------------------------- */}

          <button type="submit" className="auth-btn admin-btn">Authenticate</button>
        </form>

        <div className="auth-footer">
          <Link to="/login">← Back to User Login</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;