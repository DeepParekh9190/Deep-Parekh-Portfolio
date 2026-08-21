import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Testimonials() {
  return (
    <section className="section-wrapper container">
      <h2 className="section-title">Testimonials</h2>

      <div className="testimonials-grid">
        {portfolioData.testimonials.map((item) => (
          <div key={item.id} className="testimonial-card">
            <p className="testimonial-quote">"{item.quote}"</p>

            <div className="testimonial-author">
              <img
                src={item.avatar}
                alt={item.author}
                className="testimonial-avatar"
              />
              <div>
                <h4 className="author-name">{item.author}</h4>
                <p className="author-role">{item.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}