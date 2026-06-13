import React from 'react';
import { Award, Compass, Star, ExternalLink, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const achievementsData = [
  {
    id: 1,
    category: 'Open Source',
    title: 'GSSoC Participant (GirlScript Summer of Code)',
    authority: 'GirlScript Foundation',
    date: '2024 / 2025',
    desc: 'Actively contributed to multiple open-source repositories. Resolved frontend issues, fixed system documentation, and collaborated with global engineering teams to improve software accessibility.',
    icon: Compass,
    color: '#ff7b00',
  },
  {
    id: 2,
    category: 'Certifications',
    title: 'Java Programming Masterclass',
    authority: 'Udemy Academic Certification',
    date: 'Dec 2024',
    desc: 'Completed comprehensive course covers OOP principles, Java Collections Framework, Multi-threading, File handling, and design patterns. Completed 120+ hands-on exercises.',
    icon: Award,
    color: '#00d2ff',
  },
  {
    id: 3,
    category: 'Badges',
    title: 'Gold Badge in Java & Problem Solving',
    authority: 'HackerRank Profile Accreditation',
    date: 'Ongoing',
    desc: 'Earned 5-Star Gold Badges on HackerRank for solving complex data structure, control flow, array processing, and algorithms problems using Java and C languages.',
    icon: Star,
    color: '#00f2fe',
  },
  {
    id: 4,
    category: 'College Academic',
    title: 'Runner Up - College Coding Hackathon',
    authority: 'Developer Club HackSprint',
    date: 'Oct 2024',
    desc: 'Designed and co-developed a responsive Web Hub concept under a 24-hour coding sprint. Managed application routing, state logic, and visual timeline transitions.',
    icon: Award,
    color: '#9d4edd',
  },
];

const Achievements = () => {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 90, damping: 15 },
    },
  };

  return (
    <section id="achievements">
      <div className="container">
        <h2 className="section-title">Milestones & Achievements</h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginTop: '2rem',
          }}
          className="achievements-grid"
        >
          {achievementsData.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="glass-card achievement-card"
                style={{
                  padding: '2rem 1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  textAlign: 'left',
                }}
              >
                {/* Badge Category & Icon Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.15rem 0.5rem',
                      background: 'rgba(255, 255, 255, 0.03)',
                      borderRadius: '4px',
                      border: '1px solid var(--card-border)',
                      color: item.color,
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.category}
                  </span>
                  
                  {/* Badge Glow Circle */}
                  <div
                    style={{
                      background: `rgba(255, 255, 255, 0.02)`,
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `1.5px solid ${item.color}33`,
                      boxShadow: `0 0 10px ${item.color}11`,
                      color: item.color,
                    }}
                    className="achievement-badge"
                  >
                    <Icon size={18} />
                  </div>
                </div>

                {/* Info Text */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    {item.title}
                  </h3>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.85rem',
                      color: 'var(--text-muted)',
                      fontWeight: 500,
                    }}
                  >
                    <span>{item.authority}</span>
                    <span>{item.date}</span>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6, marginTop: '0.5rem' }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      
      <style>{`
        .achievement-card {
          transition: all 0.3s ease;
        }
        .achievement-card:hover {
          transform: translateY(-5px);
        }
        .achievement-card:hover .achievement-badge {
          transform: rotate(360deg);
          transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
    </section>
  );
};

export default Achievements;
