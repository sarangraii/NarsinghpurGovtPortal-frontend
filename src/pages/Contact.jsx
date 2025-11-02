import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'grievance',
    subject: '',
    message: '',
  });
  const [trackingId, setTrackingId] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
      const response = await axios.post(
        `${apiUrl}/complaints`,
        formData
      );
      
      setTrackingId(response.data.trackingId || 'TRK' + Date.now());
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        category: 'grievance',
        subject: '',
        message: '',
      });
    } catch (err) {
      console.error('Error submitting complaint:', err);
      setError('Error submitting complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We're here to help and answer your questions</p>
      </div>

      <div className="container">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <div className="info-item">
              <h3>📍 Address</h3>
              <p>Collectorate, Narsinghpur<br />Madhya Pradesh - 487001</p>
            </div>
            <div className="info-item">
              <h3>📞 Phone</h3>
              <p>+91-7792-222000</p>
            </div>
            <div className="info-item">
              <h3>📧 Email</h3>
              <p>collector.narsinghpur@mp.gov.in</p>
            </div>
            <div className="info-item">
              <h3>🕒 Office Hours</h3>
              <p>Monday - Friday: 10:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 2:00 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            {submitted ? (
              <div className="success-message">
                <h2>✅ Complaint Submitted Successfully!</h2>
                <p>Your tracking ID is:</p>
                <div className="tracking-id">{trackingId}</div>
                <p>Please save this ID to track your complaint status.</p>
                <button 
                  className="btn btn-primary" 
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h2>Submit Grievance / Feedback</h2>
                
                {error && (
                  <div className="error-message">
                    {error}
                  </div>
                )}
                
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  >
                    <option value="grievance">Grievance</option>
                    <option value="complaint">Complaint</option>
                    <option value="suggestion">Suggestion</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    required
                    disabled={loading}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;