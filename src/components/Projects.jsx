import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects({ isFullView, onSelectProject, onViewAllWorks }) {
  const projectsList = isFullView
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.featured);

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
    </section>
  );
}