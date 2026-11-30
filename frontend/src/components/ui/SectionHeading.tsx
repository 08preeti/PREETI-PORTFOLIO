'use client';

import React from 'react';

interface SectionHeadingProps {
  chapter: string;
  title: string;
  subtitle?: string;
  soundEffect?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  chapter,
  title,
  subtitle,
  soundEffect,
  align = 'left',
  className = '',
}) => {
  return (
    <div
      className={`mb-12 relative ${
        align === 'center' ? 'text-center mx-auto' : 'text-left'
      } ${className}`}
    >
      {/* Chapter Marker */}
      <div className={`flex items-center gap-2 mb-2 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="inline-block px-2.5 py-0.5 text-[11px] font-mono font-bold tracking-widest text-ink bg-comic-yellow border-2 border-ink shadow-comic-sm">
          {chapter}
        </span>
        {soundEffect && (
          <span className="text-xs font-black text-comic-coral font-mono tracking-wider animate-pulse">
            {soundEffect}
          </span>
        )}
      </div>

      {/* Main Comic Heading with Ink Drop Shadow */}
      <div className="relative inline-block">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-ink uppercase font-sans">
          {title}
        </h2>
        {/* Comic underline highlight */}
        <div className="h-2 w-full bg-comic-coral border-2 border-ink -mt-1 md:-mt-2 relative -z-10 shadow-comic-sm" />
      </div>

      {/* Narrative Subtitle */}
      {subtitle && (
        <p className="mt-3 text-sm md:text-base text-ink-muted font-medium max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
