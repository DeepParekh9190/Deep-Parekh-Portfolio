import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function MagneticCursor() {
  const [cursorType, setCursorType] = useState('default'); // 'default' | 'hover' | 'project'
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for follower ring & floating badge
  const springConfig = { damping: 26, stiffness: 320, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Hide custom cursor on mobile / touch screens or reduced-motion preference
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    setIsVisible(true);

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const projectTarget = e.target.closest('.project-card, .project-swipe-card, .project-live-btn');
      if (projectTarget) {
        setCursorType('project');
        return;
      }

      const buttonTarget = e.target.closest('button, a, .thought-card, .social-icon-btn, .footer-pill, input, textarea');
      if (buttonTarget) {
        setCursorType('hover');
        return;
      }

      setCursorType('default');
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  const isProject = cursorType === 'project';
  const isHover = cursorType === 'hover';

  return (
    <>
      {/* Outer Spring Follower Ring / Floating Project Arrow Badge */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          display: 'grid',
          placeItems: 'center',
          pointerEvents: 'none',
        }}
        animate={{
          scale: isProject ? 1.35 : isHover ? 1.8 : 1,
          width: isProject ? 46 : 36,
          height: isProject ? 46 : 36,
          backgroundColor: isProject ? 'rgba(17, 17, 17, 1)' : isHover ? 'rgba(17, 17, 17, 0.08)' : 'rgba(17, 17, 17, 0)',
          borderColor: isProject ? 'rgba(17, 17, 17, 1)' : isHover ? 'rgba(17, 17, 17, 0.6)' : 'rgba(17, 17, 17, 0.35)',
          boxShadow: isProject ? '0 10px 25px rgba(0, 0, 0, 0.28)' : '0 0 0 rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.2 }}
        className="magnetic-cursor-ring"
      >
        {isProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.15 }}
            style={{ display: 'grid', placeItems: 'center' }}
          >
            <ArrowUpRight size={20} color="#ffffff" />
          </motion.div>
        )}
      </motion.div>

      {/* Center Precise Dot (hidden on project hover) */}
      {!isProject && (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            scale: isHover ? 0.5 : 1,
            opacity: isHover ? 0.6 : 1,
          }}
          transition={{ duration: 0.15 }}
          className="magnetic-cursor-dot"
        />
      )}
    </>
  );
}
