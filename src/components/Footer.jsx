import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  const [localTime, setLocalTime] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowScrollTop(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const updateISTTime = () => {
      try {
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        setLocalTime(formatter.format(new Date()));
      } catch (err) {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };

    updateISTTime();
    const interval = setInterval(updateISTTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer ref={footerRef} className="footer-section">
      <div className="container">
        {/* Footer Header CTA */}
        <div className="footer-top-row">
          <h2 className="footer-heading">
            Scaling Start-ups<br />for Growth.
          </h2>
          <a
            href={`mailto:${portfolioData.profile.contactEmail}`}
            className="footer-cta-btn"
          >
            <span>{portfolioData.profile.contactEmail}</span>
            <span className="cta-arrow">↗</span>
          </a>
        </div>

        {/* Multi-column Grid */}
        <div className="footer-links-grid">
          {/* Quick Links */}
          <div>
            <div className="footer-column-title">/Quick links</div>
            <div className="footer-pill-links">
              <button className="footer-pill" onClick={() => onNavigate('home')}>Home</button>
              <button className="footer-pill" onClick={() => onNavigate('home', 'services-section')}>Services</button>
              <button className="footer-pill" onClick={() => onNavigate('work')}>Works</button>
              <button className="footer-pill" onClick={() => onNavigate('home', 'experience-section')}>Experience</button>
              <button className="footer-pill" onClick={() => onNavigate('blog')}>Blog</button>
              <button className="footer-pill" onClick={() => onNavigate('home', 'contact-section')}>Contact</button>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <div className="footer-column-title">/Socials</div>
            <div className="footer-pill-links">
              <a
                href={portfolioData.profile.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="footer-pill"
              >
                GitHub ↗
              </a>
              <a
                href={portfolioData.profile.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="footer-pill"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Location & Live Clock */}
          <div>
            <div className="footer-column-title">/Location & Local Time</div>
            <div className="footer-status-box">
              <div className="footer-location-text">
                📍 {portfolioData.profile.location}
              </div>

              {/* Live IST Time Widget */}
              <div className="footer-time-card">
                <span className="time-pulse-dot"></span>
                <span className="time-text">{localTime || 'Calculating...'}</span>
                <span className="time-zone-label">IST (UTC+5:30)</span>
              </div>

              <div className="footer-available-badge">
                <span className="live-status-dot"></span>
                <span>Available for freelance & full-time roles</span>
              </div>
            </div>
          </div>
        </div>

        {/* Watermark Branding with Glowing Aura & Sequential Neon Letters */}
        <div className="footer-watermark-wrapper">
          <div className="footer-glow-aura" aria-hidden="true" />
          <div className="footer-watermark" aria-label="DEEP">
            <span className="watermark-letter" style={{ animationDelay: '0s' }}>D</span>
            <span className="watermark-letter" style={{ animationDelay: '0.25s' }}>E</span>
            <span className="watermark-letter" style={{ animationDelay: '0.5s' }}>E</span>
            <span className="watermark-letter" style={{ animationDelay: '0.75s' }}>P</span>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <button
        className={`back-to-top-fab ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={28} />
      </button>
    </footer>
  );
}