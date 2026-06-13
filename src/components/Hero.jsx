import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import manduImage from '../assets/mandu.png';

const titles = [
  'AI Engineer',
  'Machine Learning Enthusiast',
  'Engineering Student',
  'GSSoC Participant',
  'Python & Java Developer'
];

const Hero = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeWord = titles[currentWordIndex];
    let timer;

    if (isDeleting) {
      // Deleting letters
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
        setTypingSpeed(45); // Delete faster
      }, typingSpeed);
    } else {
      // Typing letters
      timer = setTimeout(() => {
        setCurrentText((prev) => activeWord.slice(0, prev.length + 1));
        setTypingSpeed(90);
      }, typingSpeed);
    }

    // Handle full word typed
    if (!isDeleting && currentText === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Hold word for 1.5s
    }

    // Handle full word deleted
    if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % titles.length);
      setTypingSpeed(150); // Small delay before next word
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    },
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '7rem',
      }}
    >
      {/* Background Decorative Glow Circles */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)',
          filter: 'blur(40px)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
        className="pulse-glow"
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--secondary-glow) 0%, transparent 70%)',
          filter: 'blur(50px)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
        className="pulse-glow"
      />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '3rem',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Hero Left Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <motion.h4
              variants={itemVariants}
              style={{
                fontFamily: 'var(--font-mono)',
                color: 'var(--primary)',
                fontSize: '1.1rem',
                fontWeight: 500,
                letterSpacing: '1px',
              }}
            >
              &lt;HELLO WORLD /&gt;
            </motion.h4>
            
            <motion.h1
              variants={itemVariants}
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-1.5px',
              }}
            >
              I'm{' '}
              <span className="text-gradient" style={{ position: 'relative' }}>
                Mandira Belamkar
              </span>
            </motion.h1>

            <motion.h3
              variants={itemVariants}
              style={{
                fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                fontWeight: 600,
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                minHeight: '2.5rem',
              }}
            >
              <span>An</span>
              <span 
                style={{ 
                  color: 'var(--accent)', 
                  borderRight: '2.5px solid var(--accent)', 
                  paddingRight: '4px',
                  whiteSpace: 'nowrap'
                }}
                className="text-glow-primary"
              >
                {currentText}
              </span>
            </motion.h3>

            <motion.p
              variants={itemVariants}
              style={{
                color: 'var(--text-muted)',
                fontSize: 'clamp(0.95rem, 1.2vw, 1.15rem)',
                maxWidth: '550px',
                lineHeight: 1.7,
              }}
            >
              Passionate about training intelligence systems, model optimization, and developing robust software architectures. I specialize in Python, Java, and Machine Learning models, with a learning mindset focused on building industry-grade AI solutions.
            </motion.p>

            <motion.div
              variants={itemVariants}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                marginTop: '1rem',
              }}
              className="hero-ctas"
            >
              <a href="#projects" className="btn btn-primary">
                View Projects <ArrowRight size={18} />
              </a>
              <a 
                href="/resume.pdf" 
                download="Mandira_Belamkar_Resume.pdf" 
                className="btn btn-secondary"
              >
                Download Resume <Download size={18} />
              </a>
              <a href="#contact" className="btn btn-accent">
                Contact Me <Send size={16} />
              </a>
            </motion.div>
          </div>

          {/* Hero Right Avatar */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
            }}
            className="hero-avatar-wrapper"
          >
            {/* Holographic Glowing Ring */}
            <div
              style={{
                position: 'absolute',
                width: '108%',
                height: '108%',
                borderRadius: '50%',
                border: '2px dashed var(--primary)',
                opacity: 0.3,
                animation: 'spin 40s linear infinite',
              }}
            />
            {/* Glowing Backdrop Circle */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                opacity: 0.15,
                filter: 'blur(25px)',
              }}
            />
            {/* Avatar Image container */}
            <div
              style={{
                width: 'min(100%, 350px)',
                aspectRatio: '1/1',
                borderRadius: '50%',
                border: '4px solid var(--card-border)',
                background: 'var(--card-bg)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5), 0 0 30px var(--primary-glow)',
                overflow: 'hidden',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="animate-float"
            >
              <img
                src={manduImage}
                alt="Mandira Belamkar"
                style={{
                  width: '105%',
                  height: '105%',
                  objectFit: 'cover',
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Embedded CSS for responsive layout */}
      <style>{`
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 2rem !important;
          }
          .hero-avatar-wrapper {
            order: -1;
            margin-bottom: 1rem;
          }
          .hero-ctas {
            justify-content: center;
          }
          p {
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
