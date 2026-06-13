import React from 'react';
import { Terminal, Cpu, Settings, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Programming Languages',
    icon: Terminal,
    color: 'var(--primary)',
    skills: [
      { name: 'Python', level: 95, desc: 'Pandas, NumPy, Scikit-Learn, SciPy' },
      { name: 'Java', level: 90, desc: 'Object-Oriented Coding, DSA, Collections Framework' },
      { name: 'C Programming', level: 80, desc: 'Memory Management, Pointers, Shell Scripting' },
    ]
  },
  {
    category: 'Artificial Intelligence',
    icon: Cpu,
    color: 'var(--secondary)',
    skills: [
      { name: 'Machine Learning', level: 90, desc: 'Regression, Decision Trees, SVM, clustering' },
      { name: 'Neural Networks & DL', level: 85, desc: 'PyTorch, TensorFlow, CNNs, Transformers' },
      { name: 'NLP & Data Analysis', level: 80, desc: 'Tokenization, Embeddings, NLTK, HuggingFace' },
    ]
  },
  {
    category: 'Tools & Environments',
    icon: Settings,
    color: 'var(--accent)',
    skills: [
      { name: 'Git & GitHub', level: 85, desc: 'Version Control, Collaborative coding, CI/CD' },
      { name: 'Linux OS', level: 75, desc: 'Bash Scripting, SSH, CLI operations, server config' },
    ]
  },
  {
    category: 'Core & Interpersonal',
    icon: Compass,
    color: '#ffb703',
    skills: [
      { name: 'Problem Solving', level: 90, desc: 'Data structures, optimization, LeetCode' },
      { name: 'Teamwork', level: 85, desc: 'GSSoC collaborations, cross-functional projects' },
    ]
  }
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 15 }
    }
  };

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">Technical Expertise</h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginTop: '2rem',
          }}
          className="skills-grid"
        >
          {skillsData.map((cat, catIdx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={catIdx}
                variants={cardVariants}
                className="glass-card"
                style={{
                  padding: '2rem 1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem',
                  textAlign: 'left',
                }}
              >
                {/* Category Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      background: `rgba(255, 255, 255, 0.02)`,
                      borderRadius: '12px',
                      width: '42px',
                      height: '42px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `1.5px solid ${cat.color}33`,
                      boxShadow: `0 0 10px ${cat.color}11`,
                      color: cat.color,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    {cat.category}
                  </h3>
                </div>

                {/* Skills List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {/* Name & Percentage */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                          {skill.name}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            color: cat.color,
                          }}
                        >
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar Container */}
                      <div
                        style={{
                          height: '6px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          borderRadius: '3px',
                          overflow: 'hidden',
                          width: '100%',
                          position: 'relative',
                        }}
                      >
                        {/* Animated fill */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                          style={{
                            height: '100%',
                            background: `linear-gradient(90deg, ${cat.color}, var(--bg-color))`,
                            borderRadius: '3px',
                            boxShadow: `0 0 8px ${cat.color}`,
                          }}
                        />
                      </div>

                      {/* Description */}
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {skill.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
