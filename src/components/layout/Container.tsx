import './Container.styles.css';
import * as React from 'react';
import { cn } from '@/lib/utils';

export type ContainerProps = React.HTMLAttributes<HTMLDivElement>;

export function Container({ className, children, ...props }: ContainerProps) {
  return (
    <div className={cn('x-container-div-1', className)} {...props}>
      {children}
    </div>
  );
}
