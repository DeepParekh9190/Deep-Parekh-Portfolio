import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

export default function Experience() {
  const { experiences } = portfolioData;

  if (!experiences || experiences.length === 0) return null;

  return (
    <section id="experience-section" className="experience-section container" style={{ padding: '80px 0' }}>
      {/* Section Header */}
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '48px' }}
      >
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: '#111111', color: '#FFFFFF', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>
            <Briefcase size={14} color="#10B981" />
            <span>CAREER & WORK EXPERIENCE</span>
          </div>
          <h2 className="section-title" style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, letterSpacing: '-0.02em', color: '#111111' }}>
            Work Experience
          </h2>
          <p style={{ fontSize: '16px', color: '#666666', maxWidth: '580px', marginTop: '8px', lineHeight: 1.6 }}>
            Hands-on agency & technical work delivering high-performance web applications and operations.
          </p>
        </div>
      </motion.div>

      {/* Timeline Wrapper */}
      <div className="experience-timeline-container" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            className="experience-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={index}
            variants={fadeUp}
            style={{
              background: '#161616',
              borderRadius: '24px',
              padding: '36px',
              color: '#FFFFFF',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.2)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Header / Company & Role Info */}
            <div className="exp-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#FFFFFF', margin: 0 }}>
                    {exp.role}
                  </h3>
                  {exp.isCurrent && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: '100px', background: 'rgba(16, 185, 129, 0.15)', color: '#10B981', fontSize: '12px', fontWeight: 600, border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
                      Present Role
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px', color: 'rgba(255, 255, 255, 0.7)', fontSize: '15px', fontWeight: 500, flexWrap: 'wrap' }}>
                  <span style={{ color: '#ECEAE6', fontWeight: 600 }}>{exp.company}</span>
                  <span>•</span>
                  <span>{exp.companyType}</span>
                </div>
              </div>

              {/* Date & Location Badges */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.06)', padding: '6px 14px', borderRadius: '100px', fontSize: '13px', color: '#ECEAE6', fontWeight: 500 }}>
                  <Calendar size={14} color="#10B981" />
                  <span>{exp.period}</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'rgba(255, 255, 255, 0.5)' }}>
                  <MapPin size={13} />
                  <span>{exp.location}</span>
                </div>
              </div>
            </div>

            {/* Overview Paragraph */}
            <p style={{ fontSize: '15px', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6, marginBottom: '24px' }}>
              {exp.description}
            </p>

            {/* Key Achievements Bullet List */}
            <div style={{ marginBottom: '28px' }}>
              <h4 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255, 255, 255, 0.4)', fontWeight: 700, marginBottom: '14px' }}>
                Key Responsibilities & Impact
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {exp.highlights.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '14px', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.5 }}>
                    <CheckCircle2 size={18} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills & Tech Stack Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.4)', fontWeight: 600, marginRight: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Technologies & Tools:
              </span>
              {exp.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    padding: '4px 12px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    color: '#ECEAE6',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
