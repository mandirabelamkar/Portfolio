import React from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const GithubIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projectsData = [
  {
    id: 1,
    title: 'AI Neural Network Visualizer',
    desc: 'An interactive simulation dashboard visualizing forward propagation, backpropagation, and weight updates in a Multi-Layer Perceptron. Supports real-time learning rate modifications, network structure configuration, and live error loss plotting.',
    tags: ['Python', 'NumPy', 'Matplotlib', 'Neural Networks'],
    image: '/src/assets/project1.png',
    github: 'https://github.com/mandirabelamkar/nn-visualizer',
    demo: '#projects',
  },
  {
    id: 2,
    title: 'Custom C Linux Shell',
    desc: 'A robust custom Unix command-line terminal shell implemented in C programming. Supports system process forks, command-line arguments, basic input/output piping, file redirections (input/output/append), and background task execution loops.',
    tags: ['C Language', 'Unix API', 'System Calls', 'OS Concepts'],
    image: '/src/assets/project2.png',
    github: 'https://github.com/mandirabelamkar/linux-shell',
    demo: '#projects',
  },
  {
    id: 3,
    title: 'Transformer NLP Dashboard',
    desc: 'A visualizer for transformer model internals. Displays attention head maps, token probability ranks, and layer activations for open-weights GPT models, simplifying model interpretability for developers.',
    tags: ['PyTorch', 'HuggingFace', 'Transformers', 'React.js'],
    image: '/src/assets/project3.png',
    github: 'https://github.com/mandirabelamkar/transformer-nlp-dashboard',
    demo: '#projects',
  },
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            marginTop: '2rem',
          }}
          className="projects-grid"
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="glass-card project-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                overflow: 'hidden',
                textAlign: 'left',
              }}
            >
              {/* Project Image */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  overflow: 'hidden',
                  background: '#0a0a0f',
                  borderBottom: '1px solid var(--card-border)',
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  className="project-img"
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.85) 100%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>

              {/* Project Info */}
              <div
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  flex: 1,
                }}
              >
                {/* Tech Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        padding: '0.15rem 0.5rem',
                        background: 'rgba(255, 255, 255, 0.03)',
                        borderRadius: '4px',
                        border: '1px solid var(--card-border)',
                        color: 'var(--primary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title & Description */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                    {project.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {project.desc}
                  </p>
                </div>

                {/* Action Links */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    borderTop: '1px solid var(--card-border)',
                    paddingTop: '1rem',
                    marginTop: '0.5rem',
                  }}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--text-main)',
                    }}
                    className="project-link"
                  >
                    <GithubIcon size={16} /> Code
                  </a>
                  <a
                    href={project.demo}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--accent)',
                    }}
                    className="project-link"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .project-card:hover .project-img {
          transform: scale(1.06);
        }
        .project-link {
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .project-link:hover {
          color: var(--primary) !important;
          transform: translateY(-1px);
        }
      `}</style>
    </section>
  );
};

export default Projects;
