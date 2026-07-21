// src/pages/Profile/Profile.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';

const Profile = () => {
  // State for toggle switches
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [waterQuality, setWaterQuality] = useState(true);
  const [floodRisk, setFloodRisk] = useState(true);
  const [pipeLeaks, setPipeLeaks] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [criticalOnly, setCriticalOnly] = useState(false);

  // 🟢 State for Role Selection
  const [role, setRole] = useState('User');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    alert(`Profile updated successfully! Role set to: ${role}`);
  };

  const handleResetPassword = () => {
    alert("Password reset link sent to your email!");
  };

  const handleSavePreferences = () => {
    alert("Notification preferences saved!");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="main-content">
        <Navbar />
        
        <div className="content-area" style={{ padding: '20px 30px', color: '#fff' }}>
          
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
            <span style={{ fontSize: '2rem', background: '#0a2a25', padding: '10px', borderRadius: '12px' }}>👤</span>
            <div>
              <h1 style={{ fontSize: '1.5rem', margin: 0, color: '#fff' }}>User Profile</h1>
              <p style={{ color: '#80cbc4', margin: 0, fontSize: '0.9rem' }}>Manage your account & notification preferences</p>
            </div>
          </div>

          {/* Account Details Card */}
          <div style={{ background: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '12px', padding: '25px', marginBottom: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <div style={{ width: '45px', height: '45px', background: '#0d47a1', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>👤</div>
              <div>
                <h3 style={{ margin: '0 0 3px 0', color: '#fff', fontSize: '1.1rem' }}>Account Details</h3>
                <p style={{ margin: 0, color: '#80cbc4', fontSize: '0.85rem' }}>Update your personal information</p>
              </div>
            </div>
            
            <form onSubmit={handleSaveProfile}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', color: '#80cbc4', marginBottom: '5px', fontSize: '0.9rem' }}>Full Name</label>
                <input type="text" defaultValue="Cherukuri Meghana Sai" style={{ width: '100%', padding: '10px 15px', background: '#031714', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff', fontSize: '1rem', outline: 'none' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', color: '#80cbc4', marginBottom: '5px', fontSize: '0.9rem' }}>Email</label>
                <input type="email" defaultValue="cherukurimeghanasai@gmail.com" style={{ width: '100%', padding: '10px 15px', background: '#031714', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff', fontSize: '1rem', outline: 'none' }} />
              </div>
              
              {/* 🟢 UPDATED: Role Dropdown with Arrow */}
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', color: '#80cbc4', marginBottom: '5px', fontSize: '0.9rem' }}>Role</label>
                <div style={{ position: 'relative', width: '100%' }}>
                  <select 
                    value={role} 
                    onChange={(e) => setRole(e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '10px 15px', 
                      background: '#031714', 
                      border: '1px solid #1a3a35', 
                      borderRadius: '8px', 
                      color: '#fff', 
                      fontSize: '1rem', 
                      outline: 'none',
                      appearance: 'none', /* Removes default browser arrow */
                      WebkitAppearance: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                  {/* Custom Down Arrow */}
                  <span style={{ 
                    position: 'absolute', 
                    right: '15px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    color: '#80cbc4', 
                    pointerEvents: 'none',
                    fontSize: '0.8rem'
                  }}>▼</span>
                </div>
              </div>

              <button type="submit" style={{ marginTop: '10px', padding: '10px 25px', background: '#00bcd4', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>💾 Save Profile</button>
            </form>
          </div>
          {/* Notification Preferences Card */}
          <div style={{ background: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '12px', padding: '25px', marginBottom: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <div style={{ width: '45px', height: '45px', background: '#4a148c', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>🔔</div>
              <div>
                <h3 style={{ margin: '0 0 3px 0', color: '#fff', fontSize: '1.1rem' }}>Notification Preferences</h3>
                <p style={{ margin: 0, color: '#80cbc4', fontSize: '0.85rem' }}>Configure how and when you receive alerts</p>
              </div>
            </div>

            <div>
              {/* Delivery Methods */}
              <div style={{ marginBottom: '25px' }}>
                <div style={{ color: '#4a7872', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', marginBottom: '10px' }}>✉️ DELIVERY METHODS</div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #1a3a35' }}>
                  <div>
                    <div style={{ color: '#fff', fontSize: '0.95rem' }}>Email Alerts</div>
                    <div style={{ color: '#80cbc4', fontSize: '0.8rem' }}>Receive alerts via email</div>
                  </div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                    <input type="checkbox" checked={emailAlerts} onChange={() => setEmailAlerts(!emailAlerts)} style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, background: emailAlerts ? '#00bfa5' : '#1a3a35', transition: '.4s', borderRadius: '24px' }}>
                      <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: emailAlerts ? '22px' : '3px', bottom: '3px', background: '#fff', transition: '.4s', borderRadius: '50%' }}></span>
                    </span>
                  </label>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #1a3a35' }}>
                  <div>
                    <div style={{ color: '#fff', fontSize: '0.95rem' }}>SMS Alerts</div>
                    <div style={{ color: '#80cbc4', fontSize: '0.8rem' }}>Receive alerts via SMS</div>
                  </div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                    <input type="checkbox" checked={smsAlerts} onChange={() => setSmsAlerts(!smsAlerts)} style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, background: smsAlerts ? '#00bfa5' : '#1a3a35', transition: '.4s', borderRadius: '24px' }}>
                      <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: smsAlerts ? '22px' : '3px', bottom: '3px', background: '#fff', transition: '.4s', borderRadius: '50%' }}></span>
                    </span>
                  </label>
                </div>
              </div>

              {/* Alert Categories */}
              <div style={{ marginBottom: '25px' }}>
                <div style={{ color: '#4a7872', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', marginBottom: '10px' }}>⚠️ ALERT CATEGORIES</div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #1a3a35' }}>
                  <div>
                    <div style={{ color: '#fff', fontSize: '0.95rem' }}>Water Quality</div>
                    <div style={{ color: '#80cbc4', fontSize: '0.8rem' }}>Unsafe water sample detection</div>
                  </div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                    <input type="checkbox" checked={waterQuality} onChange={() => setWaterQuality(!waterQuality)} style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, background: waterQuality ? '#00bfa5' : '#1a3a35', transition: '.4s', borderRadius: '24px' }}>
                      <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: waterQuality ? '22px' : '3px', bottom: '3px', background: '#fff', transition: '.4s', borderRadius: '50%' }}></span>
                    </span>
                  </label>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #1a3a35' }}>
                  <div>
                    <div style={{ color: '#fff', fontSize: '0.95rem' }}>Flood Risk</div>
                    <div style={{ color: '#80cbc4', fontSize: '0.8rem' }}>High rainfall & flood warnings</div>
                  </div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                    <input type="checkbox" checked={floodRisk} onChange={() => setFloodRisk(!floodRisk)} style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, background: floodRisk ? '#00bfa5' : '#1a3a35', transition: '.4s', borderRadius: '24px' }}>
                      <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: floodRisk ? '22px' : '3px', bottom: '3px', background: '#fff', transition: '.4s', borderRadius: '50%' }}></span>
                    </span>
                  </label>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #1a3a35' }}>
                  <div>
                    <div style={{ color: '#fff', fontSize: '0.95rem' }}>Pipe Leaks</div>
                    <div style={{ color: '#80cbc4', fontSize: '0.8rem' }}>Pipeline leak detection</div>
                  </div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                    <input type="checkbox" checked={pipeLeaks} onChange={() => setPipeLeaks(!pipeLeaks)} style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, background: pipeLeaks ? '#00bfa5' : '#1a3a35', transition: '.4s', borderRadius: '24px' }}>
                      <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: pipeLeaks ? '22px' : '3px', bottom: '3px', background: '#fff', transition: '.4s', borderRadius: '50%' }}></span>
                    </span>
                  </label>
                </div>
              </div>

              {/* Reports */}
              <div style={{ marginBottom: '25px' }}>
                <div style={{ color: '#4a7872', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', marginBottom: '10px' }}>📊 REPORTS</div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #1a3a35' }}>
                  <div>
                    <div style={{ color: '#fff', fontSize: '0.95rem' }}>Weekly Summary</div>
                    <div style={{ color: '#80cbc4', fontSize: '0.8rem' }}>Environmental trend summary email</div>
                  </div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                    <input type="checkbox" checked={weeklySummary} onChange={() => setWeeklySummary(!weeklySummary)} style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, background: weeklySummary ? '#00bfa5' : '#1a3a35', transition: '.4s', borderRadius: '24px' }}>
                      <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: weeklySummary ? '22px' : '3px', bottom: '3px', background: '#fff', transition: '.4s', borderRadius: '50%' }}></span>
                    </span>
                  </label>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #1a3a35' }}>
                  <div>
                    <div style={{ color: '#fff', fontSize: '0.95rem' }}>Critical Only</div>
                    <div style={{ color: '#80cbc4', fontSize: '0.8rem' }}>Only notify for critical severity</div>
                  </div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                    <input type="checkbox" checked={criticalOnly} onChange={() => setCriticalOnly(!criticalOnly)} style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, background: criticalOnly ? '#00bfa5' : '#1a3a35', transition: '.4s', borderRadius: '24px' }}>
                      <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: criticalOnly ? '22px' : '3px', bottom: '3px', background: '#fff', transition: '.4s', borderRadius: '50%' }}></span>
                    </span>
                  </label>
                </div>
              </div>

              <button onClick={handleSavePreferences} style={{ width: '100%', marginTop: '20px', padding: '12px', background: '#00bcd4', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>💾 Save Preferences</button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;