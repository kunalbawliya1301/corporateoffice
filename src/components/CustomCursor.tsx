'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<string | null>(null); // 'explore' | 'inquire' | 'read' | 'pointer' | null
  const [isVisible, setIsVisible] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 35, stiffness: 350, mass: 0.35 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if hovering over input/textarea/select
      if (target.closest('input, textarea, select')) {
        setCursorType('hidden');
        return;
      }

      // Check for custom cursor triggers
      const cursorTrigger = target.closest('[data-cursor]') as HTMLElement;
      if (cursorTrigger) {
        const type = cursorTrigger.getAttribute('data-cursor');
        setCursorType(type);
        return;
      }

      // Fallback for standard buttons & links
      const isInteractive = target.closest('a, button, [role="button"]');
      if (isInteractive) {
        setCursorType('pointer');
      } else {
        setCursorType(null);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  const isActionCursor = cursorType && ['explore', 'view', 'read'].includes(cursorType);

  return (
    <>
      {/* Follower Badge / Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none flex items-center justify-center select-none"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          zIndex: 99999,
        }}
        animate={{
          width: cursorType === 'hidden' ? 0 : (isActionCursor ? 60 : (cursorType === 'pointer' ? 36 : 10)),
          height: cursorType === 'hidden' ? 0 : (isActionCursor ? 60 : (cursorType === 'pointer' ? 36 : 10)),
          opacity: cursorType === 'hidden' ? 0 : 1,
          backgroundColor: isActionCursor 
            ? 'rgba(15, 23, 42, 0.95)' // Dark slate badge for action cursor
            : (cursorType === 'pointer' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(245, 158, 11, 0.2)'),
          border: isActionCursor
            ? '1px solid rgba(255, 255, 255, 0.1)'
            : (cursorType === 'pointer' ? '1px solid #f59e0b' : '1px solid rgba(245, 158, 11, 0.4)'),
          backdropFilter: isActionCursor ? 'blur(4px)' : 'blur(0px)',
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 25 }}
      >
        {isActionCursor && (
          <motion.svg 
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-5 h-5 text-amber-500 fill-amber-500/10"
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.8" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M4 4l7.07 17 2.51-7.39L21 11.1Z" />
          </motion.svg>
        )}
      </motion.div>

      {/* Tiny Center Pointer Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-amber-500 rounded-full pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          zIndex: 99999,
        }}
        animate={{
          scale: cursorType === 'hidden' ? 0 : (cursorType ? 0 : 1),
          opacity: cursorType === 'hidden' ? 0 : 1,
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}
