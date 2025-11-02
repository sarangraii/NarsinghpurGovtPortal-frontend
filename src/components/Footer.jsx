import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* About Section */}
          <div className="footer-section">
            <h3>About Narsinghpur</h3>
            <p>
              District Narsinghpur is located in the heart of Madhya Pradesh,
              known for its rich cultural heritage and natural beauty.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="YouTube">📹</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/about">About District</a></li>
              <li><a href="/administration">Administration</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/tourism">Tourism</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Important Links */}
          <div className="footer-section">
            <h3>Important Links</h3>
            <ul>
              <li><a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer">India.gov.in</a></li>
              <li><a href="https://www.mp.gov.in" target="_blank" rel="noopener noreferrer">MP Government</a></li>
              <li><a href="https://www.mygov.in" target="_blank" rel="noopener noreferrer">MyGov</a></li>
              <li><a href="https://digitalindia.gov.in" target="_blank" rel="noopener noreferrer">Digital India</a></li>
              <li><a href="https://data.gov.in" target="_blank" rel="noopener noreferrer">Open Data Portal</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact</h3>
            <div className="contact-info">
              <p>📍 Collectorate, Narsinghpur</p>
              <p>📞 +91-7792-222000</p>
              <p>📧 collector@narsinghpur.gov.in</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 District Narsinghpur. All Rights Reserved.</p>
          <p>Designed & Developed with ❤️ for Digital India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;