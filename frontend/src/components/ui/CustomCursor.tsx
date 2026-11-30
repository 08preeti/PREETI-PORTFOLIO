'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button')
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (shouldReduceMotion || !isVisible) {
    return null;
  }

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Outer comic crosshair circle */}
      <motion.div
        animate={{
          x: position.x - (isPointer ? 16 : 10),
          y: position.y - (isPointer ? 16 : 10),
          scale: isPointer ? 1.25 : 1,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 400, mass: 0.1 }}
        className={`fixed top-0 left-0 w-5 h-5 rounded-full border-2 border-ink ${
          isPointer ? 'bg-comic-yellow/50' : 'bg-transparent'
        }`}
      />
      {/* Center pinpoint */}
      <div
        style={{
          transform: `translate(${position.x - 2}px, ${position.y - 2}px)`,
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-comic-coral"
      />
    </div>
  );
};
