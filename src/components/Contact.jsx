import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../data/portfolioData';

export default function Contact({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({ name: '', email: '', project: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.project) {
      alert('Please fill out all fields before submitting.');
      return;
    }

    setIsSubmitting(true);

    const { serviceId, templateId, publicKey } = portfolioData.emailjs || {};

    try {
      if (serviceId && serviceId !== 'YOUR_SERVICE_ID' && publicKey && publicKey !== 'YOUR_PUBLIC_KEY') {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            name: formData.name,
            email: formData.email,
            message: formData.project,
            time: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
            to_name: 'Deep Parekh',
          },
          publicKey
        );
      } else {
        // Direct email fallback if EmailJS keys are not populated yet
        const subject = encodeURIComponent(`New Portfolio Contact from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nProject Details:\n${formData.project}`);
        window.location.href = `mailto:${portfolioData.profile.contactEmail}?subject=${subject}&body=${body}`;
      }

      setIsSubmitting(false);
      setFormData({ name: '', email: '', project: '' });
      if (onSubmitSuccess) {
        onSubmitSuccess('Thank you! Your message has been sent successfully.');
      }
    } catch (err) {
      console.error('EmailJS submit error:', err);
      setIsSubmitting(false);
      // Fallback to mailto on error
      const subject = encodeURIComponent(`New Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nProject Details:\n${formData.project}`);
      window.open(`mailto:${portfolioData.profile.contactEmail}?subject=${subject}&body=${body}`, '_blank');
      if (onSubmitSuccess) {
        onSubmitSuccess('Your email client was opened to send the message directly.');
      }
    }
  };

  return (
    <section id="contact-section" className="section-wrapper container">
      <div className="contact-grid">
        {/* Left Side: Title & Social Links */}
        <div>
          <h2 className="contact-info-title">Let’s talk.</h2>
          <p className="contact-info-desc">
            Have a project or need help? Fill out the form, and we'll get back to you soon.
          </p>

          <div className="social-links-row">
            {/* GitHub Icon */}
            <a
              href={portfolioData.profile.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              aria-label="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>

            {/* LinkedIn Icon */}
            <a
              href={portfolioData.profile.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Side: Contact Form Card */}
        <div className="contact-form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Your Project</label>
              <textarea
                rows={4}
                className="form-textarea"
                placeholder="Tell us about your project"
                value={formData.project}
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              className="form-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}