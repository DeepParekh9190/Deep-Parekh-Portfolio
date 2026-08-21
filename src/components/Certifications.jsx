import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications-section" className="section-wrapper container">
      <div className="projects-header">
        <div>
          <h2 className="section-title">Licenses & Certifications</h2>
          <p style={{ fontSize: '16px', color: '#666666', maxWidth: '560px' }}>
            Continuous learning across AI, LLM tooling, and modern frontend engineering.
          </p>
        </div>
      </div>

      <div className="certifications-grid">
        {certifications.map((cert, i) => (
          <motion.div
            className="certification-card"
            key={cert.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={i}
            variants={fadeUp}
          >
            <div className="cert-card-top">
              <span className="cert-issuer-badge">
                <BadgeCheck size={18} />
                {cert.issuer}
              </span>
              <a
                href={cert.verifyUrl || cert.issuerUrl}
                target="_blank"
                rel="noreferrer"
                className="cert-external-link"
                aria-label={`Verify ${cert.title} credential`}
              >
                <ArrowUpRight size={16} />
              </a>
            </div>

            <h3 className="cert-title">{cert.title}</h3>

            <div className="cert-meta">
              <span>Issued {cert.issued}</span>
              <span className="cert-credential">Credential ID: {cert.credentialId}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}