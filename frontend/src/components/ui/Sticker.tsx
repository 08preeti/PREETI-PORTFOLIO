'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface StickerProps {
  label: string;
  variant?: 'yellow' | 'coral' | 'violet' | 'cyan' | 'mint' | 'white';
  rotation?: number;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const colorMap = {
  yellow: 'bg-comic-yellow text-ink border-ink',
  coral: 'bg-comic-coral text-white border-ink',
  violet: 'bg-comic-violet text-white border-ink',
  cyan: 'bg-comic-cyan text-ink border-ink',
  mint: 'bg-comic-mint text-ink border-ink',
  white: 'bg-paper-card text-ink border-ink',
};

const sizeMap = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-3 py-1 text-xs',
  lg: 'px-4 py-1.5 text-sm',
};

export const Sticker: React.FC<StickerProps> = ({
  label,
  variant = 'yellow',
  rotation = 0,
  size = 'md',
  icon,
  className = '',
  onClick,
}) => {
  return (
    <motion.span
      style={{ rotate: `${rotation}deg` }}
      whileHover={{
        scale: 1.08,
        rotate: rotation > 0 ? rotation + 2 : rotation - 2,
        transition: { type: 'spring', stiffness: 400, damping: 15 },
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 font-mono font-bold tracking-tight rounded-md border-2 shadow-comic-sm cursor-default select-none ${colorMap[variant]} ${sizeMap[size]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{label}</span>
    </motion.span>
  );
};
