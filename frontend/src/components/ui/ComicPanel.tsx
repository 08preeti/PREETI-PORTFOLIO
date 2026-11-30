'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ComicPanelProps {
  children: React.ReactNode;
  tag?: string;
  tagBg?: string;
  className?: string;
  hoverEffect?: boolean;
  soundEffect?: string;
  accentBar?: boolean;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({
  children,
  tag,
  tagBg = 'bg-comic-yellow',
  className = '',
  hoverEffect = true,
  soundEffect,
  accentBar = false,
}) => {
  return (
    <motion.div
      whileHover={
        hoverEffect
          ? {
              y: -4,
              transition: { duration: 0.15, ease: 'easeOut' },
            }
          : undefined
      }
      className={`relative bg-paper-card border-3 border-ink shadow-comic transition-shadow duration-200 ${
        hoverEffect ? 'hover:shadow-comic-md' : ''
      } ${className}`}
    >
      {/* Top Label Tag */}
      {tag && (
        <div className="absolute -top-3.5 left-4 z-20">
          <span
            className={`inline-block px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider text-ink border-2 border-ink shadow-comic-sm ${tagBg}`}
          >
            {tag}
          </span>
        </div>
      )}

      {/* Comic Sound Effect Floating Badge */}
      {soundEffect && (
        <div className="absolute -top-3 -right-2 z-20 pointer-events-none rotate-6">
          <span className="inline-block px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-ink bg-comic-coral border-2 border-ink shadow-comic-sm">
            {soundEffect}
          </span>
        </div>
      )}

      {/* Decorative Top Accent Bar */}
      {accentBar && (
        <div className="h-1.5 w-full bg-gradient-to-r from-comic-yellow via-comic-coral to-comic-violet border-b-2 border-ink" />
      )}

      {/* Comic Corner Screws / Notches */}
      <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-ink/20 pointer-events-none" />
      <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-ink/20 pointer-events-none" />
      <div className="absolute bottom-1 left-1 w-1.5 h-1.5 rounded-full bg-ink/20 pointer-events-none" />
      <div className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-ink/20 pointer-events-none" />

      {/* Panel Content */}
      <div className="p-5 md:p-6 relative z-10">{children}</div>
    </motion.div>
  );
};
