'use client';
import './NotFoundAnimation.styles.css';

import { useEffect, useRef, useState } from 'react';
import lottie, { AnimationItem } from 'lottie-web';

export function NotFoundAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    fetch('/animations/404-animation.json')
      .then((res) => res.json())
      .then((animationData) => {
        if (!containerRef.current) return;

        if (animRef.current) {
          animRef.current.destroy();
        }

        animRef.current = lottie.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData,
        });

        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load 404 Lottie animation:', err);
        setLoading(false);
      });

    return () => {
      if (animRef.current) {
        animRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="x-not-found-animation-div-1">
      {loading && (
        <div className="x-not-found-animation-div-2">
          <div className="x-not-found-animation-div-3" />
        </div>
      )}
      <div ref={containerRef} className="x-not-found-animation-div-4" />
    </div>
  );
}
