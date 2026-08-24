import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

// Single Word Scroll Reveal Component
function ScrollWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1.0]);
  const color = useTransform(progress, range, ['rgba(17, 17, 17, 0.22)', 'rgba(17, 17, 17, 0.98)']);

  return (
    <motion.span
      style={{ opacity, color, display: 'inline-block', marginRight: '0.28em' }}
    >
      {children}
    </motion.span>
  );
}

export default function StatementBanner() {
  const targetRef = useRef(null);
  const text = portfolioData.profile.missionStatement;
  const words = text.split(' ');

  // Complete word reveal by the time section reaches center of viewport
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 0.9', 'center 0.55']
  });

  return (
    <section ref={targetRef} className="statement-banner" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="statement-text">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            return (
              <ScrollWord key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </ScrollWord>
            );
          })}
        </h2>
      </div>
    </section>
  );
}
