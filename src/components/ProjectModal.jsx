import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Calendar, User, Wrench, CheckCircle } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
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

  // Lock body scroll when project modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="modal-content-box"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div style={{ marginBottom: '24px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            {project.category}
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: 700, margin: '8px 0 16px' }}>
            {project.title}
          </h2>

          <div style={{ width: '100%', aspectRatio: '16/9', borderRadius: '20px', overflow: 'hidden', margin: '20px 0 32px' }}>
            <img src={project.innerImage || project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>

        <div className="project-modal-grid">
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>Overview</h3>
            <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#333333' }}>
              {project.overview}
            </p>

            {project.deliverables && (
              <div style={{ marginTop: '24px' }}>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Key Deliverables</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {project.deliverables.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#333333' }}>
                      <CheckCircle size={16} color="#111111" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: 'rgba(0,0,0,0.03)', padding: '24px', borderRadius: '20px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                <User size={14} /> <span>Role</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px' }}>{project.role}</div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                <Calendar size={14} /> <span>Year</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px' }}>{project.year}</div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                <Wrench size={14} /> <span>Tools</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                {project.tools?.map((tool, i) => (
                  <span key={i} style={{ background: '#111111', color: '#ffffff', fontSize: '11px', fontWeight: 600, padding: '3px 8px', borderRadius: '6px' }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-live-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: '#111111',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '14px',
                  padding: '12px',
                  borderRadius: '12px',
                  marginTop: '12px'
                }}
              >
                <span>Live Preview</span>
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
