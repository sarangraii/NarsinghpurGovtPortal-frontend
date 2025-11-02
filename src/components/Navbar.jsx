import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState('en');

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleLanguage = () => setLanguage(language === 'en' ? 'hi' : 'en');

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <img src="/images/logo.svg" alt="Logo" className="navbar-logo" />
          <div className="navbar-title">
            <h1>{language === 'en' ? 'District Narsinghpur' : 'जिला नरसिंहपुर'}</h1>
            <p>{language === 'en' ? 'Government of Madhya Pradesh' : 'मध्य प्रदेश सरकार'}</p>
          </div>
        </Link>

        <button className="navbar-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setIsOpen(false)}>
            {language === 'en' ? 'Home' : 'होम'}
          </Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>
            {language === 'en' ? 'About' : 'जिले के बारे में'}
          </Link>
          <Link to="/administration" onClick={() => setIsOpen(false)}>
            {language === 'en' ? 'Administration' : 'प्रशासन'}
          </Link>
          <Link to="/services" onClick={() => setIsOpen(false)}>
            {language === 'en' ? 'Services' : 'सेवाएं'}
          </Link>
          <Link to="/dashboard" onClick={() => setIsOpen(false)}>
            {language === 'en' ? 'Dashboard' : 'डैशबोर्ड'}
          </Link>
          <Link to="/news" onClick={() => setIsOpen(false)}>
            {language === 'en' ? 'News' : 'समाचार'}
          </Link>
          <Link to="/tourism" onClick={() => setIsOpen(false)}>
            {language === 'en' ? 'Tourism' : 'पर्यटन'}
          </Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>
            {language === 'en' ? 'Contact' : 'संपर्क'}
          </Link>
          
          <button className="lang-toggle" onClick={toggleLanguage}>
            {language === 'en' ? 'हिं' : 'EN'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;