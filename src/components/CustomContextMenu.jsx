import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, 
  User, 
  Sparkles, 
  Award, 
  Send, 
  FileText, 
  Copy, 
  Check, 
  ArrowUpRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CustomContextMenu({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);
  const [timeString, setTimeString] = useState('');
  const menuRef = useRef(null);

  // Live time ticker in IST (Rajkot, India)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Disable custom context menu on touch / mobile devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleContextMenu = (e) => {
      e.preventDefault();
      
      const menuWidth = 240;
      const menuHeight = 420;

      let x = e.clientX;
      let y = e.clientY;

      if (x + menuWidth > window.innerWidth) {
        x = window.innerWidth - menuWidth - 12;
      }
      if (y + menuHeight > window.innerHeight) {
        y = window.innerHeight - menuHeight - 12;
      }

      setPosition({ x, y });
      setIsOpen(true);
    };

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }

      if (!isOpen) return;

      const key = e.key.toUpperCase();
      if (key === 'W') {
        handleScrollTo('works-section');
      } else if (key === 'A') {
        handleScrollTo('about-section');
      } else if (key === 'S') {
        handleScrollTo('services-section');
      } else if (key === 'C') {
        handleScrollTo('certifications-section');
      } else if (key === 'M') {
        setIsOpen(false);
        onOpenContact();
      } else if (key === 'R') {
        handleDownloadCV();
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('click', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('click', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleScrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setIsOpen(false);
    }, 1200);
  };

  const handleDownloadCV = () => {
    setIsOpen(false);
    const link = document.createElement('a');
    link.href = portfolioData.profile.cv;
    link.download = 'DeepParekh_Resume_2026.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          className="custom-context-menu"
          style={{ top: position.y, left: position.x }}
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Neon Ambient Line */}
          <div className="ctx-ambient-bar" />

          {/* Header Branding & Live IST Clock */}
          <div className="ctx-header">
            <div>
              <span className="ctx-brand-title">Deep Parekh</span>
              <div className="ctx-location-tag">
                <span className="ctx-live-dot" />
                <span>RAJKOT • {timeString}</span>
              </div>
            </div>
            <span className="ctx-brand-badge">V2.6</span>
          </div>

          <div className="ctx-divider" />

          {/* Quick Navigation Section with Key Hints */}
          <div className="ctx-group">
            <button className="ctx-item" onClick={() => handleScrollTo('works-section')}>
              <FolderGit2 size={15} />
              <span>Featured Works</span>
              <kbd className="ctx-kbd">W</kbd>
            </button>
            <button className="ctx-item" onClick={() => handleScrollTo('about-section')}>
              <User size={15} />
              <span>About Deep</span>
              <kbd className="ctx-kbd">A</kbd>
            </button>
            <button className="ctx-item" onClick={() => handleScrollTo('services-section')}>
              <Sparkles size={15} />
              <span>Services & Skills</span>
              <kbd className="ctx-kbd">S</kbd>
            </button>
            <button className="ctx-item" onClick={() => handleScrollTo('certifications-section')}>
              <Award size={15} />
              <span>Certifications</span>
              <kbd className="ctx-kbd">C</kbd>
            </button>
          </div>

          <div className="ctx-divider" />

          {/* Action Items */}
          <div className="ctx-group">
            <button className="ctx-item ctx-item-accent" onClick={() => { setIsOpen(false); onOpenContact(); }}>
              <Send size={15} />
              <span>Send a Message</span>
              <kbd className="ctx-kbd ctx-kbd-accent">M</kbd>
            </button>
            <button className="ctx-item" onClick={handleDownloadCV}>
              <FileText size={15} />
              <span>Download CV</span>
              <kbd className="ctx-kbd">R</kbd>
            </button>
            <button className="ctx-item" onClick={handleCopyLink}>
              {copied ? <Check size={15} color="#22c55e" /> : <Copy size={15} />}
              <span>{copied ? 'Link Copied!' : 'Copy Page Link'}</span>
            </button>
          </div>

          <div className="ctx-divider" />

          {/* External Social Links */}
          <div className="ctx-group">
            <a 
              href={portfolioData.profile.socialLinks.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="ctx-item"
              onClick={() => setIsOpen(false)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              <span>GitHub</span>
              <ArrowUpRight size={13} className="ctx-arrow" />
            </a>
            <a 
              href={portfolioData.profile.socialLinks.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="ctx-item"
              onClick={() => setIsOpen(false)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              <span>LinkedIn</span>
              <ArrowUpRight size={13} className="ctx-arrow" />
            </a>
          </div>

          <div className="ctx-footer-hint">
            Press <kbd>ESC</kbd> or click anywhere to close
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
