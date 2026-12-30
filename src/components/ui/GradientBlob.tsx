import './GradientBlob.styles.css';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface GradientBlobProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: 'blue' | 'purple' | 'cyan';
  size?: 'sm' | 'md' | 'lg';
}

export function GradientBlob({
  className,
  color = 'blue',
  size = 'md',
  ...props
}: GradientBlobProps) {
  const colors = {
    blue: 'x-gradient-blob-blue-1',
    purple: 'x-gradient-blob-purple-2',
    cyan: 'x-gradient-blob-cyan-3',
  };

  const sizes = {
    sm: 'x-gradient-blob-sm-4',
    md: 'x-gradient-blob-md-5',
    lg: 'x-gradient-blob-lg-6',
  };

  return (
    <div
      className={cn(
        'animate-pulse-slow x-gradient-blob-div-7',
        colors[color],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
