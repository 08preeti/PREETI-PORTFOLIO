'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const CharacterIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-[340px] md:max-w-[420px] mx-auto aspect-square select-none">
      {/* Background Anime Speed Burst / Sunburst SVG */}
      <svg
        className="absolute inset-0 w-full h-full -z-10 animate-spin"
        style={{ animationDuration: '60s' }}
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="200" cy="200" r="180" stroke="#171827" strokeWidth="2" strokeDasharray="6 6" opacity="0.3" />
        <circle cx="200" cy="200" r="140" stroke="#FFDA79" strokeWidth="3" opacity="0.4" />
      </svg>

      {/* Main Comic Framed Illustration Box */}
      <div className="relative w-full h-full bg-paper-card border-3 border-ink shadow-comic-lg rounded-2xl overflow-hidden p-6 flex flex-col items-center justify-center">
        {/* Top manga corner title */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-comic-coral border border-ink" />
          <span className="text-[10px] font-mono font-bold tracking-widest text-ink uppercase">
            AVATAR // PREETI.EXE
          </span>
        </div>

        {/* Comic Halftone texture behind character */}
        <div className="absolute inset-0 halftone-overlay pointer-events-none" />

        {/* Central Vector Character Placeholder */}
        <div className="relative z-10 w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
          {/* Stylized Anime/Comic Developer Silhouette & Gear SVG */}
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background Halo */}
            <circle cx="100" cy="95" r="75" fill="#FFDA79" stroke="#171827" strokeWidth="3" />
            
            {/* Hair / Headgear Silhouette (Anime Stylized) */}
            <path
              d="M60 115 C55 85, 60 55, 95 45 C130 40, 145 60, 142 90 C145 105, 148 120, 148 135 C138 130, 132 118, 128 115 C120 120, 110 122, 100 122 C90 122, 80 120, 72 115 C68 118, 65 125, 60 115 Z"
              fill="#171827"
            />

            {/* Headphone Band */}
            <path
              d="M50 85 C50 50, 150 50, 150 85"
              stroke="#FF7185"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Headphone Earcups */}
            <rect x="42" y="78" width="14" height="26" rx="6" fill="#171827" stroke="#FF7185" strokeWidth="2" />
            <rect x="144" y="78" width="14" height="26" rx="6" fill="#171827" stroke="#FF7185" strokeWidth="2" />

            {/* Face / Jaw Outline */}
            <path
              d="M72 90 C72 120, 85 138, 100 138 C115 138, 128 120, 128 90 Z"
              fill="#F4F0E8"
              stroke="#171827"
              strokeWidth="2.5"
            />

            {/* Stylish Modern Glasses */}
            <rect x="74" y="86" width="22" height="15" rx="3" fill="#8D8BFF" stroke="#171827" strokeWidth="2.5" />
            <rect x="104" y="86" width="22" height="15" rx="3" fill="#8D8BFF" stroke="#171827" strokeWidth="2.5" />
            <line x1="96" y1="92" x2="104" y2="92" stroke="#171827" strokeWidth="2.5" />
            <line x1="68" y1="91" x2="74" y2="91" stroke="#171827" strokeWidth="2" />
            <line x1="126" y1="91" x2="132" y2="91" stroke="#171827" strokeWidth="2" />

            {/* Glasses Lens Glare Accent */}
            <line x1="77" y1="89" x2="84" y2="97" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="107" y1="89" x2="114" y2="97" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

            {/* Confident Smile */}
            <path d="M92 118 Q100 124 108 118" stroke="#171827" strokeWidth="2" strokeLinecap="round" />

            {/* Collar & Hoodie */}
            <path
              d="M65 145 C75 138, 125 138, 135 145 L150 190 L50 190 Z"
              fill="#8D8BFF"
              stroke="#171827"
              strokeWidth="3"
            />
            {/* Hoodie V-Neck line */}
            <path d="M85 145 L100 162 L115 145" stroke="#171827" strokeWidth="2.5" fill="#F4F0E8" />
            {/* Terminal prompt symbol on hoodie */}
            <text x="94" y="180" fontFamily="monospace" fontSize="14" fontWeight="bold" fill="#171827">
              &gt;_
            </text>
          </svg>
        </div>

        {/* Floating Code Glyph Badges around avatar */}
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-3 -right-3 z-30 px-2.5 py-1 bg-comic-coral text-white font-mono text-xs font-bold border-2 border-ink shadow-comic-sm rotate-6"
        >
          &lt;FullStack /&gt;
        </motion.div>

        <motion.div
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-2 -left-2 z-30 px-2 py-0.5 bg-comic-yellow text-ink font-mono text-[11px] font-bold border-2 border-ink shadow-comic-sm -rotate-6"
        >
          *CODE ART*
        </motion.div>

        {/* Bottom Panel Status bar */}
        <div className="w-full mt-3 pt-2.5 border-t-2 border-ink flex items-center justify-between text-[10px] font-mono text-ink-muted">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping inline-block" />
            ONLINE
          </span>
          <span className="tracking-widest">FPS: 60.0</span>
        </div>
      </div>
    </div>
  );
};
