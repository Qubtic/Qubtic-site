import './Badge.styles.css';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'forest' | 'lime' | 'outline' | 'subtle';
  children: React.ReactNode;
}

export function Badge({
  variant = 'default',
  children,
  className,
  ...props
}: BadgeProps) {
  const baseStyles = 'x-badge-base-styles-1';

  const variants = {
    default: 'x-badge-default-2',
    forest: 'x-badge-forest-3',
    lime: 'x-badge-lime-4',
    outline: 'x-badge-outline-5',
    subtle: 'x-badge-subtle-6',
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
