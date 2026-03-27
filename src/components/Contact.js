import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'var(--accent3)';
    setTimeout(() => { 
      btn.textContent = 'Send Message →'; 
      btn.style.background = ''; 
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact">
      <div className="section-label reveal">Get In Touch</div>
      <h2 className="section-title reveal">Let's <span>Connect</span></h2>
      <div className="contact-wrapper reveal">
        <div>
          <p className="contact-intro">
            I'm actively looking for internship opportunities in AI, ML, and software development. 
            Whether you have a project idea, an opportunity, or just want to say hello — my inbox is open!
          </p>

          <div className="contact-links">
            <a href="mailto:harikarthik1846@gmail.com" className="contact-link">
              <span className="contact-link-icon">✉️</span>
              <span className="contact-link-text">harikarthik1846@gmail.com</span>
            </a>

            <a href="tel:+916382363556" className="contact-link">
              <span className="contact-link-icon">📞</span>
              <span className="contact-link-text">+91 6382363556</span>
            </a>

            <a href="https://github.com/harikarthick28" target="_blank" rel="noreferrer" className="contact-link">
              <span className="contact-link-icon">⬡</span>
              <span className="contact-link-text">github.com/harikarthick28</span>
            </a>

            {/* FIXED: changed from <a href="#"> to div */}
            <div className="contact-link">
              <span className="contact-link-icon">📍</span>
              <span className="contact-link-text">Tiruchengode, Tamil Nadu, India</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your Name</label>
            <input 
              type="text" 
              name="name" 
              placeholder="Hari karthick" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              placeholder="hari@example.com" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea 
              name="message" 
              placeholder="Hey Hari, I'd love to discuss..." 
              value={formData.message} 
              onChange={handleChange}
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ alignSelf: 'flex-start', cursor: 'pointer' }}
          >
            Send Message →
          </button>
        </form>
      </div>
    </section>
  );
}