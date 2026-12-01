'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  chapter?: string;
  title: string;
  subtitle?: string;
  soundEffect?: string;
  badge?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  chapter,
  title,
  subtitle,
  badge,
  align = 'left',
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const label = badge || chapter;

  if (shouldReduceMotion) {
    return (
      <div
        className={`mb-12 md:mb-16 ${
          align === 'center' ? 'text-center mx-auto' : 'text-left'
        } ${className}`}
      >
        {label && (
          <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-brand-500 dark:text-brand-400 mb-2">
            {label}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-50 font-heading">
          {title}
        </h2>
        <div
          className={`h-1 w-14 bg-brand-500 rounded-full my-3.5 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        />
        {subtitle && (
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed font-normal">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`mb-10 md:mb-14 ${
        align === 'center' ? 'text-center mx-auto' : 'text-left'
      } ${className}`}
    >
      {/* Category / Chapter Label */}
      {label && (
        <div className="mb-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider text-brand-600 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/40 border border-brand-200/60 dark:border-brand-800/40">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
            {label}
          </span>
        </div>
      )}

      {/* Main Heading */}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-50 font-heading">
        {title}
      </h2>

      {/* Horizontal Drawing Accent Line */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 56, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`h-1 bg-gradient-to-r from-brand-500 to-indigo-400 rounded-full my-3.5 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />

      {/* Narrative Subtitle */}
      {subtitle && (
        <p
          className={`text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed font-normal ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
