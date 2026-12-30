'use client';
import './TechLoader.styles.css';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export interface TechLoaderProps {
  size?: 'inline' | 'sm' | 'md' | 'lg' | 'fullscreen';
  text?: string;
  className?: string;
}

export function TechLoader({
  size = 'md',
  text,
  className,
}: TechLoaderProps) {
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (size !== 'fullscreen') return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) return 98;
        const jump = Math.floor(Math.random() * 15) + 8;
        return Math.min(prev + jump, 98);
      });
    }, 180);
    return () => clearInterval(interval);
  }, [size]);

  // 1. INLINE LOADER (Buttons, small UI elements)
  if (size === 'inline') {
    return (
      <span className={cn('x-tech-loader-span-1', className)}>
        <span className="x-tech-loader-span-2">
          <svg className="x-tech-loader-svg-3" viewBox="0 0 24 24" fill="none">
            <circle
              className="x-tech-loader-circle-4"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="x-tech-loader-path-5"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span className="x-tech-loader-span-6" />
        </span>
        {text && (
          <span className="x-tech-loader-span-7">
            {text}
          </span>
        )}
      </span>
    );
  }

  // 2. FULLSCREEN CINEMATIC PRELOADER
  if (size === 'fullscreen') {
    return (
      <div className="x-tech-loader-div-8">
        {/* Ambient Studio Lighting / Radial Backdrop Glows */}
        <div className="x-tech-loader-div-9" />
        <div className="x-tech-loader-div-10" />
        <div className="x-tech-loader-div-11" />

        {/* Subtle Cyber Grid Texture */}
        <div
          className="x-tech-loader-div-12"
          style={{
            backgroundImage: `linear-gradient(#CCFF00 1px, transparent 1px), linear-gradient(90deg, #CCFF00 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />

        {/* Central Tech Module Container */}
        <div className="x-tech-loader-div-13">
          
          {/* THE TECH HOLDER / ORBITAL CORE */}
          <div className="x-tech-loader-div-14">
            {/* Ambient Aura Behind Core */}
            <div className="x-tech-loader-div-15" />

            {/* Outer Reticle Ring with Rotating Dashes */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
              className="x-tech-loader-div-16"
            />

            {/* Middle Precision Segment Ring (Counter-rotating) */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="x-tech-loader-div-17"
            />

            {/* Inner Pulsing Radar Track */}
            <motion.div
              animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="x-tech-loader-div-18"
            />

            {/* Corner Tech Framing Brackets */}
            <div className="x-tech-loader-div-19">
              <span className="x-tech-loader-span-20" />
              <span className="x-tech-loader-span-21" />
              <span className="x-tech-loader-span-22" />
              <span className="x-tech-loader-span-23" />
            </div>

            {/* Center Dynamic Brand Mark / Quantum Node */}
            <div className="x-tech-loader-div-24">
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  filter: [
                    'drop-shadow(0 0 10px rgba(204,255,0,0.5))',
                    'drop-shadow(0 0 20px rgba(204,255,0,0.8))',
                    'drop-shadow(0 0 10px rgba(204,255,0,0.5))',
                  ],
                }}
                transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                className="x-tech-loader-div-25"
              >
                <Image
                  src="/images/brand/qubtic-mark-white.png"
                  alt="Qubtic Core"
                  fill
                  priority
                  sizes="40px"
                  className="x-tech-loader-image-26"
                />
              </motion.div>
            </div>
          </div>

          {/* Upper Micro Telemetry Badge */}
          <div className="x-tech-loader-div-27">
            <span className="x-tech-loader-span-28">
              <span className="x-tech-loader-span-29" />
              <span className="x-tech-loader-span-30" />
            </span>
            <span className="x-tech-loader-span-31">
              QUBTIC CORE ENGINE · v2.6
            </span>
          </div>

          {/* Primary Status Title */}
          <h2 className="x-tech-loader-h2-32">
            {text || 'INITIALIZING QUBTIC STUDIO...'}
          </h2>

          {/* High-Tech Dynamic Progress Track Bar */}
          <div className="x-tech-loader-div-33">
            <div className="x-tech-loader-div-34">
              <motion.div
                className="x-tech-loader-div-35"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.3 }}
              />
            </div>
          </div>

          {/* Bottom Telemetry Metrics Readout */}
          <div className="x-tech-loader-div-36">
            <span className="x-tech-loader-span-37">
              <span className="x-tech-loader-span-38" />
              <span>SYNCING DATA</span>
            </span>
            <span className="x-tech-loader-span-39">{progress}%</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. COMPONENT & MODAL EMBEDDED LOADERS (sm, md, lg)
  const dimensions = {
    sm: { container: 'x-tech-loader-container-40', core: 'x-tech-loader-core-41', text: 'x-tech-loader-text-42', stroke: 1 },
    md: { container: 'x-tech-loader-container-43', core: 'x-tech-loader-core-44', text: 'x-tech-loader-text-45', stroke: 1.5 },
    lg: { container: 'x-tech-loader-container-46', core: 'x-tech-loader-container-40', text: 'x-tech-loader-text-47', stroke: 2 },
  };

  const currentDim = dimensions[size as 'sm' | 'md' | 'lg'] || dimensions.md;

  return (
    <div className={cn('x-tech-loader-div-48', className)}>
      {/* Tech Ring Holder */}
      <div className={cn('x-tech-loader-div-49', currentDim.container)}>
        {/* Ambient Glow */}
        <div className="x-tech-loader-div-50" />

        {/* Rotating Outer Dashed Orbit */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
          className="x-tech-loader-div-51"
        />

        {/* Counter Rotating Reticle Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
          className="x-tech-loader-div-52"
        />

        {/* Inner Pulsing Core */}
        <motion.div
          animate={{ scale: [0.92, 1.08, 0.92] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="x-tech-loader-div-53"
        >
          <span className="x-tech-loader-span-54" />
        </motion.div>
      </div>

      {/* Status Text with Pulsing Radar Dot */}
      {text && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn('x-tech-loader-div-55', currentDim.text)}
        >
          <span>{text}</span>
          <span className="x-tech-loader-span-56">
            <span className="x-tech-loader-span-57" />
            <span className="x-tech-loader-span-58" />
          </span>
        </motion.div>
      )}
    </div>
  );
}

export default TechLoader;
