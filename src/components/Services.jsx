import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Services() {
  const { services } = portfolioData;

  return (
    <section id="services-section" className="section-wrapper">
      <div className="container">
        <h2 className="section-title">Services</h2>

        <div className="services-list">
          {services.map((service) => (
            <div key={service.id} className="service-row">
              <h3 className="service-row-title">{service.title}</h3>
              <div className="service-row-tags">
                {service.tags.join(' • ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}