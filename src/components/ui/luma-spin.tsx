'use client';
import './luma-spin.styles.css';

import React from 'react';
import { cn } from '@/lib/utils';

export interface LumaSpinProps {
  className?: string;
  size?: number; // width/height in px, default 65
  color?: string; // shadow color
  strokeWidth?: number;
}

export const LumaSpin: React.FC<LumaSpinProps> = ({
  className,
  size = 65,
  color,
  strokeWidth,
}) => {
  const borderWidth = strokeWidth || Math.max(3, Math.round(size * 0.05));

  return (
    <div
      className={cn('x-luma-spin-div-1', className)}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <span
        className="luma-spin-anim x-luma-spin-span-2"
        style={{
          boxShadow: color ? `inset 0 0 0 ${borderWidth}px ${color}` : `inset 0 0 0 ${borderWidth}px currentColor`,
        }}
      />
      <span
        className="luma-spin-anim luma-spin-delay x-luma-spin-span-2"
        style={{
          boxShadow: color ? `inset 0 0 0 ${borderWidth}px ${color}` : `inset 0 0 0 ${borderWidth}px currentColor`,
        }}
      />
    </div>
  );
};

export const Component = LumaSpin;
export default LumaSpin;
