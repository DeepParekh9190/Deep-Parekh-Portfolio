import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// shortcut: the preview is a rendered image; regenerate it if the PDF changes.
const resumePages = ['/assets/resume_page_1.jpg'];

export default function ResumeModal({ isOpen, onClose }) {
  const pdfUrl = portfolioData.profile.cv;

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when resume modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="resume-modal-overlay-wrapper">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="resume-modal-overlay"
          onClick={onClose}
        />

        {/* Modal content body */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="resume-modal-card"
        >
          {/* Toolbar: print, download, close */}
          <div className="resume-modal-toolbar">
            <div className="toolbar-actions">
              <button
                onClick={() => window.print()}
                className="toolbar-btn btn-print"
                title="Print Resume"
              >
                <Printer size={16} />
                <span>Print CV</span>
              </button>

              <a
                href={pdfUrl}
                download="Deep_Parekh_Resume_.pdf"
                className="toolbar-btn btn-download"
                title="Download CV PDF"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>

              <button
                onClick={onClose}
                className="toolbar-close-btn"
                title="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Full resume pages, scaled to the modal width */}
          <div className="resume-paper-container">
            {resumePages.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`Deep Parekh Resume - Page ${index + 1}`}
                className="resume-page-image"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
