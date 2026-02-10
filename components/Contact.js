import React, { useState } from 'react';
import { contactInfo } from '../data/clubData';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      setTimeout(() => {
        setFormStatus('');
      }, 3000);
    }, 1500);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="contact-hero-bg">
          <div className="hero-circle circle-1"></div>
          <div className="hero-circle circle-2"></div>
          <div className="hero-circle circle-3"></div>
        </div>
        <div className="contact-hero-content">
          <span className="contact-badge">
            <span className="badge-icon">📞</span>
            Get In Touch
          </span>
          <h1>Contact Us</h1>
          <p>We'd love to hear from you! Reach out anytime.</p>
        </div>
      </div>

      <div className="container">
        {/* Quick Contact Cards */}
        <div className="quick-contact-section">
          <div className="quick-contact-grid">
            <a href={`mailto:${contactInfo.email}`} className="quick-contact-card email">
              <div className="qc-icon">📧</div>
              <h3>Email Us</h3>
              <p>{contactInfo.email}</p>
              <span className="qc-arrow">→</span>
            </a>

            <a href={`tel:${contactInfo.phone}`} className="quick-contact-card phone">
              <div className="qc-icon">📞</div>
              <h3>Call Us</h3>
              <p>{contactInfo.phone}</p>
              <span className="qc-arrow">→</span>
            </a>

            <div className="quick-contact-card location">
              <div className="qc-icon">📍</div>
              <h3>Visit Us</h3>
              <p>Kongu Engineering College</p>
              <span className="qc-arrow">→</span>
            </div>

            <a href={contactInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="quick-contact-card social">
              <div className="qc-icon">💬</div>
              <h3>Follow Us</h3>
              <p>Social Media</p>
              <span className="qc-arrow">→</span>
            </a>
          </div>
        </div>

        {/* Main Contact Section */}
        <div className="main-contact-section">
          <div className="contact-grid">
            
            {/* Contact Information */}
            <div className="contact-info-side">
              <div className="info-header">
                <h2>Let's Connect</h2>
                <p>Have questions? We're here to help!</p>
              </div>

              <div className="contact-info-cards">
                <div className="info-card">
                  <div className="info-icon email-icon">📧</div>
                  <div className="info-content">
                    <h4>Email Address</h4>
                    <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon phone-icon">📞</div>
                  <div className="info-content">
                    <h4>Phone Number</h4>
                    <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon fax-icon">📠</div>
                  <div className="info-content">
                    <h4>Fax</h4>
                    <p>{contactInfo.fax}</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon web-icon">🌐</div>
                  <div className="info-content">
                    <h4>Website</h4>
                    <a href={`http://${contactInfo.website}`} target="_blank" rel="noopener noreferrer">
                      {contactInfo.website}
                    </a>
                  </div>
                </div>

                <div className="info-card address-card">
                  <div className="info-icon location-icon">📍</div>
                  <div className="info-content">
                    <h4>Address</h4>
                    <p>{contactInfo.address}</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="social-media-section">
                <h3>Follow Us On Social Media</h3>
                <div className="social-buttons">
                  <a 
                    href={contactInfo.socialMedia.instagram} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-btn instagram"
                  >
                    <span className="social-icon">📷</span>
                    <span>Instagram</span>
                  </a>
                  <a 
                    href={contactInfo.socialMedia.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-btn linkedin"
                  >
                    <span className="social-icon">💼</span>
                    <span>LinkedIn</span>
                  </a>
                  <a 
                    href={contactInfo.socialMedia.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-btn twitter"
                  >
                    <span className="social-icon">🐦</span>
                    <span>Twitter</span>
                  </a>
                  <a 
                    href={contactInfo.socialMedia.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-btn github"
                  >
                    <span className="social-icon">💻</span>
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-side">
              <div className="form-header">
                <h2>Send Us a Message</h2>
                <p>Fill out the form and we'll get back to you soon!</p>
              </div>

              <form className="modern-contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">
                      <span className="label-icon">👤</span>
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">
                      <span className="label-icon">📧</span>
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required 
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">
                      <span className="label-icon">📞</span>
                      Phone Number
                    </label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 12345 67890"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">
                      <span className="label-icon">📝</span>
                      Subject *
                    </label>
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this about?"
                      required 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">
                    <span className="label-icon">💬</span>
                    Your Message *
                  </label>
                  <textarea 
                    id="message" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Tell us more about your inquiry..."
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className={`submit-btn ${formStatus}`}
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' && (
                    <>
                      <span className="btn-spinner"></span>
                      Sending...
                    </>
                  )}
                  {formStatus === 'success' && (
                    <>
                      <span>✓</span>
                      Message Sent!
                    </>
                  )}
                  {!formStatus && (
                    <>
                      <span>📨</span>
                      Send Message
                    </>
                  )}
                </button>

                {formStatus === 'success' && (
                  <div className="success-message">
                    <span className="success-icon">🎉</span>
                    <p>Thank you! We'll get back to you soon.</p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Office Hours Section - Instead of Map */}
        <div className="office-hours-section">
          <div className="office-hours-header">
            <h2>
              <span className="hours-icon">🕒</span>
              Office Hours & Information
            </h2>
            <p>Visit us during these hours or contact us anytime</p>
          </div>
          
          <div className="office-hours-grid">
            <div className="hours-card">
              <div className="hours-card-icon">📅</div>
              <h3>Working Days</h3>
              <p className="hours-detail">Monday - Friday</p>
              <p className="hours-time">9:00 AM - 5:00 PM</p>
            </div>

            <div className="hours-card">
              <div className="hours-card-icon">📍</div>
              <h3>Our Location</h3>
              <p className="hours-detail">Kongu Engineering College</p>
              <p className="hours-time">Perundurai, Erode - 638 052</p>
            </div>

            <div className="hours-card">
              <div className="hours-card-icon">⚡</div>
              <h3>Quick Response</h3>
              <p className="hours-detail">We reply within</p>
              <p className="hours-time">24 Hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;