import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Projects({ isFullView, onSelectProject, onViewAllWorks }) {
  const projectsList = isFullView
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.featured);

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' ? window.matchMedia('(max-width: 900px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <section id="works-section" className="section-wrapper container">
      <div className="projects-header">
        <div>
          <h2 className="section-title" style={{ marginBottom: isFullView ? '12px' : '0' }}>
            {isFullView ? 'My Brightest Creations' : 'Featured Projects'}
          </h2>
          {isFullView && (
            <p style={{ fontSize: '16px', color: '#666666', maxWidth: '600px' }}>
              A showcase of my latest projects, highlighting thoughtful design, clear strategy, and impactful results.
            </p>
          )}
        </div>

        {!isFullView && (
          <button className="link-btn" onClick={onViewAllWorks}>
            <span>View All Work</span>
            <ArrowUpRight size={18} />
          </button>
        )}
      </div>

      {/* ── Mobile: horizontal swipe carousel ── */}
      {isMobile ? (
        <div className="projects-swipe-wrap">
          <div className="projects-swipe-track">
            {projectsList.map((project, i) => (
              <motion.div
                key={project.id}
                className="project-swipe-card"
                onClick={() => onSelectProject(project)}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="project-swipe-image">
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                  <div className="project-swipe-overlay">
                    <span className="project-swipe-open"><ArrowUpRight size={16} /></span>
                  </div>
                </div>
                <div className="project-swipe-meta">
                  <h3 className="project-swipe-title">{project.title}</h3>
                  <p className="project-swipe-cat">{project.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Drag hint */}
          <p className="projects-swipe-hint">← Swipe to explore →</p>
        </div>
      ) : (
        /* ── Desktop: original grid ── */
        <div className="projects-grid">
          {projectsList.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => onSelectProject(project)}
            >
              <div className="project-image-box">
                <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
              </div>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-category">{project.category}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}