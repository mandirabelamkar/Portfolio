import React from 'react';
import { Terminal, Cpu, Code, Database, Layers, Globe, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const floatingIcons = [
  { icon: Terminal, top: '15%', left: '8%', size: 36, delay: 0, duration: 22, color: 'var(--primary)' },
  { icon: Cpu, top: '25%', right: '10%', size: 48, delay: 2, duration: 26, color: 'var(--secondary)' },
  { icon: Code, top: '45%', left: '5%', size: 40, delay: 5, duration: 24, color: 'var(--accent)' },
  { icon: Database, top: '55%', right: '7%', size: 38, delay: 1, duration: 28, color: 'var(--primary)' },
  { icon: Layers, top: '75%', left: '9%', size: 44, delay: 4, duration: 25, color: 'var(--secondary)' },
  { icon: Globe, top: '85%', right: '6%', size: 42, delay: 3, duration: 23, color: 'var(--accent)' },
  { icon: Award, top: '35%', left: '88%', size: 34, delay: 6, duration: 27, color: '#ffb703' },
];

const TechBackground = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 3,
      }}
    >
      {floatingIcons.map((item, idx) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={idx}
            style={{
              position: 'absolute',
              top: item.top,
              left: item.left,
              right: item.right,
              color: item.color,
              opacity: 0.1,
              filter: `drop-shadow(0 0 8px ${item.color})`,
            }}
            animate={{
              y: [0, -25, 0],
              x: [0, 15, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
          >
            <Icon size={item.size} />
          </motion.div>
        );
      })}
    </div>
  );
};

export default TechBackground;
