// src/pages/Auth/ForgotPassword.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import WaterNatureIcon from '../../assets/icons/WaterNatureIcon';
import './Auth.css';

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1 = Email, 2 = OTP, 3 = Reset Password
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    console.log('Sending OTP to:', email);
    // Add your API call to send OTP here
    setStep(2); // Move to OTP step
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    console.log('Verifying OTP:', otp);
    // Add your API call to verify OTP here
    setStep(3); // Move to Reset Password step
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log('Resetting password for:', email);
    // Add your API call to reset password here
    alert("Password reset successfully! Please login.");
    // navigate('/login');
  };

  return (
    <div className="middle-layout">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-container">
            <WaterNatureIcon width={60} height={60} />
          </div>
          <h2>Forgot Password</h2>
          <p>
            {step === 1 && "Enter your email to receive an OTP"}
            {step === 2 && "Enter the OTP sent to your email"}
            {step === 3 && "Create a new password"}
          </p>
        </div>

        {/* STEP 1: EMAIL INPUT */}
        {step === 1 && (
          <form onSubmit={handleSendOtp} className="auth-form">
            <div className="form-group">
              <label>📧 Email Address</label>
              <input
                type="email"
                placeholder="admin@watermonitor.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="auth-btn">Send OTP</button>
          </form>
        )}

        {/* STEP 2: OTP INPUT */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="auth-form">
            <div className="form-group">
              <label>🔑 Enter OTP</label>
              <input
                type="text"
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                maxLength="6"
              />
            </div>
            <button type="submit" className="auth-btn">Verify OTP</button>
            <div className="auth-footer" style={{ marginTop: '15px' }}>
              Didn't receive OTP? <a href="#" onClick={() => setStep(1)}>Resend</a>
            </div>
          </form>
        )}

        {/* STEP 3: NEW PASSWORD INPUT */}
        {step === 3 && (
          <form onSubmit={handleResetPassword} className="auth-form">
            <div className="form-group">
              <label>🔒 New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>🔒 Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="auth-btn">Reset Password</button>
          </form>
        )}

        {/* BACK TO LOGIN LINK */}
        <div className="auth-footer" style={{ marginTop: '20px' }}>
          <Link to="/login">← Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;