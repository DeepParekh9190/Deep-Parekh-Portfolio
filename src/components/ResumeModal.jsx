import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download, Mail, MapPin } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when resume modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="resume-modal-overlay-wrapper">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="resume-modal-overlay"
          onClick={onClose}
        />

        {/* Modal content body */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="resume-modal-card"
        >
          {/* Top Sticky Toolbar */}
          <div className="resume-modal-toolbar">
            <span className="toolbar-title">Interactive CV</span>
            <div className="toolbar-actions">
              <button 
                onClick={handlePrint} 
                className="toolbar-btn btn-print"
                title="Print Resume (optimized A4 layout)"
              >
                <Printer size={16} />
                <span>Print CV</span>
              </button>
              
              <a 
                href="/DeepParekh_Resume_2026.pdf" 
                download="DeepParekh_Resume_2026.pdf" 
                className="toolbar-btn btn-download"
                title="Download CV PDF"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>

              <button 
                onClick={onClose} 
                className="toolbar-close-btn"
                title="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Printable HTML Resume Card */}
          <div className="resume-paper-container">
            <article className="resume-paper-sheet">
              {/* Header Section */}
              <header className="resume-header">
                <div className="header-primary">
                  <h1 className="resume-name">DEEP PAREKH</h1>
                  <p className="resume-title">Frontend Developer - React.js, Tailwind CSS, Modern JavaScript</p>
                </div>
                
                <div className="header-contact-row">
                  <span>Rajkot, Gujarat, India</span>
                  <span className="bullet-dot">&bull;</span>
                  <span>+91 97270 19097</span>
                  <span className="bullet-dot">&bull;</span>
                  <a href="mailto:official.deepparekh@gmail.com" className="link-hover">official.deepparekh@gmail.com</a>
                </div>

                <div className="header-links-row">
                  <a href="https://deep-parekh.vercel.app" target="_blank" rel="noopener noreferrer" className="link-hover">https://deep-parekh.vercel.app</a>
                  <span className="bullet-dot">-</span>
                  <a href="https://github.com/DeepParekh9190" target="_blank" rel="noopener noreferrer" className="link-hover">https://github.com/DeepParekh9190</a>
                  <span className="bullet-dot">-</span>
                  <a href="https://linkedin.com/in/connect-with-deep" target="_blank" rel="noopener noreferrer" className="link-hover">https://linkedin.com/in/connect-with-deep</a>
                </div>
              </header>

              {/* PROFILE */}
              <section className="resume-section">
                <h2 className="section-heading">PROFILE</h2>
                <p className="section-paragraph">
                  Frontend Developer with hands-on experience building and shipping 10+ production websites for real clients across different industries. I work mainly with React.js, Tailwind CSS, and modern JavaScript to build interfaces that are fast, responsive, and easy to use. I like owning a project from the first component to final deployment, and I use AI tools like Claude and ChatGPT to work faster without cutting corners on quality. Currently finishing my BCA in Computer Applications (graduating 2026).
                </p>
              </section>

              {/* CORE SKILLS */}
              <section className="resume-section">
                <h2 className="section-heading">CORE SKILLS</h2>
                <ul className="resume-bullets">
                  <li><strong>Frontend Development</strong>: React.js (including React 19), Next.js, JavaScript (ES6+), HTML5, CSS3</li>
                  <li><strong>Styling and UI</strong>: Tailwind CSS, Bootstrap, responsive and mobile-first design, Framer Motion, GSAP</li>
                  <li><strong>Integration</strong>: REST API integration, real-time data display, state management</li>
                  <li><strong>Tools and Deployment</strong>: Git, GitHub, VS Code, Vercel, CI/CD pipelines, Cloudflare Pages</li>
                  <li><strong>AI-Assisted Development</strong>: Claude, ChatGPT, Gemini, OpenCode, OpenRouter, used daily for faster prototyping, debugging, and code review</li>
                </ul>
              </section>

              {/* EXPERIENCE */}
              <section className="resume-section">
                <h2 className="section-heading">EXPERIENCE</h2>
                
                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Frontend Developer</h3>
                    <span className="block-right">Aug 2025 - Present</span>
                  </div>
                  <p className="block-subtitle">Eternal CraftLab, Web Development Agency</p>
                  <ul className="resume-bullets">
                    <li>Built 5+ responsive web interfaces using React.js, HTML5, and Tailwind CSS with a mobile-first approach, improving cross-device responsiveness by about 30%.</li>
                    <li>Integrated REST APIs to power dynamic, real-time content on client sites.</li>
                    <li>Worked as part of an agency team, delivering client projects on scoped briefs and deadlines under company supervision.</li>
                    <li>Contributed to projects across creative agencies, structural engineering consultancies, and e-commerce clients.</li>
                  </ul>
                </div>

                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Data Operations and HR Research</h3>
                    <span className="block-right">Sep 2024 - Aug 2025</span>
                  </div>
                  <p className="block-subtitle">STP Web Hosting</p>
                  <ul className="resume-bullets">
                    <li>Managed high-volume data entry and record maintenance, keeping accuracy and consistency across systems.</li>
                    <li>Supported HR research and helped streamline day-to-day data operations workflows.</li>
                  </ul>
                </div>
              </section>

              {/* PROJECTS */}
              <section className="resume-section">
                <h2 className="section-heading">PROJECTS</h2>

                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Nexus Analytics <span className="block-title-tools">- React.js, Next.js, TypeScript, Prisma, Tailwind CSS, Vercel</span></h3>
                  </div>
                  <a href="https://nexus-analytics-smoky.vercel.app/" target="_blank" rel="noopener noreferrer" className="block-link link-hover">https://nexus-analytics-smoky.vercel.app/</a>
                  <p className="block-desc-paragraph">A data analytics web app built to display real-time data through dynamic, interactive charts, with a modular component structure so new views can be added easily.</p>
                  <ul className="resume-bullets">
                    <li>Built reusable chart and dashboard components for real-time data visualization.</li>
                    <li>Set up CI/CD via GitHub to Vercel for automated, zero-downtime production releases.</li>
                  </ul>
                </div>

                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Austere Beauty <span className="block-title-tools">- React 19, Vite, Tailwind CSS, Framer Motion</span></h3>
                  </div>
                  <a href="https://austere-beauty-website.vercel.app/" target="_blank" rel="noopener noreferrer" className="block-link link-hover">https://austere-beauty-website.vercel.app/</a>
                  <p className="block-desc-paragraph">A luxury fashion and beauty e-commerce site built with React 19 and Vite, with curated product layouts and smooth Framer Motion animations for a premium feel.</p>
                  <ul className="resume-bullets">
                    <li>Implemented scroll and page animations using Framer Motion to match the brand's premium tone.</li>
                    <li>Built responsive product collection layouts optimized for both desktop and mobile.</li>
                  </ul>
                </div>

                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Aalor Studio <span className="block-title-tools">- React, Tailwind CSS, GSAP</span></h3>
                  </div>
                  <a href="https://aalorstudio.pages.dev/" target="_blank" rel="noopener noreferrer" className="block-link link-hover">https://aalorstudio.pages.dev/</a>
                  <p className="block-desc-paragraph">A brand website for a creative agency offering digital marketing, branding, and web development services, with an interactive brand-health calculator to engage visitors.</p>
                  <ul className="resume-bullets">
                    <li>Built GSAP-powered scroll and entrance animations for a polished, agency-grade feel.</li>
                    <li>Developed an interactive multi-step brand assessment tool to help generate leads.</li>
                  </ul>
                </div>

                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Aashray Engineers <span className="block-title-tools">- React, Tailwind CSS</span></h3>
                  </div>
                  <a href="https://www.aashrayengineering.com/" target="_blank" rel="noopener noreferrer" className="block-link link-hover">https://www.aashrayengineering.com/</a>
                  <p className="block-desc-paragraph">A business website for a structural and consulting engineering firm, built with a clean, trustworthy design that clearly communicates their services.</p>
                  <ul className="resume-bullets">
                    <li>Translated technical service offerings into a clear, client-friendly site structure.</li>
                    <li>Built a fully responsive layout that stays consistent across desktop and mobile.</li>
                  </ul>
                </div>

                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Admin Dashboard <span className="block-title-tools">- React, Redux, Material UI</span></h3>
                  </div>
                  <a href="https://react-admin-dashboard-eight-kappa.vercel.app/" target="_blank" rel="noopener noreferrer" className="block-link link-hover">https://react-admin-dashboard-eight-kappa.vercel.app/</a>
                  <p className="block-desc-paragraph">A reusable admin dashboard template with data tables, charts, and navigation patterns common to internal business tools.</p>
                  <ul className="resume-bullets">
                    <li>Used Redux for centralized state management across dashboard views.</li>
                    <li>Built a consistent, accessible component system with Material UI.</li>
                  </ul>
                </div>

                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">OM Enterprise <span className="block-title-tools">- HTML, CSS, JavaScript</span></h3>
                  </div>
                  <a href="https://deepparekh9190.github.io/omenterprise/" target="_blank" rel="noopener noreferrer" className="block-link link-hover">https://deepparekh9190.github.io/omenterprise/</a>
                  <p className="block-desc-paragraph">A lightweight business website built with core HTML, CSS, and JavaScript for a client who needed a fast, simple, reliable online presence.</p>
                  <ul className="resume-bullets">
                    <li>Handled the project independently end to end, from layout to deployment on GitHub Pages.</li>
                  </ul>
                </div>

                <p className="resume-more-projects-footer">
                  More projects and full code are available on GitHub (<a href="https://github.com/DeepParekh9190" target="_blank" rel="noopener noreferrer" className="link-hover">github.com/DeepParekh9190</a>) and my portfolio (<a href="https://deep-parekh.vercel.app" target="_blank" rel="noopener noreferrer" className="link-hover">deep-parekh.vercel.app</a>).
                </p>
              </section>

              {/* KEY ACHIEVEMENTS */}
              <section className="resume-section">
                <h2 className="section-heading">KEY ACHIEVEMENTS</h2>
                <ul className="resume-bullets">
                  <li>Deployed 10+ responsive websites for real clients across multiple industries, including branding agencies, engineering consultancies, and e-commerce.</li>
                  <li>Improved cross-device responsiveness by about 30%, reducing Cumulative Layout Shift (CLS).</li>
                  <li>Maintained a CGPA of 8.12 (76.56%), First Class with Distinction, at Atmiya University.</li>
                </ul>
              </section>

              {/* EDUCATION */}
              <section className="resume-section">
                <h2 className="section-heading">EDUCATION</h2>
                
                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Bachelor of Computer Applications (BCA)</h3>
                    <span className="block-right">2023 - 2026</span>
                  </div>
                  <p className="block-subtitle">Atmiya University <span className="block-subtitle-aside">| CGPA: 8.12, First Class with Distinction</span></p>
                </div>

                <div className="resume-block">
                  <div className="resume-block-header">
                    <h3 className="block-title">Higher Secondary Certificate (12th), General Stream</h3>
                    <span className="block-right">March 2023</span>
                  </div>
                  <p className="block-subtitle">Matru Mandir English Medium High School, Rajkot <span className="block-subtitle-aside">| Gujarat Secondary and Higher Secondary Education Board | 472/700, 81.35 Percentile, Grade B2</span></p>
                </div>
              </section>

              {/* CERTIFICATIONS */}
              <section className="resume-section">
                <h2 className="section-heading">CERTIFICATIONS</h2>
                <ul className="resume-bullets">
                  <li>Claude Code 101, Anthropic (Jul 2026)</li>
                  <li>AI Foundations, OpenAI (Jul 2026)</li>
                  <li>Claude 101, Anthropic (Jun 2026)</li>
                  <li>Prompt Engineering, LetsUpgrade in collaboration with NSDC (Mar 2026)</li>
                  <li>JavaScript Bootcamp, LetsUpgrade in collaboration with NSDC (Sep 2025)</li>
                  <li>Build a Gemini-Powered Animated Story Video Generator, LetsUpgrade in collaboration with NSDC (May 2025)</li>
                  <li>HTML and CSS Bootcamp, LetsUpgrade in collaboration with NSDC (Mar 2025)</li>
                  <li>Netflix Clone using HTML and CSS, LetsUpgrade in collaboration with NSDC (Mar 2025)</li>
                  <li>National Financial Literacy Quiz 2026, College Round, NISM and SEBI, Department of Management Studies, Atmiya University</li>
                </ul>
              </section>

              {/* ADDITIONAL TECHNICAL EXPOSURE (ACADEMIC) */}
              <section className="resume-section">
                <h2 className="section-heading">ADDITIONAL TECHNICAL EXPOSURE (ACADEMIC)</h2>
                <p className="block-desc-paragraph">Learned as part of BCA coursework and academic projects, not yet used in professional client work:</p>
                <ul className="resume-bullets">
                  <li><strong>Programming</strong>: C++, Java, Python</li>
                  <li><strong>Web and Backend Frameworks</strong>: .NET, Laravel</li>
                  <li><strong>CS Fundamentals</strong>: Data Structures and Algorithms (basic), Computer Networks</li>
                </ul>
              </section>

              {/* SOFT SKILLS AND LANGUAGES */}
              <section className="resume-section">
                <h2 className="section-heading">SOFT SKILLS AND LANGUAGES</h2>
                <ul className="resume-bullets">
                  <li><strong>Soft Skills</strong>: Problem Solving, Client Communication, Time Management</li>
                  <li><strong>Languages</strong>: English (Professional), Hindi (Fluent), Gujarati (Native)</li>
                </ul>
              </section>

            </article>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
