import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, Clock } from 'lucide-react';

export default function BlogModal({ thought, onClose }) {
  // Listen for Escape key press to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Lock body scroll when blog modal is open
  useEffect(() => {
    if (thought) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [thought]);

  if (!thought) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={thought.title}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="modal-content-box"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close article">
          <X size={20} />
        </button>

        <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={14} /> {thought.date}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={14} /> {thought.readTime}
          </span>
        </div>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 700, lineHeight: 1.2, marginBottom: '16px' }}>
          {thought.title}
        </h2>

        <p style={{ fontSize: '16px', color: '#555555', marginBottom: '28px', fontStyle: 'italic' }}>
          {thought.subtitle}
        </p>

        {thought.image && (
          <div style={{ width: '100%', height: '320px', borderRadius: '20px', overflow: 'hidden', marginBottom: '32px' }}>
            <img src={thought.image} alt={thought.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        <div style={{ fontSize: '15px', lineHeight: 1.7, color: '#222222', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {thought.content.trim().split(/\n\s*\n/).map((block, index) => {
            const text = block.trim();
            return text.startsWith('### ')
              ? <h3 key={index} style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: 700, marginTop: '8px' }}>{text.slice(4)}</h3>
              : <p key={index}>{text}</p>;
          })}
        </div>
      </motion.div>
    </div>
  );
}
