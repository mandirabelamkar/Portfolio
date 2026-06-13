import React, { useState } from 'react';
import { Calendar, ChevronDown, Award, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const educationData = [
  {
    id: 1,
    period: '2023 - Present',
    title: 'Bachelor of Engineering in Artificial Intelligence & Machine Learning',
    institution: 'VTU Affiliated Engineering College',
    cgpa: 'Current CGPA: 8.7 / 10',
    description: 'Focusing on computational mathematics, neural network models, natural language processing, and deep learning algorithms.',
    details: [
      {
        sem: 'Semester 4 (Ongoing)',
        sgpa: 'SGPA: 8.8',
        subjects: ['Machine Learning Fundamentals', 'Design & Analysis of Algorithms', 'Artificial Intelligence Systems', 'Probability & Statistics'],
        achievements: ['Won the college Hackathon (Runner Up)', 'Active core member of the AI & ML Developers Club']
      },
      {
        sem: 'Semester 3',
        sgpa: 'SGPA: 8.9',
        subjects: ['Data Structures & Applications', 'Python for Data Science', 'Object Oriented Programming (Java)', 'Mathematics for ML (Linear Algebra)'],
        achievements: ['Achieved 100% score in Data Structures practical exams', 'Completed 50+ Java algorithms in LeetCode']
      },
      {
        sem: 'Semester 2',
        sgpa: 'SGPA: 9.12',
        subjects: ['Basic Electronics', 'Applied Mathematics II', 'Computational Physics', 'Professional Communication'],
        achievements: ['Scored S-Grade (Outstanding) in Physics']
      },
      {
        sem: 'Semester 1',
        sgpa: 'SGPA: 9.06',
        subjects: ['C Programming & Fundamentals', 'Applied Mathematics I', 'Engineering Chemistry', 'Environmental Studies'],
        achievements: ['Developed a command-line banking system in C as a course project']
      }
    ]
  },
  {
    id: 2,
    period: '2021 - 2023',
    title: 'Senior Secondary Education (Class XII - PCMB)',
    institution: 'State Pre-University College',
    cgpa: 'Percentage: 94.6%',
    description: 'Specialized in Physics, Chemistry, Mathematics, and Biology with high academic honors.',
    details: [
      {
        sem: 'Board Examination',
        sgpa: 'Distinction Class',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Sanskrit'],
        achievements: ['Scored 99/100 in Mathematics', 'Ranked in the top 5% of the district']
      }
    ]
  }
];

const Education = () => {
  const [expandedCard, setExpandedCard] = useState(1); // Default first card expanded

  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">Education Journey</h2>

        <div
          style={{
            position: 'relative',
            maxWidth: '850px',
            margin: '2rem auto 0 auto',
            padding: '2rem 0',
          }}
          className="timeline-container"
        >
          {/* Vertical Center Line */}
          <div
            style={{
              position: 'absolute',
              left: '30px',
              top: '0',
              bottom: '0',
              width: '4px',
              background: 'linear-gradient(to bottom, var(--primary), var(--secondary))',
              borderRadius: '2px',
              boxShadow: '0 0 10px var(--primary-glow)',
            }}
            className="timeline-line"
          />

          {/* Timeline Node List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {educationData.map((edu) => {
              const isExpanded = expandedCard === edu.id;

              return (
                <div
                  key={edu.id}
                  style={{
                    display: 'flex',
                    gap: '2rem',
                    position: 'relative',
                  }}
                  className="timeline-item"
                >
                  {/* Timeline Pulse Pin */}
                  <motion.div
                    onClick={() => toggleExpand(edu.id)}
                    whileHover={{ scale: 1.2 }}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'var(--bg-color)',
                      border: `4px solid ${edu.id === 1 ? 'var(--primary)' : 'var(--secondary)'}`,
                      position: 'absolute',
                      left: '20px',
                      top: '1.25rem',
                      zIndex: 10,
                      cursor: 'pointer',
                      boxShadow: `0 0 10px ${edu.id === 1 ? 'var(--primary-glow)' : 'var(--secondary-glow)'}`,
                    }}
                  />

                  {/* Timeline Card */}
                  <div
                    style={{
                      marginLeft: '4.5rem',
                      flex: 1,
                    }}
                  >
                    <div
                      className="glass-card"
                      onClick={() => toggleExpand(edu.id)}
                      style={{
                        padding: '1.75rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      {/* Header */}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'start',
                          gap: '1rem',
                        }}
                        className="timeline-card-header"
                      >
                        <div>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.85rem',
                              color: 'var(--primary)',
                              marginBottom: '0.5rem',
                            }}
                          >
                            <Calendar size={14} /> {edu.period}
                          </span>
                          <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                            {edu.title}
                          </h3>
                          <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                            {edu.institution}
                          </h4>
                        </div>
                        
                        {/* Expand Icon */}
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          style={{
                            color: 'var(--text-muted)',
                            background: 'rgba(255, 255, 255, 0.03)',
                            padding: '0.35rem',
                            borderRadius: '50%',
                            border: '1px solid var(--card-border)',
                          }}
                        >
                          <ChevronDown size={18} />
                        </motion.div>
                      </div>

                      {/* Main Text */}
                      <p style={{ margin: '1rem 0 0.5rem 0', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        {edu.description}
                      </p>

                      <div
                        style={{
                          display: 'inline-block',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          background: 'rgba(255, 255, 255, 0.03)',
                          padding: '0.3rem 0.8rem',
                          borderRadius: '8px',
                          border: '1px solid var(--card-border)',
                          color: 'var(--accent)',
                        }}
                      >
                        {edu.cgpa}
                      </div>

                      {/* Expandable Sub-semesters */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: 'easeInOut' }}
                            style={{ overflow: 'hidden', marginTop: '1.5rem' }}
                          >
                            <div
                              style={{
                                borderTop: '1px solid var(--card-border)',
                                paddingTop: '1.25rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.5rem',
                              }}
                            >
                              {edu.details.map((detail, sIdx) => (
                                <div
                                  key={sIdx}
                                  style={{
                                    background: 'rgba(255, 255, 255, 0.01)',
                                    padding: '1.25rem',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255, 255, 255, 0.03)',
                                  }}
                                >
                                  {/* Semester Header */}
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      flexWrap: 'wrap',
                                      gap: '0.5rem',
                                      marginBottom: '0.75rem',
                                      borderBottom: '1px dashed rgba(255, 255, 255, 0.05)',
                                      paddingBottom: '0.5rem',
                                    }}
                                  >
                                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>
                                      {detail.sem}
                                    </h4>
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.9rem',
                                        fontWeight: 600,
                                        color: 'var(--primary)',
                                      }}
                                    >
                                      {detail.sgpa}
                                    </span>
                                  </div>

                                  {/* Key Subjects */}
                                  <div style={{ marginBottom: '0.75rem' }}>
                                    <h5
                                      style={{
                                        fontSize: '0.8rem',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        color: 'var(--text-muted)',
                                        letterSpacing: '0.5px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.3rem',
                                        marginBottom: '0.35rem',
                                      }}
                                    >
                                      <BookOpen size={12} /> Key Courses
                                    </h5>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                      {detail.subjects.map((sub, keyIdx) => (
                                        <span
                                          key={keyIdx}
                                          style={{
                                            fontSize: '0.8rem',
                                            padding: '0.2rem 0.6rem',
                                            borderRadius: '6px',
                                            background: 'rgba(255, 255, 255, 0.04)',
                                            border: '1px solid rgba(255, 255, 255, 0.04)',
                                            color: 'var(--text-main)',
                                          }}
                                        >
                                          {sub}
                                        </span>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Achievements */}
                                  {detail.achievements && detail.achievements.length > 0 && (
                                    <div>
                                      <h5
                                        style={{
                                          fontSize: '0.8rem',
                                          fontWeight: 600,
                                          textTransform: 'uppercase',
                                          color: 'var(--text-muted)',
                                          letterSpacing: '0.5px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '0.3rem',
                                          marginBottom: '0.35rem',
                                        }}
                                      >
                                        <Award size={12} /> Highlights
                                      </h5>
                                      <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
                                        {detail.achievements.map((ach, achIdx) => (
                                          <li
                                            key={achIdx}
                                            style={{
                                              fontSize: '0.85rem',
                                              color: 'var(--text-muted)',
                                              marginBottom: '0.2rem',
                                            }}
                                          >
                                            {ach}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .timeline-line {
            left: 15px !important;
          }
          .timeline-item > div:first-child {
            left: 5px !important;
          }
          .timeline-item > div:last-child {
            margin-left: 2.5rem !important;
          }
          .timeline-card-header {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .timeline-card-header > div:last-child {
            align-self: flex-end;
            margin-top: -2.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Education;
