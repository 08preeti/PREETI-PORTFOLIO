'use client';

import React from 'react';

interface SpeechBubbleProps {
  children: React.ReactNode;
  speaker?: string;
  tailDirection?: 'bottom-left' | 'bottom-right' | 'left' | 'right';
  className?: string;
  variant?: 'speech' | 'thought' | 'shout';
  bg?: string;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  children,
  speaker,
  tailDirection = 'bottom-left',
  className = '',
  variant = 'speech',
  bg = 'bg-paper-card',
}) => {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Speaker Name Tag */}
      {speaker && (
        <div className="absolute -top-3 left-3 z-20">
          <span className="inline-block px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-ink bg-comic-coral border-2 border-ink shadow-comic-sm">
            {speaker}
          </span>
        </div>
      )}

      {/* Bubble Container */}
      <div
        className={`relative z-10 p-3.5 md:p-4 text-ink font-medium text-xs md:text-sm border-2 md:border-3 border-ink shadow-comic ${bg} ${
          variant === 'shout' ? 'rounded-none uppercase tracking-wide' : 'rounded-xl'
        }`}
      >
        {children}
      </div>

      {/* Bubble Tail Pointer */}
      {tailDirection === 'bottom-left' && (
        <div className="absolute -bottom-2.5 left-6 z-20 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-ink">
          <div className="absolute -top-[11px] -left-[6px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-paper-card" />
        </div>
      )}

      {tailDirection === 'bottom-right' && (
        <div className="absolute -bottom-2.5 right-6 z-20 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-ink">
          <div className="absolute -top-[11px] -left-[6px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-paper-card" />
        </div>
      )}

      {tailDirection === 'left' && (
        <div className="absolute top-1/2 -left-2.5 -translate-y-1/2 z-20 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px] border-r-ink">
          <div className="absolute -top-[6px] left-[2px] w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[8px] border-r-paper-card" />
        </div>
      )}
    </div>
  );
};
