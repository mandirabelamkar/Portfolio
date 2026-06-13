import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 250, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device supports hover
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    // Hover states for links, buttons, and glass cards
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, input, select, textarea, .glass-card, [role="button"]');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => setHovered(true));
        el.addEventListener('mouseleave', () => setHovered(false));
      });
    };

    // Initial setup and observer for dynamic content
    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    // Click feedback
    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      observer.disconnect();
    };
  }, [cursorX, cursorY, isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Primary Pointer Dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: cursorXSpring,
          y: cursorYSpring,
          width: hovered ? 12 : 8,
          height: hovered ? 12 : 8,
          borderRadius: '50%',
          backgroundColor: hovered ? 'var(--secondary)' : 'var(--primary)',
          pointerEvents: 'none',
          zIndex: 9999,
          boxShadow: hovered 
            ? '0 0 15px var(--secondary-glow)' 
            : '0 0 8px var(--primary-glow)',
        }}
        animate={{
          scale: clicked ? 0.75 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      />
      {/* Outer Glow Ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: -10,
          left: -10,
          x: cursorXSpring,
          y: cursorYSpring,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid var(--primary)',
          opacity: 0.35,
          pointerEvents: 'none',
          zIndex: 9998,
        }}
        animate={{
          scale: hovered ? 1.5 : 1,
          borderColor: hovered ? 'var(--secondary)' : 'var(--primary)',
          opacity: hovered ? 0.65 : 0.35,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
    </>
  );
};

export default CustomCursor;
