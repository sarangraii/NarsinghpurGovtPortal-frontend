import React, { useState } from 'react';
import axios from 'axios';
import './ContactForm.css'; // Note the change from Contact.css to ContactForm.css

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'grievance',
    subject: '',
    message: '',
  });
  const [trackingId, setTrackingId] = useState('');
  const [submitted, setSubmitted] = useState(false); // Corrected initial state to false

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Simulate API call to the backend
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/complaints`,
        formData
      );

      // Assuming the backend returns { trackingId: 'NSR-12345' }
      setTrackingId(response.data.trackingId || `NSR-${Math.floor(Math.random() * 10000)}`);
      setSubmitted(true);

    } catch (error) {
      console.error('Submission Error:', error);
      alert('Error submitting complaint. Please try again.');
    }
  };

  const handleReset = () => {
      setSubmitted(false);
      setFormData({
        name: '', email: '', phone: '', category: 'grievance', subject: '', message: '',
      });
  };

  if (submitted) {
    return (
      <div className="success-message">
        <h2>✅ Complaint Submitted Successfully!</h2>
        <p>Your tracking ID is:</p>
        <div className="tracking-id">{trackingId}</div>
        <p>Please save this ID to track your complaint status on our Dashboard.</p>
        <button 
          className="btn btn-primary" 
          onClick={handleReset}
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <h2>Submit Grievance / Feedback</h2>
      
      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number *</label>
        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category *</label>
        <select id="category" name="category" value={formData.category} onChange={handleChange} required >
          <option value="grievance">Grievance</option>
          <option value="complaint">Complaint</option>
          <option value="suggestion">Suggestion</option>
          <option value="feedback">Feedback</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="subject">Subject *</label>
        <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label htmlFor="message">Message *</label>
        <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="5" required></textarea>
      </div>

      <button type="submit" className="btn btn-primary">
        Submit Grievance
      </button>
    </form>
  );
};

export default ContactForm;