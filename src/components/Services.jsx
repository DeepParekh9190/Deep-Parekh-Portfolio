import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Services() {
  const { services } = portfolioData;

  return (
    <section id="services-section" className="section-wrapper">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Services
        </motion.h2>

        <div className="services-list">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              className="service-row"
              /* Alternate: odd rows from left, even rows from right */
              initial={{ opacity: 0, x: i % 2 === 0 ? -48 : 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
            >
              <h3 className="service-row-title">{service.title}</h3>
              <div className="service-row-tags">
                {service.tags.join(' • ')}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}