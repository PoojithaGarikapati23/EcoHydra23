// src/pages/Admin/FeedbackManagement.jsx
import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar';
import './FeedbackManagement.css';

const FeedbackManagement = () => {
  // Mock Data - These represent the messages sent by Users
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      category: 'Water Quality Issue',
      subject: 'water',
      message: 'bad',
      rating: 1,
      status: 'Reviewed'
    },
    {
      id: 2,
      category: 'Suggestion',
      subject: 'hi',
      message: 'good',
      rating: 4,
      status: 'Reviewed'
    },
    {
      id: 3,
      category: 'General',
      subject: 'hi',
      message: 'good',
      rating: 3,
      status: 'New' // Admin will see this as "New"
    }
  ]);

  // 🟢 Handle Resolve / Mark as Read
  const handleResolve = (id) => {
    setFeedbacks(feedbacks.map(item => 
      item.id === id 
        ? { ...item, status: 'Resolved' } // Changes status to Resolved
        : item
    ));
  };

  // 🟢 Handle Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this feedback submission?")) {
      setFeedbacks(feedbacks.filter(item => item.id !== id));
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main-content">
        {/* Admin Navbar */}
        <div className="admin-navbar">
          <h2>Feedback Management</h2>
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

        <div className="feedback-mgmt-content">
          
          {/* Header Section */}
          <div className="fm-header">
            <div className="fm-header-left">
              <div className="fm-icon-box">💬</div>
              <div>
                <h3>Feedback Management</h3>
                <p>{feedbacks.length} submissions</p>
              </div>
            </div>
          </div>

          {/* Feedback List */}
          <div className="fm-list-container">
            {feedbacks.length > 0 ? (
              feedbacks.map((item) => (
                <div key={item.id} className="fm-card">
                  
                  {/* Top Row: Category & Status */}
                  <div className="fm-card-top">
                    <span className="fm-category">{item.category}</span>
                    <span className={`fm-status ${item.status.toLowerCase().replace(' ', '-')}`}>
                      {item.status}
                    </span>
                  </div>

                  {/* Subject & Message */}
                  <h4 className="fm-subject">{item.subject}</h4>
                  <p className="fm-message">{item.message}</p>

                  {/* Bottom Row: Stars + Action Buttons */}
                  <div className="fm-bottom-row">
                    <div className="fm-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span 
                          key={star} 
                          className={`star-small ${item.rating >= star ? 'active' : ''}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    
                    <div className="fm-actions">
                      {/* Resolve Button */}
                      <button 
                        className={`fm-resolve-btn ${item.status === 'Resolved' ? 'resolved' : ''}`}
                        onClick={() => handleResolve(item.id)}
                        disabled={item.status === 'Resolved'}
                      >
                        {item.status === 'Resolved' ? '✔ Resolved' : 'Resolve'}
                      </button>

                      {/* Delete Button */}
                      <button className="fm-delete-btn" onClick={() => handleDelete(item.id)}>
                        🗑️
                      </button>
                    </div>
                  </div>

                </div>
              ))
            ) : (
              <div className="fm-empty-state">
                <span>🎉</span>
                <p>All feedback has been resolved or deleted.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default FeedbackManagement;