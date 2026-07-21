// src/pages/Feedback/Feedback.jsx
import React, { useState, useRef } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './Feedback.css';

const Feedback = () => {
  // Refs for file inputs
  const attachmentRef = useRef(null);
  const screenshotRef = useRef(null);

  // State for Form Inputs
  const [category, setCategory] = useState('General');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [attachment, setAttachment] = useState(null);
  const [screenshot, setScreenshot] = useState(null);

  const [feedbackList, setFeedbackList] = useState([
    {
      id: 1,
      category: 'Water Quality Issue',
      subject: 'water',
      message: 'bad',
      email: 'user@example.com',
      rating: 1,
      status: 'Reviewed',
      timeline: ['Submitted', 'Under Review', 'Resolved']
    },
    {
      id: 2,
      category: 'Suggestion',
      subject: 'hi',
      message: 'good',
      email: 'user@example.com',
      rating: 4,
      status: 'Reviewed',
      timeline: ['Submitted', 'Under Review', 'Resolved']
    },
    {
      id: 3,
      category: 'General',
      subject: 'hi',
      message: 'good',
      email: 'user@example.com',
      rating: 3,
      status: 'In Progress',
      timeline: ['Submitted', 'Under Review']
    }
  ]);

  // Handle Rating
  const handleRatingClick = (index) => setRating(index);
  const handleRatingHover = (index) => setHoverRating(index);
  const handleMouseLeave = () => setHoverRating(0);

  // Handle File Uploads
  const handleAttachmentUpload = (e) => {
    const file = e.target.files[0];
    if (file) setAttachment(file);
  };

  const handleScreenshotUpload = (e) => {
    const file = e.target.files[0];
    if (file) setScreenshot(file);
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject || !message || !email || rating === 0) {
      alert("Please fill out all fields, select a rating, and provide an email.");
      return;
    }
    const newFeedback = {
      id: Date.now(),
      category: category,
      subject: subject,
      message: message,
      email: email,
      rating: rating,
      status: 'In Progress',
      timeline: ['Submitted']
    };
    setFeedbackList([newFeedback, ...feedbackList]);
    setCategory('General');
    setSubject('');
    setMessage('');
    setEmail('');
    setRating(0);
    setAttachment(null);
    setScreenshot(null);
  };

  // Handle Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      setFeedbackList(feedbackList.filter(item => item.id !== id));
    }
  };

  // Handle Status Toggle (Advance Timeline)
  const advanceTimeline = (id) => {
    setFeedbackList(feedbackList.map(item => {
      if (item.id === id) {
        const currentStatus = item.status;
        let newStatus = currentStatus;
        let newTimeline = [...item.timeline];

        if (currentStatus === 'In Progress') {
          newStatus = 'Reviewed';
          newTimeline.push('Under Review', 'Resolved');
        } else if (currentStatus === 'Reviewed') {
          newStatus = 'In Progress';
          newTimeline = ['Submitted'];
        }
        return { ...item, status: newStatus, timeline: newTimeline };
      }
      return item;
    }));
  };

  return (
    <div className="dashboard-layout feedback-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area feedback-page">
          <div className="feedback-header">
            <div className="feedback-title">
              <div className="feedback-logo">💬</div>
              <div>
                <h1>Feedback & Suggestions</h1>
                <p>Help us improve the system</p>
              </div>
            </div>
          </div>

          <div className="feedback-layout">
            {/* LEFT FORM */}
            <div className="feedback-form-container">
              <h3>Submit Feedback</h3>
              <form onSubmit={handleSubmit} className="feedback-form">
                <div className="form-group-fb">
                  <label>Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="General">General</option>
                    <option value="Suggestion">Suggestion</option>
                    <option value="Water Quality Issue">Water Quality Issue</option>
                    <option value="Bug Report">Bug Report</option>
                    <option value="Feature Request">Feature Request</option>
                  </select>
                </div>
                <div className="form-group-fb">
                  <label>Subject</label>
                  <input type="text" placeholder="Brief subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
                </div>
                <div className="form-group-fb">
                  <label>Email</label>
                  <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-group-fb">
                  <label>Message</label>
                  <textarea rows="4" placeholder="Describe your feedback..." value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
                </div>

                {/* 🟢 Attachment Upload */}
                <div className="form-group-fb upload-group">
                  <label>Attachment</label>
                  <div className="upload-box" onClick={() => attachmentRef.current.click()}>
                    <input type="file" ref={attachmentRef} onChange={handleAttachmentUpload} style={{ display: 'none' }} />
                    <span className="upload-icon">📎</span>
                    <span>{attachment ? attachment.name : 'Click to attach a file'}</span>
                  </div>
                </div>

                {/* 🟢 Screenshot Upload */}
                <div className="form-group-fb upload-group">
                  <label>Screenshot</label>
                  <div className="upload-box" onClick={() => screenshotRef.current.click()}>
                    <input type="file" ref={screenshotRef} accept="image/*" onChange={handleScreenshotUpload} style={{ display: 'none' }} />
                    <span className="upload-icon">🖼️</span>
                    <span>{screenshot ? screenshot.name : 'Click to upload a screenshot'}</span>
                  </div>
                </div>

                <div className="form-group-fb rating-group">
                  <label>Rating</label>
                  <div className="stars-container">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className={`star ${(hoverRating || rating) >= star ? 'active' : ''}`} onClick={() => handleRatingClick(star)} onMouseEnter={() => handleRatingHover(star)} onMouseLeave={handleMouseLeave}>★</span>
                    ))}
                  </div>
                </div>
                <button type="submit" className="submit-feedback-btn">✈️ Submit Feedback</button>
              </form>
            </div>

            {/* RIGHT HISTORY */}
            <div className="feedback-history-container">
              <h3>Your Feedback</h3>
              <div className="feedback-list">
                {feedbackList.length > 0 ? (
                  feedbackList.map((item) => (
                    <div key={item.id} className="feedback-card">
                      <div className="fb-card-top">
                        <span className="fb-category">{item.category}</span>
                        <div className="fb-top-actions">
                          <span className={`fb-status ${item.status === 'Reviewed' ? 'reviewed' : 'in-progress'}`} onClick={() => advanceTimeline(item.id)} title="Click to advance status">
                            {item.status}
                          </span>
                          <button className="fb-delete-btn" onClick={() => handleDelete(item.id)} title="Delete feedback">🗑</button>
                        </div>
                      </div>
                      <h4 className="fb-subject">{item.subject}</h4>
                      <p className="fb-message">{item.message}</p>
                      
                      {/* 🟢 Progress Timeline */}
                      <div className="fb-timeline">
                        {item.timeline.map((step, index) => (
                          <div key={index} className="timeline-item">
                            <div className="timeline-dot"></div>
                            <span className="timeline-text">{step}</span>
                            {index < item.timeline.length - 1 && <div className="timeline-line"></div>}
                          </div>
                        ))}
                      </div>

                      <div className="fb-stars">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className={`star-small ${item.rating >= star ? 'active' : ''}`}>★</span>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-feedback-msg"><p>No feedback submitted yet.</p></div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;