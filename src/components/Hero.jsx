import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const greetings = [
  "Hey!",
  "Hello!",
  "नमस्ते!",
  "કેમ છો!",
  "नमस्कार!",
  "Bonjour!",
  "¡Hola!"
];

export default function Hero({ onOpenContact }) {
  const { profile } = portfolioData;
  const heroRef = useRef(null);

  const [currentGreetingIndex, setCurrentGreetingIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGreetingIndex((prevIndex) => (prevIndex + 1) % greetings.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  // Framer Motion scroll transforms (Image animates from cover fold down into bio grid center)
  const avatarY = useTransform(scrollYProgress, [0, 0.45], [-520, 0]);
  const avatarRotateY = useTransform(scrollYProgress, [0, 0.22, 0.45], [0, 90, 0]);
  const avatarScale = useTransform(scrollYProgress, [0, 0.22, 0.45], [0.65, 1.05, 1.0]);
  const avatarGrayscale = useTransform(scrollYProgress, [0, 0.35], [0.9, 0]);
  const avatarBrightness = useTransform(scrollYProgress, [0, 0.35], [0.35, 1.0]);
  const avatarOpacity = useTransform(scrollYProgress, [0, 0.35], [0.15, 1.0]);

  return (
    <section ref={heroRef} className="hero-viewport-section">
      <div className="container">

        {/* 1. Top Cover Fold: Title, Meta, and Interactive Draggable Badges */}
        <div className="hero-cover-screen">

          {/* Interactive Draggable Element 1 (Top-Left) */}
          <motion.div
            drag
            dragConstraints={{ left: -120, right: 380, top: -80, bottom: 400 }}
            dragElastic={0.2}
            whileDrag={{ scale: 1.15, rotate: 6, cursor: 'grabbing' }}
            className="hero-draggable-badge hero-badge-top-left"
          >
            <img
              src="/assets/ele1.avif"
              alt="Draggable Badge 1"
              draggable={false}
              loading="lazy"
              decoding="async"
              className="draggable-badge-img"
            />
          </motion.div>

          {/* Centered FRONTEND DEVELOPER Title (In Front z-index: 10) */}
          <h1 className="hero-centered-title">
            <span className="title-line">FRONTEND</span>
            <span className="title-line">DEVELOPER</span>
          </h1>

          {/* Interactive Draggable Element 2 (Bottom-Right) */}
          <motion.div
            drag
            dragConstraints={{ left: -380, right: 120, top: -400, bottom: 80 }}
            dragElastic={0.2}
            whileDrag={{ scale: 1.15, rotate: -6, cursor: 'grabbing' }}
            className="hero-draggable-badge hero-badge-bottom-right"
          >
            <img
              src="/assets/ele2.avif"
              alt="Draggable Badge 2"
              draggable={false}
              loading="lazy"
              decoding="async"
              className="draggable-badge-img"
            />
          </motion.div>

          {/* Bottom Meta Bar */}
          <div className="hero-meta-footer">
            <span className="hero-copyright">©2026</span>
            <span className="hero-since-tag">{profile.metaTag}</span>
          </div>
        </div>

        {/* 2. Below-The-Fold Bio Section */}
        <div id="about-section" className="hero-bio-section">
          <div className="hero-3col-grid">
            {/* Left Column: Top-left 'Hey!' & Bottom-left bio */}
            <div className="hero-col-left">
              <div style={{ height: 'clamp(3.8rem, 6.8vw, 6.8rem)', overflow: 'hidden', display: 'flex', alignItems: 'center', width: '100%', position: 'relative' }}>
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={greetings[currentGreetingIndex]}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}

                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="hero-hey-text"
                    style={{ margin: 0, whiteSpace: 'nowrap', position: 'absolute', left: 0 }}
                  >
                    {greetings[currentGreetingIndex]}
                  </motion.h2>
                </AnimatePresence>
              </div>
              <p className="hero-left-bio">
                {profile.bioTitle}
              </p>
            </div>

            {/* Center Column: Avatar Image Card */}
            <div className="hero-col-center">
              <div className="avatar-3d-perspective-box">
                <motion.div
                  style={{
                    y: avatarY,
                    rotateY: avatarRotateY,
                    scale: avatarScale,
                    opacity: avatarOpacity,
                    filter: useTransform(
                      [avatarBrightness, avatarGrayscale],
                      ([b, g]) => `brightness(${b}) grayscale(${g})`
                    ),
                    transformStyle: 'preserve-3d'
                  }}
                  className="hero-3d-flip-avatar-card"
                >
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="hero-avatar-photo"
                    fetchpriority="high"
                    decoding="async"
                  />
                </motion.div>
              </div>
            </div>

            {/* Right Column: Bottom-right work description & CTA */}
            <div className="hero-col-right">
              <p className="hero-right-paragraph">
                {profile.bioParagraph1}
              </p>
              <p className="hero-right-paragraph" style={{ marginTop: '16px' }}>
                {profile.bioParagraph2}
              </p>

              <button className="hero-get-started-btn" onClick={onOpenContact}>
                <span>Get Started</span>
                <span className="btn-arrow-box">
                  <ArrowUpRight size={16} />
                </span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}