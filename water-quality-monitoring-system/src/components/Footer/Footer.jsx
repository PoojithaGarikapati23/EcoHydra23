import React from 'react'
import { FaHeart } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <span>© 2026 AquaSense · Smart Water Quality Monitoring</span>
          <span className="footer-separator">|</span>
          <span className="footer-made-with">
            Made with <FaHeart className="heart-icon" /> for a sustainable future
          </span>
        </div>
        <div className="footer-right">
          <span className="footer-version">v3.0</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer