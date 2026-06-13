import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Layout Components
import Navbar from './components/Navbar';
import ParticlesBg from './components/ParticlesBg';
import TechBackground from './components/TechBackground';
import CustomCursor from './components/CustomCursor';

// Section Components
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import GithubStats from './components/GithubStats';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show back-to-top button
  useEffect(() => {
    const handleScrollVisibility = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Interactive Backgrounds */}
      <ParticlesBg />
      
      {/* Spring Pointer follower */}
      <CustomCursor />

      {/* Floating Header Navigation */}
      <Navbar />

      {/* Main Container Layout */}
      <main style={{ position: 'relative', width: '100%' }}>
        
        {/* Floating tech background decoration */}
        <TechBackground />

        {/* Portfolio Content Panels */}
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <GithubStats />
        <Contact />
      </main>

      {/* Page Footer */}
      <Footer />

      {/* Back-To-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 30 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            onClick={scrollToTop}
            style={{
              position: 'fixed',
              bottom: '2rem',
              right: '2rem',
              zIndex: 99,
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '50%',
              width: '46px',
              height: '46px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4), 0 0 15px var(--primary-glow)',
            }}
            className="scroll-top-btn"
            title="Scroll to Top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`
        /* Dynamic scroll-to-top button animations */
        .scroll-top-btn:hover {
          transform: translateY(-4px) scale(1.05) !important;
          box-shadow: 0 10px 30px rgba(157, 78, 221, 0.5), 0 0 20px var(--primary-glow) !important;
        }
      `}</style>
    </>
  );
}

export default App;
