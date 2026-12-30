'use client';
import './Button.styles.css';

import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'forest' | 'dark' | 'outline' | 'ghost' | 'lime';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export function Button({
  variant = 'dark',
  size = 'md',
  href,
  target,
  rel,
  children,
  className,
  ...props
}: ButtonProps) {
  const baseStyles = 'x-button-base-styles-1';

  const variants = {
    dark: 'x-button-dark-2',
    forest: 'x-button-forest-3',
    primary: 'x-button-forest-3',
    outline: 'x-button-outline-4',
    ghost: 'x-button-ghost-5',
    lime: 'x-button-lime-6',
  };

  const sizes = {
    sm: 'x-button-sm-7',
    md: 'x-button-md-8',
    lg: 'x-button-lg-9',
  };

  const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        className={combinedClassName}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
