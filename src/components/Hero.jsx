import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Welcome to District Narsinghpur</h1>
        <p>The Heart of Madhya Pradesh</p>
        <p className="hero-subtitle">
          जिला नरसिंहपुर में आपका स्वागत है
        </p>
        <div className="hero-buttons">
          <a href="/services" className="btn btn-primary">
            Explore Services
          </a>
          <a href="/about" className="btn btn-secondary">
            Know Your District
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;