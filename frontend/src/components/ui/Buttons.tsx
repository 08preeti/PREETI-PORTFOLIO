'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  target?: string;
  rel?: string;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  href,
  className = '',
  icon,
  disabled = false,
  type = 'button',
  target,
  rel,
}) => {
  const content = (
    <span className="inline-flex items-center justify-center gap-2">
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );

  const baseStyles =
    'inline-block px-5 py-2.5 text-xs md:text-sm font-mono font-bold uppercase tracking-wider text-ink bg-comic-yellow border-2.5 border-ink shadow-comic hover:bg-[#ffe194] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-comic-md active:translate-x-1 active:translate-y-1 active:shadow-comic-sm transition-all duration-150 select-none text-center disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={`${baseStyles} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${className}`}
    >
      {content}
    </button>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  href,
  className = '',
  icon,
  disabled = false,
  type = 'button',
  target,
  rel,
}) => {
  const content = (
    <span className="inline-flex items-center justify-center gap-2">
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );

  const baseStyles =
    'inline-block px-5 py-2.5 text-xs md:text-sm font-mono font-bold uppercase tracking-wider text-ink bg-paper-card border-2.5 border-ink shadow-comic hover:bg-paper-light hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-comic-md active:translate-x-1 active:translate-y-1 active:shadow-comic-sm transition-all duration-150 select-none text-center disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={`${baseStyles} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${className}`}
    >
      {content}
    </button>
  );
};
