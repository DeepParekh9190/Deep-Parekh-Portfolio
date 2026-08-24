import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const greetings = [
  "Hey!",
  "Hello!",
  "नमस्ते!",
  "કેમ છો!",
  "Bonjour!",
  "¡Hola!"
];

export default function Hero({ onOpenContact }) {
  const { profile } = portfolioData;
  const heroRef = useRef(null);

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' ? window.matchMedia('(max-width: 900px)').matches : false
  );

  useEffect(() => {
    const media = window.matchMedia('(max-width: 900px)');
    const handleMedia = (e) => setIsMobile(e.matches);
    media.addEventListener('change', handleMedia);
    return () => media.removeEventListener('change', handleMedia);
  }, []);

  const [displayText, setDisplayText] = useState("");
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentGreeting = greetings[greetingIndex];
    let timer;

    if (!isDeleting) {
      if (displayText.length < currentGreeting.length) {
        timer = setTimeout(() => {
          setDisplayText(currentGreeting.substring(0, displayText.length + 1));
        }, 120); // typing speed
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1800); // pause hold time
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentGreeting.substring(0, displayText.length - 1));
        }, 60); // backspacing speed
      } else {
        setIsDeleting(false);
        setGreetingIndex((prevIndex) => (prevIndex + 1) % greetings.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, greetingIndex]);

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
  const avatarFilter = useTransform(
    [avatarBrightness, avatarGrayscale],
    ([b, g]) => `brightness(${b}) grayscale(${g})`
  );

  return (
    <section ref={heroRef} className="hero-viewport-section" style={{ position: 'relative' }}>
      <div className="container">

        {isMobile ? (
          /* ===== MOBILE HERO: Two-screen scroll layout ===== */
          <div id="about-section">

            {/* ── SCREEN 1: Full viewport — ticker / title / ticker ── */}
            <div className="hero-mobile-screen1">

              {/* Accessible h1 */}
              <h1 className="m-sr-only">Deep Parekh – Frontend Developer</h1>

              {/* ── Top ribbon: left → right ── */}
              <div className="hero-m1-ticker-wrap" aria-hidden="true">
                <div className="hero-m1-ticker-track">
                  {['React.js', '·', 'Tailwind CSS', '·', 'Next.js', '·', 'JavaScript', '·', 'Framer Motion', '·', 'Vite', '·',
                    'React.js', '·', 'Tailwind CSS', '·', 'Next.js', '·', 'JavaScript', '·', 'Framer Motion', '·', 'Vite', '·']
                    .map((item, i) => (
                      <span key={i} className={item === '·' || item === '★' ? 'ticker-dot' : 'ticker-item'}>{item}</span>
                    ))}
                </div>
              </div>

               {/* ── Center: title + pill ── */}
              <div className="hero-m1-content">
                <div className="hero-m1-title-wrap">
                  <div className="hero-m1-word-clip">
                    <p className="hero-m1-word" aria-hidden="true">
                      {'FRONTEND'.split('').map((char, index) => (
                        <motion.span
                          key={index}
                          className="split-char"
                          initial={{ y: '115%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          transition={{
                            duration: 0.75,
                            delay: 0.1 + index * 0.04,
                            ease: [0.16, 1, 0.3, 1]
                          }}
                          whileHover={{
                            scale: 1.25,
                            y: -8,
                            transition: { type: 'spring', stiffness: 450, damping: 15 }
                          }}
                          whileTap={{
                            scale: 1.35,
                            y: -12,
                            rotate: index % 2 === 0 ? 6 : -6,
                            transition: { type: 'spring', stiffness: 500, damping: 12 }
                          }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </p>
                  </div>
                  <div className="hero-m1-word-clip">
                    <p className="hero-m1-word" aria-hidden="true">
                      {'DEVELOPER'.split('').map((char, index) => (
                        <motion.span
                          key={index}
                          className="split-char"
                          initial={{ y: '115%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          transition={{
                            duration: 0.75,
                            delay: 0.38 + index * 0.04,
                            ease: [0.16, 1, 0.3, 1]
                          }}
                          whileHover={{
                            scale: 1.25,
                            y: -8,
                            transition: { type: 'spring', stiffness: 450, damping: 15 }
                          }}
                          whileTap={{
                            scale: 1.35,
                            y: -12,
                            rotate: index % 2 === 0 ? -6 : 6,
                            transition: { type: 'spring', stiffness: 500, damping: 12 }
                          }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </p>
                  </div>
                </div>

                {/* Available badge */}
                <motion.div
                  className="hero-m1-avail-pill"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.75 }}
                >
                  <span className="hero-m1-badge-dot" />
                  <span>Available for work</span>
                </motion.div>
              </div>

              {/* ── Bottom ribbon: right → left ── */}
              <div className="hero-m1-ticker-wrap" aria-hidden="true">
                <div className="hero-m1-ticker-track hero-m1-ticker-reverse">
                  {['Frontend Dev', '★', 'UI Designer', '★', 'Open to Work', '★', 'BCA 2026', '★', 'Clean Code', '★', 'Rajkot, India', '★',
                    'Frontend Dev', '★', 'UI Designer', '★', 'Open to Work', '★', 'BCA 2026', '★', 'Clean Code', '★', 'Rajkot, India', '★']
                    .map((item, i) => (
                      <span key={i} className={item === '·' || item === '★' ? 'ticker-dot' : 'ticker-item'}>{item}</span>
                    ))}
                </div>
              </div>

            </div>

            {/* ── SCREEN 2: Bio + Image + Content ── */}
            <div className="hero-mobile-screen2">

              {/* Greeting + bio title */}
              <motion.div
                className="hero-mobile-greeting-block"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="hero-hey-text hero-mobile-hey">
                  <span>{displayText}</span>
                  <span className="typewriter-cursor">|</span>
                </h2>
                <p className="hero-mobile-bio-subtitle">{profile.bioTitle}</p>
              </motion.div>

              {/* Avatar image — Zoom Out Reveal */}
              <motion.div
                className="hero-mobile-img-outer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <div className="hero-mobile-img-card">
                  {/* Image zooms out from 1.4 → 1 */}
                  <motion.img
                    src={profile.avatar}
                    alt={profile.name}
                    className="hero-avatar-photo"
                    fetchpriority="high"
                    decoding="async"
                    initial={{ scale: 1.4 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1.4, ease: [0.33, 1, 0.68, 1] }}
                  />
                  {/* Glint sweep at 0.8s */}
                  <div className="hero-mobile-img-shimmer" aria-hidden="true" />
                  {/* Corner label */}
                  <div className="hero-img-label" aria-hidden="true">
                    <span className="hero-m1-badge-dot" style={{ width: 6, height: 6 }} />
                    <span>Deep Parekh</span>
                  </div>
                </div>
              </motion.div>


              {/* Bio paragraphs + CTA */}
              <motion.div
                className="hero-mobile-bio-block"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="hero-right-paragraph">{profile.bioParagraph1}</p>
                <p className="hero-right-paragraph" style={{ marginTop: '14px' }}>{profile.bioParagraph2}</p>
                <button className="hero-get-started-btn hero-mobile-cta" onClick={onOpenContact}>
                  <span>Get Started</span>
                  <span className="btn-arrow-box">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </motion.div>

            </div>
          </div>

        ) : (
          /* ===== DESKTOP HERO: Original split layout ===== */
          <>
            {/* 1. Top Cover Fold: Title, Meta, and Interactive Draggable Badges */}
            <div className="hero-cover-screen">

              {/* Interactive Draggable Accent 1 (Top-Left Star with continuous 360° rotation + float) */}
              <motion.div
                drag
                dragSnapToOrigin={true}
                dragElastic={0.35}
                animate={{
                  rotate: [0, 360],
                  y: [0, -12, 0],
                }}
                transition={{
                  rotate: { duration: 20, ease: "linear", repeat: Infinity },
                  y: { duration: 4, ease: "easeInOut", repeat: Infinity },
                }}
                whileDrag={{ scale: 1.18, cursor: 'grabbing' }}
                whileHover={{ scale: 1.1 }}
                className="hero-draggable-badge hero-badge-top-left"
              >
                <img
                  src="/assets/ele1.avif"
                  alt="Star Accent"
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="draggable-badge-img"
                />
              </motion.div>

              {/* Centered FRONTEND DEVELOPER Title */}
              <h1 className="hero-centered-title">
                <span className="title-line">FRONTEND</span>
                <span className="title-line">DEVELOPER</span>
              </h1>

              {/* Interactive Draggable Accent 2 (Bottom-Right Lightning with continuous flip/sway + float) */}
              <motion.div
                drag
                dragSnapToOrigin={true}
                dragElastic={0.35}
                animate={{
                  rotate: [0, -16, 16, 0],
                  scale: [1, 1.08, 1],
                  y: [0, -14, 0],
                }}
                transition={{
                  rotate: { duration: 5, ease: "easeInOut", repeat: Infinity },
                  scale: { duration: 3.5, ease: "easeInOut", repeat: Infinity },
                  y: { duration: 4.5, ease: "easeInOut", repeat: Infinity, delay: 0.6 },
                }}
                whileDrag={{ scale: 1.18, cursor: 'grabbing' }}
                whileHover={{ scale: 1.1 }}
                className="hero-draggable-badge hero-badge-bottom-right"
              >
                <img
                  src="/assets/ele2.avif"
                  alt="Lightning Accent"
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
                {/* Left Column */}
                <div className="hero-col-left">
                  <div className="hero-hey-wrapper">
                    <h2
                      className="hero-hey-text"
                      style={{
                        margin: 0,
                        whiteSpace: 'nowrap',
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        left: 0,
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      <span>{displayText}</span>
                      <span className="typewriter-cursor">|</span>
                    </h2>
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
                        filter: avatarFilter,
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

                {/* Right Column */}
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
          </>
        )}

      </div>
    </section>
  );
}