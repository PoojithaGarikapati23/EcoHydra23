// src/pages/Auth/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import WaterNatureIcon from '../../assets/icons/WaterNatureIcon'; 
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // 🟢 New state for eye toggle
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log('Logging in with:', { email, password });
    navigate('/dashboard'); 
  };

  return (
    <div className="middle-layout">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-container">
            <WaterNatureIcon width={60} height={60} />
          </div>
          <h2>Welcome Back</h2>
          <p>Sign in to your Water Quality Dashboard</p>
        </div>
        
        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="admin@watermonitor.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          
          {/* 🟢 UPDATED: Password field with Eye Toggle */}
          <div className="form-group password-wrapper">
            <label>Password</label>
            <div className="password-input-container">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
              <span 
                className="password-toggle-icon" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </span>
            </div>
          </div>
          {/* -------------------------------------- */}
          
          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" /> Remember Me
            </label>
            <Link to="/forgot-password" className="forgot-link">Forgot Password?</Link>
          </div>

          <button type="submit" className="auth-btn">Sign In</button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/register">Create Account</Link>
        </div>
        
        <div className="admin-redirect">
          <Link to="/admin-login" className="admin-link">🔐 Admin Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;