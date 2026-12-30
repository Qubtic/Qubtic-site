'use client';
import './PricingToggle.styles.css';

import { cn } from '@/lib/utils';

interface PricingToggleProps {
  isAnnual: boolean;
  onToggle: (value: boolean) => void;
}

export function PricingToggle({ isAnnual, onToggle }: PricingToggleProps) {
  return (
    <div className="x-pricing-toggle-div-1">
      <div className="x-pricing-toggle-div-2">
        <button
          onClick={() => onToggle(false)}
          className={cn(
            'x-pricing-toggle-button-3',
            !isAnnual
              ? 'x-pricing-toggle-button-4'
              : 'x-pricing-toggle-button-5'
          )}
        >
          Monthly
        </button>
        <button
          onClick={() => onToggle(true)}
          className={cn(
            'x-pricing-toggle-button-6',
            isAnnual
              ? 'x-pricing-toggle-button-7'
              : 'x-pricing-toggle-button-5'
          )}
        >
          <span>Annual Plan</span>
          <span className="x-pricing-toggle-span-8">
            SAVE 20%
          </span>
        </button>
      </div>
    </div>
  );
}
