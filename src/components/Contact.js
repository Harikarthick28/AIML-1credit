import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    const originalText = btn.textContent;

    btn.disabled = true;
    btn.textContent = '⏳ Sending...';
    btn.style.background = 'var(--accent2)';

    try {
      const response = await fetch('https://formsubmit.co/ajax/harikarthik1846@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New message from ${formData.name}`,
          _captcha: 'false',
          _template: 'table',
          _replyto: formData.email
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send');
      }

      btn.textContent = '✓ Thanks for reaching out!';
      btn.style.background = 'var(--accent3)';
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      btn.textContent = '⚠ Could not send. Please email directly.';
      btn.style.background = 'var(--accent3)';
    } finally {
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = originalText;
        btn.style.background = '';
      }, 4000);
    }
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