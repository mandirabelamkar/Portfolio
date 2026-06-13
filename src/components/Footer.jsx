import React from 'react';
import { Mail } from 'lucide-react';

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

const LinkedinIcon = ({ size = 20, ...props }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = () => {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--card-border)',
        background: 'rgba(3, 3, 3, 0.4)',
        backdropFilter: 'blur(10px)',
        padding: '3rem 0 2rem 0',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
        
        {/* Footer Upper Section */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
          className="footer-row"
        >
          {/* Logo Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img src="/src/assets/logo.svg" alt="Logo" style={{ width: '32px', height: '32px' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.5px' }} className="text-gradient-cyan-blue">
              MANDIRA
            </span>
          </div>

          {/* Availability Status Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '50px',
              padding: '0.4rem 1rem',
              fontSize: '0.8rem',
              fontWeight: 600,
              color: '#10b981',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 8px #10b981',
                display: 'inline-block',
                animation: 'pulse-badge 1.8s infinite ease-in-out',
              }}
            />
            <span>Available for Internships</span>
          </div>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a
              href="https://linkedin.com/in/mandirabelamkar"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
              className="footer-social-link"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="https://github.com/mandirabelamkar"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
              className="footer-social-link"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="mailto:mandira.belamkar@email.com"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
              className="footer-social-link"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Divider line */}
        <div style={{ width: '100%', height: '1px', background: 'var(--card-border)' }} />

        {/* Footer Bottom copyright */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
          }}
          className="footer-bottom-row"
        >
          <span>&copy; {new Date().getFullYear()} Mandira Belamkar. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#home" style={{ transition: 'color 0.2s ease' }} className="footer-nav-link">Home</a>
            <a href="#about" style={{ transition: 'color 0.2s ease' }} className="footer-nav-link">About</a>
            <a href="#projects" style={{ transition: 'color 0.2s ease' }} className="footer-nav-link">Projects</a>
            <a href="#contact" style={{ transition: 'color 0.2s ease' }} className="footer-nav-link">Contact</a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-badge {
          0%, 100% { opacity: 0.5; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        .footer-social-link:hover {
          color: var(--primary) !important;
        }
        .footer-nav-link:hover {
          color: var(--primary) !important;
        }
        @media (max-width: 600px) {
          .footer-row, .footer-bottom-row {
            flex-direction: column !important;
            gap: 1.25rem !important;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
