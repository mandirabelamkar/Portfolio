import React, { useState } from 'react';
import { GitPullRequest, Star, GitFork, BookOpen, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

// Generate realistic contribution activity data
const generateContributionGrid = () => {
  const rows = 7;
  const cols = 32;
  const grid = [];
  
  // Levels: 0 (none), 1 (light), 2 (medium), 3 (dark), 4 (intense)
  // Generating a realistic student developer pattern (more active on weekdays)
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const rand = Math.random();
      let level = 0;
      if (rand > 0.85) level = 4;
      else if (rand > 0.65) level = 3;
      else if (rand > 0.45) level = 2;
      else if (rand > 0.25) level = 1;
      row.push(level);
    }
    grid.push(row);
  }
  return grid;
};

const contributionGrid = generateContributionGrid();

const levelColors = {
  0: 'rgba(255, 255, 255, 0.03)',
  1: 'rgba(0, 210, 255, 0.2)',
  2: 'rgba(0, 210, 255, 0.45)',
  3: 'rgba(0, 210, 255, 0.7)',
  4: 'rgba(0, 210, 255, 1)',
};

const levelColorsLight = {
  0: 'rgba(0, 0, 0, 0.04)',
  1: 'rgba(2, 132, 199, 0.2)',
  2: 'rgba(2, 132, 199, 0.45)',
  3: 'rgba(2, 132, 199, 0.7)',
  4: 'rgba(2, 132, 199, 1)',
};

const repoData = [
  {
    name: 'nn-visualizer',
    desc: 'Multi-Layer Perceptron neural network visualizer highlighting activation nodes, forward pass metrics, and gradients.',
    lang: 'Python',
    langColor: '#3572A5',
    stars: 10,
    forks: 4,
  },
  {
    name: 'linux-shell',
    desc: 'Custom Unix shell written in C supporting pipeline operations, file redirection system, and background tasks.',
    lang: 'C',
    langColor: '#555555',
    stars: 5,
    forks: 2,
  },
  {
    name: 'transformer-nlp-dashboard',
    desc: 'Interpretability dashboard for GPT models displaying attention heads heatmaps and token activation logs.',
    lang: 'JavaScript',
    langColor: '#f1e05a',
    stars: 15,
    forks: 5,
  }
];

const GithubStats = () => {
  const [hoveredCell, setHoveredCell] = useState(null);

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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 15 },
    },
  };

  return (
    <section id="github">
      <div className="container">
        <h2 className="section-title">GitHub Integration</h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '3rem',
            alignItems: 'start',
            marginTop: '2rem',
          }}
          className="github-grid"
        >
          {/* Left Column: Grid and Repo Showcase */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Mock Contribution Graph Card */}
            <motion.div
              variants={itemVariants}
              className="glass-card"
              style={{
                padding: '1.75rem',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Layers size={18} className="text-glow-primary" style={{ color: 'var(--primary)' }} />
                  Contributions Activity
                </h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  github.com/mandirabelamkar
                </span>
              </div>

              {/* Grid Wrapper */}
              <div style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateRows: 'repeat(7, 10px)',
                    gridAutoFlow: 'column',
                    gap: '4px',
                    width: 'max-content',
                  }}
                >
                  {contributionGrid.map((row, rIdx) =>
                    row.map((level, cIdx) => {
                      const id = `${rIdx}-${cIdx}`;
                      const isHovered = hoveredCell === id;
                      return (
                        <div
                          key={id}
                          onMouseEnter={() => setHoveredCell(id)}
                          onMouseLeave={() => setHoveredCell(null)}
                          style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '2px',
                            background: document.documentElement.getAttribute('data-theme') === 'light' 
                              ? levelColorsLight[level] 
                              : levelColors[level],
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                            transform: isHovered ? 'scale(1.3)' : 'scale(1)',
                            boxShadow: isHovered && level > 0 ? `0 0 8px var(--primary)` : 'none',
                            zIndex: isHovered ? 10 : 1,
                          }}
                          title={`Contributions Level: ${level}`}
                        />
                      );
                    })
                  )}
                </div>
              </div>

              {/* Legend */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>Less active</span>
                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '2px',
                        background: document.documentElement.getAttribute('data-theme') === 'light' 
                          ? levelColorsLight[level] 
                          : levelColors[level],
                      }}
                    />
                  ))}
                </div>
                <span>More active</span>
              </div>
            </motion.div>

            {/* Repositories showcase */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={18} style={{ color: 'var(--secondary)' }} /> Active Repositories
              </h3>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  gap: '1rem',
                }}
              >
                {repoData.map((repo, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="glass-card"
                    style={{
                      padding: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>
                        {repo.name}
                      </h4>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontFamily: 'var(--font-mono)',
                          padding: '0.15rem 0.4rem',
                          borderRadius: '4px',
                          border: '1px solid var(--card-border)',
                          background: 'rgba(255, 255, 255, 0.02)',
                        }}
                      >
                        Public
                      </span>
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                      {repo.desc}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: repo.langColor }} />
                        <span>{repo.lang}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Star size={14} />
                        <span>{repo.stars}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <GitFork size={14} />
                        <span>{repo.forks}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Statistics Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
            <motion.div
              variants={itemVariants}
              className="glass-card"
              style={{
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  background: 'rgba(0, 210, 255, 0.08)',
                  color: 'var(--primary)',
                  padding: '0.8rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Layers size={28} />
              </div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: 800 }} className="text-gradient">
                500+
              </h3>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Total Contributions
              </span>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="glass-card"
              style={{
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  background: 'rgba(157, 78, 221, 0.08)',
                  color: 'var(--secondary)',
                  padding: '0.8rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <GitPullRequest size={28} />
              </div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: 800 }} className="text-gradient">
                32+
              </h3>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Pull Requests Merged
              </span>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="glass-card"
              style={{
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  background: 'rgba(0, 242, 254, 0.08)',
                  color: 'var(--accent)',
                  padding: '0.8rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Star size={28} />
              </div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: 800 }} className="text-gradient">
                25+
              </h3>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                GitHub Stars Earned
              </span>
            </motion.div>
          </div>

        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .github-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default GithubStats;
