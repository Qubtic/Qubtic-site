'use client';
import './PricingAnimation.styles.css';

import { useEffect, useRef, useState } from 'react';
import lottie, { AnimationItem } from 'lottie-web';

export function PricingAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    fetch('/animations/pricing-animation.json')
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
        console.error('Failed to load Pricing Lottie animation:', err);
        setLoading(false);
      });

    return () => {
      if (animRef.current) {
        animRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="x-pricing-animation-div-1">
      {loading && (
        <div className="x-pricing-animation-div-2">
          <div className="x-pricing-animation-div-3" />
        </div>
      )}
      <div ref={containerRef} className="x-pricing-animation-div-4" />
    </div>
  );
}
