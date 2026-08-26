import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Palette, Cpu, Sparkles, Bot, Globe, Zap, CheckCircle2, Layers, ArrowUpRight, Terminal } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All Stack' },
  { id: 'frontend', label: 'Frontend Core' },
  { id: 'styling', label: 'Styling & Motion' },
  { id: 'integration', label: 'Tools & Deploy' },
  { id: 'ai', label: 'AI Superpowers' }
];

const bentoItems = [
  {
    id: 'react',
    title: 'React 19 & Modern React.js',
    category: 'frontend',
    badge: 'Core Superpower',
    level: 'Advanced',
    icon: Code2,
    color: '#61DAFB',
    description: 'Building modular, high-performance single-page applications with React 19, modern hooks, and clean state architecture.',
    highlights: ['React 19 Hooks & Suspense', 'Reusable Component Architecture', 'Clean State & Context Management'],
    codeSnippet: 'const [state] = useActionState();'
  },
  {
    id: 'ai-tools',
    title: 'Claude & AI-Assisted Workflow',
    category: 'ai',
    badge: '3x Speed Multiplier',
    level: 'Daily Workflow',
    icon: Bot,
    color: '#A855F7',
    description: 'Leveraging Anthropic Claude Code, OpenAI & AI agents daily to architect, test, and ship production client apps 3x faster.',
    highlights: ['Anthropic Claude & ChatGPT', 'Prompt-to-Code Architecture', 'Automated QA & Refactoring'],
    codeSnippet: 'agent.build({ speed: "3x" });'
  },
  {
    id: 'tailwind',
    title: 'Tailwind CSS & Mobile-First UI',
    category: 'styling',
    badge: 'Utility CSS',
    level: 'Expert',
    icon: Palette,
    color: '#38BDF8',
    description: 'Crafting responsive, mobile-first designs with utility classes for maximum performance, clean CSS, and zero layout shifts.',
    highlights: ['Mobile-First Layouts', 'Custom CSS Tokens & Variables', 'Responsive Grid & Flexbox'],
    codeSnippet: '@layer utilities { .glow }'
  },
  {
    id: 'framer',
    title: 'Framer Motion & GSAP',
    category: 'styling',
    badge: 'Motion Physics',
    level: 'Advanced',
    icon: Sparkles,
    color: '#F02849',
    description: 'Engineering silky-smooth scroll physics, spring-based hover effects, and magnetic micro-interactions.',
    highlights: ['Spring Physics & Gestures', 'GSAP Scroll Triggers', 'Dark Glass Morphing Effects'],
    codeSnippet: 'motion.div whileHover={{ scale: 1.05 }}'
  },
  {
    id: 'javascript',
    title: 'Modern JavaScript (ES6+)',
    category: 'frontend',
    badge: 'Language Core',
    level: 'Advanced',
    icon: Cpu,
    color: '#F7DF1E',
    description: 'Writing clean, asynchronous ES6+ JavaScript code with strong DOM manipulation and structured object logic.',
    highlights: ['Async / Await & Fetch', 'DOM Manipulation & Events', 'ES6+ Modules & Functions'],
    codeSnippet: 'async fetch(api) => data;'
  },
  {
    id: 'apis',
    title: 'REST APIs & Real-Time Sync',
    category: 'integration',
    badge: 'Data Flow',
    level: 'Proficient',
    icon: Globe,
    color: '#10B981',
    description: 'Connecting frontend UI components with backend REST endpoints, live data visualizations, and client database forms.',
    highlights: ['RESTful Endpoint Integration', 'Real-Time State Synchronization', 'Robust Error Handlers'],
    codeSnippet: 'response = await api.get();'
  },
  {
    id: 'vite-vercel',
    title: 'Vite, Git & Vercel CI/CD',
    category: 'integration',
    badge: 'Infrastructure',
    level: 'Production',
    icon: Zap,
    color: '#FF007A',
    description: 'Bundling with Vite for instant HMR development and deploying via automated GitHub CI/CD pipelines to Vercel.',
    highlights: ['Vite Instant HMR Setup', 'GitHub Automated Releases', 'Cloudflare & Vercel Hosting'],
    codeSnippet: 'git push origin main → Deployed'
  }
];

