import React from 'react';
import { User } from 'lucide-react';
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
              <div className="testimonial-avatar-icon" aria-hidden="true">
                <User size={20} />
              </div>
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