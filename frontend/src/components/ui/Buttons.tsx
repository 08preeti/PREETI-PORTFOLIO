'use client';

import React from 'react';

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
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium rounded-xl text-white bg-brand-500 hover:bg-brand-600 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 select-none text-center disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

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
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium rounded-xl text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 select-none text-center disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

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

export const OutlineButton: React.FC<ButtonProps> = ({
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
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium rounded-xl text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800 hover:bg-brand-50 dark:hover:bg-brand-950/40 transition-all duration-200 select-none text-center disabled:opacity-50 cursor-pointer';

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