// Single Bento Card with interactive mouse spotlight tracking
function BentoCard({ item, index }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = item.icon;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: '#161616',
        borderRadius: '24px',
        padding: '32px',
        color: '#FFFFFF',
        border: isHovered ? `1px solid ${item.color}66` : '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: isHovered ? `0 20px 40px -10px ${item.color}22` : '0 12px 30px -10px rgba(0, 0, 0, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border 0.3s ease, box-shadow 0.3s ease'
      }}
      whileHover={{ y: -6 }}
    >
      {/* Dynamic Mouse Spotlight Beam */}
      {isHovered && (
        <div
          style={{
            position: 'absolute',
            top: mousePos.y - 150,
            left: mousePos.x - 150,
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${item.color}25 0%, transparent 70%)`,
            pointerEvents: 'none',
            zIndex: 1,
            transition: 'opacity 0.2s ease'
          }}
        />
      )}

      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Card Top / Icon & Badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1, rotate: isHovered ? 5 : 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: item.color,
              border: `1px solid ${item.color}44`
            }}
          >
            <IconComponent size={26} />
          </motion.div>

          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              padding: '5px 12px',
              borderRadius: '100px',
              background: 'rgba(255, 255, 255, 0.06)',
              color: item.color,
              border: `1px solid ${item.color}33`
            }}
          >
            {item.badge}
          </span>
        </div>

        {/* Title & Description */}
        <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#FFFFFF', marginBottom: '10px' }}>
          {item.title}
        </h3>

        <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.6, marginBottom: '20px' }}>
          {item.description}
        </p>

        {/* Interactive Terminal Snippet Preview */}
        {item.codeSnippet && (
          <div
            style={{
              background: '#0D0D0E',
              borderRadius: '10px',
              padding: '10px 14px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '12px',
              fontFamily: 'monospace',
              color: '#A1A1AA',
              border: '1px solid rgba(255, 255, 255, 0.06)'
            }}
          >
            <Terminal size={14} color={item.color} />
            <span style={{ color: item.color }}>{item.codeSnippet}</span>
          </div>
        )}
      </div>

      {/* Highlights List */}
      <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {item.highlights.map((hl, hIdx) => (
            <div key={hIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'rgba(255, 255, 255, 0.85)' }}>
              <CheckCircle2 size={14} color={item.color} style={{ flexShrink: 0 }} />
              <span>{hl}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function TechBento() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = bentoItems.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <section id="skills-bento-section" className="skills-bento-section container" style={{ padding: '80px 0' }}>
      {/* Header */}
      <div className="projects-header" style={{ marginBottom: '40px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: '#111111', color: '#FFFFFF', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>
            <Layers size={14} color="#61DAFB" />
            <span>INTERACTIVE TECH STACK</span>
          </div>
          <h2 className="section-title" style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, letterSpacing: '-0.02em', color: '#111111' }}>
            Skills & Technical Bento
          </h2>
          <p style={{ fontSize: '16px', color: '#666666', maxWidth: '580px', marginTop: '8px', lineHeight: 1.6 }}>
            Interactive spotlight cards featuring my core frontend stack, motion libraries, and AI engineering workflows.
          </p>
        </div>

        {/* Filter Category Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '20px' }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '8px 18px',
                borderRadius: '100px',
                fontSize: '13px',
                fontWeight: 600,
                transition: 'all 0.25s ease',
                cursor: 'pointer',
                background: activeCategory === cat.id ? '#111111' : '#FFFFFF',
                color: activeCategory === cat.id ? '#FFFFFF' : '#444444',
                border: activeCategory === cat.id ? '1px solid #111111' : '1px solid rgba(17, 17, 17, 0.12)',
                boxShadow: activeCategory === cat.id ? '0 4px 12px rgba(0, 0, 0, 0.15)' : 'none'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <motion.div
        layout
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <BentoCard key={item.id} item={item} index={idx} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
