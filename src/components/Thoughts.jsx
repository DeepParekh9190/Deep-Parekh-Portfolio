import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Thoughts({ isFullView, onSelectThought, onViewAllBlog }) {
  const { thoughts } = portfolioData;

  return (
    <section id="blog-section" className="section-wrapper container">
      <div className="projects-header">
        <div>
          <h2 className="section-title" style={{ marginBottom: isFullView ? '12px' : '0' }}>
            {isFullView ? 'My Brightest Thoughts' : 'Thoughts'}
          </h2>
          {isFullView && (
            <p style={{ fontSize: '16px', color: '#666666', maxWidth: '600px' }}>
              Discover ideas, perspectives, and creative thinking shaped by our work in brand identity and art direction.
            </p>
          )}
        </div>
      </div>

      <div className="thoughts-grid">
        {thoughts.map((thought) => (
          <div
            key={thought.id}
            className="thought-card"
            onClick={() => onSelectThought(thought)}
          >
            <img
              src={thought.image}
              alt={thought.title}
              className="thought-card-bg"
              loading="lazy"
              decoding="async"
            />
            <div className="thought-content">
              <div className="thought-date">{thought.date}</div>
              <h3 className="thought-title">{thought.title}</h3>
              <p className="thought-subtitle">{thought.subtitle}</p>
            </div>
          </div>
        ))}

        {!isFullView && (
          <div className="thought-callout-card">
            <h3 className="thought-callout-title">
              Read my thoughts on frontend engineering, animations, and modern web development.
            </h3>

            <button
              className="link-btn"
              style={{ color: '#ffffff', marginTop: '32px' }}
              onClick={onViewAllBlog}
            >
              <span>View All Work</span>
              <ArrowUpRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}