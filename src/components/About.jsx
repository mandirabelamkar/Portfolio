import React from 'react';
import { BookOpen, Code, Cpu, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { value: '8.7', label: 'Cumulative CGPA', suffix: '', icon: BookOpen, color: 'var(--primary)' },
  { value: '10+', label: 'AI Models Trained', suffix: '', icon: Cpu, color: 'var(--accent)' },
  { value: '15+', label: 'Projects Built', suffix: '', icon: Code, color: 'var(--secondary)' },
  { value: 'GSSoC', label: 'Participant', suffix: '', icon: Award, color: '#ffb703' },
];

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '4rem',
            alignItems: 'start',
            marginTop: '1rem',
          }}
          className="about-grid"
        >
          {/* About Text Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }} className="text-glow-primary">
              Solving complex challenges using data and intelligence systems.
            </h3>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.75 }}>
              Hello! I'm Mandira Belamkar, an Engineering Student deeply passionate about artificial intelligence, machine learning, and systems engineering. My journey began in college when I first trained a neural network classifier and saw it predict digits, prompting my curiosity about how neural structures process complex data.
            </p>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.75 }}>
              Currently pursuing my Engineering degree, I spend my time mastering Machine Learning algorithms in Python, writing efficient systems code in Java/C, and studying deep learning models. As an enthusiastic learner, I actively contribute to open-source projects like the <strong>GirlScript Summer of Code (GSSoC)</strong>, collaborating with global developers to improve digital accessibility.
            </p>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.75 }}>
              My career goals center on joining a high-impact engineering team where I can solve challenging AI infrastructure, computer vision, and machine learning pipeline integration problems. I thrive in collaborative settings, adapt rapidly to modern tools, and maintain a perpetual learning mindset.
            </p>
          </motion.div>

          {/* Stats & Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem',
            }}
            className="stats-grid"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  className="glass-card"
                  style={{
                    padding: '2rem 1.5rem',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                  }}
                >
                  {/* Icon Wrapper */}
                  <div
                    style={{
                      background: `rgba(255, 255, 255, 0.02)`,
                      borderRadius: '50%',
                      width: '56px',
                      height: '56px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `1.5px solid ${stat.color}33`,
                      boxShadow: `0 0 15px ${stat.color}11`,
                      color: stat.color,
                      marginBottom: '0.5rem',
                    }}
                  >
                    <Icon size={24} />
                  </div>

                  {/* Value */}
                  <h3
                    style={{
                      fontSize: '2.2rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-display)',
                      letterSpacing: '-1px',
                    }}
                    className="text-gradient"
                  >
                    {stat.value}
                  </h3>

                  {/* Label */}
                  <span
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
