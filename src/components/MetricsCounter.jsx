import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Layers, Award, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Count up component that animates numbers when in view
function AnimatedNumber({ value, suffix = '', decimals = 0 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const targetValue = parseFloat(value);

  useEffect(() => {
    if (!isInView) return;

    let startTimestamp = null;
    const duration = 1600; // ms

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = easedProgress * targetValue;
      setDisplayValue(current);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isInView, targetValue]);

  return (
    <span ref={ref}>
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function MetricsCounter() {
  const stats = [
    { label: "Production Websites Shipped", target: 10, suffix: "+", decimals: 0, icon: Layers, description: "Real client projects & web apps" },
    { label: "Responsiveness & Speed Boost", target: 30, suffix: "%", decimals: 0, icon: TrendingUp, description: "Mobile optimization & CLS reduction" },
    { label: "Academic CGPA Distinction", target: 8.12, suffix: "", decimals: 2, icon: Award, description: "Atmiya University BCA Degree" },
    { label: "Engineering Certifications", target: 9, suffix: "+", decimals: 0, icon: Sparkles, description: "Anthropic, OpenAI & NSDC certified" }
  ];

  return (
    <section className="metrics-section container" style={{ margin: '60px auto 40px auto' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        style={{
          background: 'linear-gradient(135deg, #18181b 0%, #111113 100%)',
          borderRadius: '24px',
          padding: '40px 36px',
          color: '#FFFFFF',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '32px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Animated ambient background pulse */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            position: 'absolute',
            top: '-40%',
            right: '-10%',
            width: '350px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, transparent 70%)',
            pointerEvents: 'none',
            borderRadius: '50%'
          }}
        />

        {stats.map((stat, idx) => {
          const IconComp = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                borderRight: idx < stats.length - 1 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
                paddingRight: '20px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(16, 185, 129, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10B981',
                    border: '1px solid rgba(16, 185, 129, 0.25)'
                  }}
                >
                  <IconComp size={20} />
                </div>

                <span style={{ fontSize: '38px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.03em', lineHeight: 1, fontFamily: 'var(--font-display)' }}>
                  <AnimatedNumber value={stat.target} suffix={stat.suffix} decimals={stat.decimals} />
                </span>
              </div>

              <div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#ECEAE6' }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '2px' }}>
                  {stat.description}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
