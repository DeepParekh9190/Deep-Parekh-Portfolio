import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatementBanner from './components/StatementBanner';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Thoughts from './components/Thoughts';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import MetricsCounter from './components/MetricsCounter';
import TechBento from './components/TechBento';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import BlogModal from './components/BlogModal';
import ResumeModal from './components/ResumeModal';
import Toast from './components/Toast';
import MagneticCursor from './components/MagneticCursor';
import ScrollProgress from './components/ScrollProgress';
import CustomContextMenu from './components/CustomContextMenu';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedThought, setSelectedThought] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isMobile] = useState(
    () => typeof window !== 'undefined' ? window.matchMedia('(max-width: 900px)').matches : false
  );

  // Synchronize hash / URL pathname for smooth direct links
  useEffect(() => {
    const handleHash = () => {
      const path = window.location.pathname;
      if (path === '/work') {
        setActiveTab('work');
      } else if (path === '/blog') {
        setActiveTab('blog');
      } else {
        setActiveTab('home');
      }
    };

    handleHash();
    window.addEventListener('popstate', handleHash);
    return () => window.removeEventListener('popstate', handleHash);
  }, []);

  const handleTabChange = (tabId, targetId) => {
    setActiveTab(tabId);
    if (tabId === 'work') {
      window.history.pushState({}, '', '/work');
    } else if (tabId === 'blog') {
      window.history.pushState({}, '', '/blog');
    } else {
      window.history.pushState({}, '', '/');
    }

    const go = (tries = 0) => {
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (tries < 60) {
          setTimeout(() => go(tries + 1), 50); // wait for the home sections to render
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    setTimeout(go, 120);
  };

  const handleOpenContact = () => {
    setActiveTab('home');
    setTimeout(() => {
      const el = document.getElementById('contact-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Move focus into an opened modal and restore it on close.
  useEffect(() => {
    if (!selectedProject && !selectedThought && !isResumeOpen) return;
    const previous = document.activeElement;
    const dialog = document.querySelector('.resume-modal-card, [role="dialog"]');
    const closeButton = dialog?.querySelector('.toolbar-close-btn, .modal-close-btn') || dialog?.querySelector('button');
    closeButton?.focus();
    return () => previous?.focus?.();
  }, [selectedProject, selectedThought, isResumeOpen]);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#ECEAE6] text-[#111111] relative" style={{ overflowX: 'hidden', position: 'relative' }}>
      {/* Scroll progress bar — mobile only */}
      {isMobile && <ScrollProgress />}
      {/* Interactive Spring Physics Magnetic Cursor */}
      <MagneticCursor />
      {/* Dark Glass Custom Right-Click Context Menu */}
      <CustomContextMenu onOpenContact={handleOpenContact} />

      {/* Top Floating Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenContact={handleOpenContact}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main View Router */}
      <main>
        {activeTab === 'home' && (
          <>
            <Hero onOpenContact={handleOpenContact} />
            <MetricsCounter />
            <StatementBanner />
            <Services />
            <TechBento />
            <Projects
              isFullView={false}
              onSelectProject={(project) => setSelectedProject(project)}
              onViewAllWorks={() => handleTabChange('work')}
            />
            <Experience />
            <Testimonials />
            <Thoughts
              isFullView={false}
              onSelectThought={(thought) => setSelectedThought(thought)}
              onViewAllBlog={() => handleTabChange('blog')}
            />
            <Certifications />
            <Contact onSubmitSuccess={(msg) => setToastMessage(msg)} />
          </>
        )}

        {activeTab === 'work' && (
          <div style={{ paddingTop: '100px' }}>
            <Projects
              isFullView={true}
              onSelectProject={(project) => setSelectedProject(project)}
            />
            <Contact onSubmitSuccess={(msg) => setToastMessage(msg)} />
          </div>
        )}

        {activeTab === 'blog' && (
          <div style={{ paddingTop: '100px' }}>
            <Thoughts
              isFullView={true}
              onSelectThought={(thought) => setSelectedThought(thought)}
            />
            <Contact onSubmitSuccess={(msg) => setToastMessage(msg)} />
          </div>
        )}
      </main>

      {/* Dark Footer */}
      <Footer onNavigate={(tab, targetId) => handleTabChange(tab, targetId)} />

      {/* Project Detail View Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Blog Post Detail Reader Modal */}
      {selectedThought && (
        <BlogModal
          thought={selectedThought}
          onClose={() => setSelectedThought(null)}
        />
      )}

      {/* Resume Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage('')}
        />
      )}
    </div>
    </MotionConfig>
  );
}