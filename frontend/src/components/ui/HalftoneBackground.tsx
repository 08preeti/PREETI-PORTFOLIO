'use client';

import React from 'react';

interface HalftoneBackgroundProps {
  className?: string;
  variant?: 'subtle' | 'accent' | 'speed-lines';
}

export const HalftoneBackground: React.FC<HalftoneBackgroundProps> = ({
  className = '',
  variant = 'subtle',
}) => {
  if (variant === 'speed-lines') {
    return (
      <div
        className={`absolute inset-0 pointer-events-none action-lines opacity-40 ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`absolute inset-0 pointer-events-none ${
        variant === 'accent' ? 'halftone-accent' : 'halftone-overlay'
      } ${className}`}
      aria-hidden="true"
    />
  );
};
