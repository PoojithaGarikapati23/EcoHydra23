// src/pages/Home/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  // Function to handle smooth scrolling to the About section
  const handleLearnMore = () => {
    const aboutSection = document.getElementById('about-section');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-wrapper">
      {/* ----------------- NAVBAR ----------------- */}
      <nav className="navbar">
        <div className="nav-logo">
          <span className="logo-icon">🌊</span> 
          <span className="logo-text">EcoHydra</span>
        </div>
        
        <ul className="nav-links">
          <li><a href="#" className="active">Home</a></li>
          <li><a href="#about-section">About</a></li>
          <li><a href="#contact-section">Contact</a></li>
          <li>
            <button className="nav-login-btn" onClick={() => navigate('/login')}>
              <span className="btn-icon">🔐</span> Login
            </button>
          </li>
        </ul>
      </nav>

      {/* ----------------- HERO SECTION (Your Image) ----------------- */}
      <div className="nature-bg home-container">
        <div className="overlay"></div>

        <div className="hero-content">
          <div className="tagline">
            🌿 Intelligent Smart Water Quality Prediction
          </div>
          
          {/* Highlighted Project Name */}
          <h1 className="main-title">
            and <span className="highlight-text">Safety Environment</span><br />
            <span className="highlight-text-secondary">Monitoring System</span>
          </h1>
          
          <p className="sub-title">
            AI • Machine Learning • GIS • Weather Analytics
          </p>
          
          <div className="description-box">
            <p>
              This intelligent system predicts water quality and monitors
              environmental conditions using government datasets, live weather
              APIs, satellite imagery, and geo-tagged user inputs. It provides
              accurate predictions, environmental insights, and smart
              recommendations for sustainable water resource management.
            </p>
          </div>

          <div className="cta-buttons">
            {/* Get Started leads to Login */}
            <button className="btn-primary" onClick={() => navigate('/login')}>
              🚀 Get Started
            </button>
            {/* Learn More scrolls down */}
            <button className="btn-secondary" onClick={handleLearnMore}>
              📖 Learn More
            </button>
          </div>
        </div>
      </div>

      {/* ----------------- ABOUT & CONTACT SECTION ----------------- */}
      <div id="about-section" className="info-section">
        <div className="info-container">
          <h2 className="section-title">About This Project</h2>
          <div className="info-grid">
            <div className="info-card">
              <div className="card-icon">🌍</div>
              <h3>Our Mission</h3>
              <p>To leverage AI, GIS, and real-time weather data to provide accurate water quality predictions and ensure environmental safety for sustainable living.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">⚙️</div>
              <h3>How It Works</h3>
              <p>We ingest government datasets, satellite imagery, and user geo-tagged inputs into our machine learning models to predict water quality and analyze environmental conditions.</p>
            </div>
            <div className="info-card" id="contact-section">
              <div className="card-icon">📞</div>
              <h3>Contact Us</h3>
              <p><strong>Email:</strong> support@smartwater.com</p>
              <p><strong>Phone:</strong> +91 98765 43210</p>
              <p><strong>Address:</strong> Hyderabad, India</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* ----------------- FOOTER ----------------- */}
      <footer className="footer">
        <p>&copy; 2026 SmartWater Monitoring System. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;