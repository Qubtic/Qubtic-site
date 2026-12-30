'use client';
import './NotchedCard.styles.css';

import * as React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NotchedCardProps {
  image: string;
  alt: string;
  aspectRatio?: 'square' | 'video' | '4/3';
  showButton?: boolean;
  className?: string;
}

export function NotchedCard({
  image,
  alt,
  aspectRatio = '4/3',
  showButton = true,
  className,
}: NotchedCardProps) {
  const aspectClasses = {
    square: 'x-notched-card-square-1',
    video: 'x-notched-card-video-2',
    '4/3': 'x-notched-card-4-3-3',
  };

  return (
    <div
      className={cn(
        'x-notched-card-div-4',
        aspectClasses[aspectRatio],
        className
      )}
    >
      <div className="x-notched-card-div-5">
        <Image
          src={image}
          alt={alt}
          fill
          className="x-notched-card-image-6"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      {/* Pixel-Perfect Bottom-Right Cutout Notch with Neon Button (Matching Image 1 & 2) */}
      {showButton && (
        <div className="x-notched-card-div-7">
          <div className="x-notched-card-div-8">
            {/* SVG Mask Background creating the smooth organic inverted fillet curve */}
            <svg
              className="x-notched-card-svg-9"
              viewBox="0 0 96 96"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M96 0H66C66 22 55 35 37 35C18 35 17 49 17 66C17 82 11 90 0 90V96H96V0Z" />
            </svg>

            {/* Vibrant Neon Lime Circular Action Button */}
            <div className="x-notched-card-div-10">
              <div className="x-notched-card-div-11">
                <ArrowUpRight className="x-notched-card-arrow-up-right-12" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
