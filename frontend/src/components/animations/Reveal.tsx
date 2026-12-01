'use client';

import React, { useRef, useMemo } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';

export interface RevealProps {
  as?: 'div' | 'section' | 'article' | 'span' | 'h2' | 'h3' | 'p';
  className?: string;
  children: React.ReactNode;
  direction?: RevealDirection;
  distance?: number;
  rotate?: number;
  blur?: boolean;
  start?: number;
  end?: number;
  offset?: [string, string];
  spring?: {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
  delay?: number;
}

const DIRECTION_OFFSETS: Record<RevealDirection, { x: number; y: number; scale?: number }> = {
  up: { x: 0, y: 70 },
  down: { x: 0, y: -70 },
  left: { x: -120, y: 0 },
  right: { x: 120, y: 0 },
  scale: { x: 0, y: 0, scale: 0.92 },
  none: { x: 0, y: 0 },
};

// Snappier spring matching reference Reveal.jsx so scroll ticks produce immediate, alive motion
const DEFAULT_SPRING = {
  stiffness: 260,
  damping: 26,
  mass: 0.5,
};

export const Reveal: React.FC<RevealProps> = ({
  as = 'div',
  className = '',
  children,
  direction = 'up',
  distance,
  rotate = 0,
  blur = false,
  start = 0.95,
  end = 0.55,
  offset,
  spring = DEFAULT_SPRING,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const MotionTag = (motion[as] ?? motion.div) as typeof motion.div;

  const computedOffset = useMemo(() => {
    if (offset) return offset;
    const startPct = `${Math.round(start * 100)}%`;
    const endPct = `${Math.round(end * 100)}%`;
    return [`start ${startPct}`, `start ${endPct}`] as [string, string];
  }, [offset, start, end]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: computedOffset as any,
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: spring.stiffness ?? DEFAULT_SPRING.stiffness,
    damping: spring.damping ?? DEFAULT_SPRING.damping,
    mass: spring.mass ?? DEFAULT_SPRING.mass,
  });

  const base = DIRECTION_OFFSETS[direction] ?? DIRECTION_OFFSETS.up;

  const initialX = distance != null ? Math.sign(base.x || 0) * distance : base.x;
  const initialY = distance != null ? Math.sign(base.y || 0) * distance : base.y;
  const initialScale = base.scale ?? 0.98;

  const x = useTransform(progress, [0, 1], [initialX, 0]);
  const y = useTransform(progress, [0, 1], [initialY, 0]);
  const opacity = useTransform(progress, [0, 0.55, 1], [0, 0.9, 1]);
  const scale = useTransform(progress, [0, 1], [initialScale, 1]);
  const rotation = useTransform(progress, [0, 1], [rotate, 0]);
  const blurValue = useTransform(progress, [0, 1], [blur ? 8 : 0, 0]);
  const blurFilter = useTransform(blurValue, (v) => (v > 0.05 ? `blur(${v}px)` : 'none'));

  if (prefersReducedMotion) {
    const Tag = as as keyof JSX.IntrinsicElements;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      style={{
        x,
        y,
        opacity,
        scale,
        rotate: rotation,
        filter: blur ? blurFilter : undefined,
        transformPerspective: 1200,
        willChange: 'transform, opacity, filter',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
