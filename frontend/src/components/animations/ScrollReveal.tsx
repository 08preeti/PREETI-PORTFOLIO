'use client';

import React from 'react';
import { Reveal, RevealProps } from './Reveal';

export interface ScrollRevealProps extends RevealProps {
  duration?: number;
  amount?: number | 'some' | 'all';
}

export const ScrollReveal: React.FC<ScrollRevealProps> = (props) => {
  return <Reveal {...props} />;
};

export default ScrollReveal;
