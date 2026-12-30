import './SectionHeading.styles.css';
import * as React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

export interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  darkTheme?: boolean;
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'left',
  darkTheme = false,
  className,
}: SectionHeadingProps) {
  const alignment = {
    left: 'x-section-heading-left-1',
    center: 'x-section-heading-center-2',
    right: 'x-section-heading-right-3',
  };

  return (
    <div className={cn('x-section-heading-div-4', alignment[align], className)}>
      {badge && (
        <Badge variant={darkTheme ? 'subtle' : 'forest'} className="x-section-heading-badge-5">
          {badge}
        </Badge>
      )}
      <h2
        className={cn(
          'x-section-heading-h2-6',
          darkTheme ? 'x-section-heading-h2-7' : 'x-section-heading-h2-8'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'x-section-heading-p-9',
            darkTheme ? 'x-section-heading-p-10' : 'x-section-heading-p-11'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
