import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowUpRight, ArrowDownToLine } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ activeTab, setActiveTab, onOpenContact, onOpenResume }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { profile } = portfolioData;

  // Scroll-aware behavior: shrink after a bit, hide on scroll-down / re-pin on scroll-up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      setHidden(y > 200 && y > lastScrollY.current);
      lastScrollY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when overlay menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleBrandClick = () => {
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuItems = [
    { id: 'home', num: '01', label: 'Home', action: () => handleNavClick('home') },
    { id: 'work', num: '02', label: `Works (${portfolioData.projects?.length || 0})`, action: () => handleNavClick('work') },
    { id: 'experience', num: '03', label: `Experience (${portfolioData.experiences?.length || 0})`, action: () => {
      setIsMenuOpen(false);
      setActiveTab('home', 'experience-section');
    } },
    { id: 'blog', num: '04', label: `Thoughts (${portfolioData.thoughts?.length || 0})`, action: () => handleNavClick('blog') },
    { id: 'contact', num: '05', label: 'Contact', action: () => { setIsMenuOpen(false); onOpenContact(); } }
  ];

  return (
    <>
      {/* Floating Capsule Header Pill */}
      <header
        className={`navbar-floating-capsule ${scrolled ? 'nav-scrolled' : ''} ${hidden ? 'nav-hidden' : ''}`}
      >
        <button className="nav-brand-btn" onClick={handleBrandClick} aria-label="Go to homepage">
          <span className="nav-brand-text">Deep</span>
        </button>

        <div className="nav-right-group">
          <button
            onClick={onOpenResume}
            className="nav-cv-chip"
            aria-label="Open Resume Viewer"
          >
            <ArrowDownToLine size={15} />
            <span>CV</span>
          </button>

          <button
            className="nav-menu-dots-btn"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMenuOpen}
            aria-controls="unique-menu"
          >
            <svg width="22" height="6" viewBox="0 0 22 6" fill="currentColor">
              <circle cx="3" cy="3" r="3" />
              <circle cx="11" cy="3" r="3" />
              <circle cx="19" cy="3" r="3" />
            </svg>
          </button>
        </div>
      </header>

      {/* Unique Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="unique-menu-overlay"
            id="unique-menu"
          >
            {/* Close Circle Button */}
            <motion.button
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              transition={{ duration: 0.25 }}
              className="menu-close-circle-btn"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} />
            </motion.button>

            {/* Staggered Navigation Items */}
            <div className="unique-menu-links-container">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="unique-menu-item-row"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <button
                    className={`unique-menu-link ${activeTab === item.id ? 'is-active' : ''}`}
                    onClick={item.action}
                  >
                    <span className="menu-num-badge">{item.num}</span>
                    <span className="menu-link-text">{item.label}</span>

                    <motion.span
                      animate={{
                        x: hoveredIndex === i ? 6 : 0,
                        opacity: hoveredIndex === i || activeTab === item.id ? 1 : 0
                      }}
                      className="menu-hover-arrow"
                    >
                      <ArrowRight size={28} />
                    </motion.span>
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Bottom Social Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.35 }}
              className="menu-overlay-footer"
            >
              {profile.socialLinks?.twitter && (
                <a href={profile.socialLinks.twitter} target="_blank" rel="noreferrer" className="menu-social-pill">
                  <span>Twitter</span> <ArrowUpRight size={14} />
                </a>
              )}
              {profile.socialLinks?.github && (
                <a href={profile.socialLinks.github} target="_blank" rel="noreferrer" className="menu-social-pill">
                  <span>GitHub</span> <ArrowUpRight size={14} />
                </a>
              )}
              {profile.socialLinks?.linkedin && (
                <a href={profile.socialLinks.linkedin} target="_blank" rel="noreferrer" className="menu-social-pill">
                  <span>LinkedIn</span> <ArrowUpRight size={14} />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}