// src/pages/Admin/Profile.jsx
import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar';
import './Profile.css';

const AdminProfile = () => {
  // 🟢 State for Profile Data
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    icon: '👤',
    fullName: 'Haritha Ch',
    email: 'chharitha050@gmail.com',
    phone: '+91 98765 43210',
    location: 'Hyderabad, India',
    role: 'System Administrator',
    status: 'Active'
  });

  // 🟢 Temporary state for editing
  const [editData, setEditData] = useState({ ...profile });

  // 🟢 Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  // 🟢 Handle Save
  const handleSave = () => {
    setProfile(editData);
    setIsEditing(false);
    alert('✅ Profile updated successfully!');
  };

  // 🟢 Handle Cancel
  const handleCancel = () => {
    setEditData({ ...profile });
    setIsEditing(false);
  };

  // Available Icons for selection
  const iconOptions = ['👤', '👩', '👨', '🧑‍💻', '👷', '🕵️'];

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main-content">
        {/* Admin Navbar */}
        <div className="admin-navbar">
          <h2>Admin Profile</h2>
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

        <div className="admin-profile-content">
          <div className="admin-profile-card">
            
            {/* Header / Avatar Section */}
            <div className="admin-profile-header">
              <div className="admin-avatar-container">
                {/* Icon Selector (Only when editing) */}
                {isEditing ? (
                  <div className="icon-selector">
                    <label>Choose Icon:</label>
                    <div className="icon-options">
                      {iconOptions.map((icon) => (
                        <span 
                          key={icon} 
                          className={`icon-option ${editData.icon === icon ? 'selected' : ''}`}
                          onClick={() => setEditData({ ...editData, icon: icon })}
                        >
                          {icon}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="admin-avatar-large">{profile.icon}</div>
                )}
              </div>
              
              <h2>{isEditing ? editData.fullName : profile.fullName}</h2>
              <p className="admin-role-badge">{profile.role}</p>
            </div>
            
            {/* Profile Details Form */}
            <div className="admin-profile-details">
              <div className="admin-detail-row">
                <span className="admin-label">Email</span>
                <span className="admin-value">{profile.email}</span>
              </div>

              <div className="admin-detail-row">
                <span className="admin-label">Full Name</span>
                {isEditing ? (
                  <input 
                    type="text" 
                    name="fullName" 
                    value={editData.fullName} 
                    onChange={handleChange}
                    className="admin-input"
                  />
                ) : (
                  <span className="admin-value">{profile.fullName}</span>
                )}
              </div>

              <div className="admin-detail-row">
                <span className="admin-label">Phone Number</span>
                {isEditing ? (
                  <input 
                    type="text" 
                    name="phone" 
                    value={editData.phone} 
                    onChange={handleChange}
                    className="admin-input"
                  />
                ) : (
                  <span className="admin-value">{profile.phone}</span>
                )}
              </div>

              <div className="admin-detail-row">
                <span className="admin-label">Location</span>
                {isEditing ? (
                  <input 
                    type="text" 
                    name="location" 
                    value={editData.location} 
                    onChange={handleChange}
                    className="admin-input"
                  />
                ) : (
                  <span className="admin-value">{profile.location}</span>
                )}
              </div>

              <div className="admin-detail-row">
                <span className="admin-label">Status</span>
                <span className="admin-value active">{profile.status}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="admin-profile-actions">
              {isEditing ? (
                <>
                  <button className="admin-save-btn" onClick={handleSave}>💾 Save Profile</button>
                  <button className="admin-cancel-btn" onClick={handleCancel}>Cancel</button>
                </>
              ) : (
                <button className="admin-edit-profile-btn" onClick={() => setIsEditing(true)}>
                  ✏️ Edit Profile
                </button>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;