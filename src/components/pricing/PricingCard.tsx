import './PricingCard.styles.css';
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import Link from 'next/link';

interface Feature {
  name: string;
  included: boolean;
}

interface PricingCardProps {
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: Feature[];
  isPopular?: boolean;
  ctaText: string;
  ctaHref: string;
}

export function PricingCard({
  name,
  price,
  originalPrice,
  description,
  features,
  isPopular,
  ctaText,
  ctaHref,
}: PricingCardProps) {
  return (
    <div
      className={cn(
        'x-pricing-card-div-1',
        isPopular
          ? 'x-pricing-card-div-2'
          : 'x-pricing-card-div-3'
      )}
    >
      {isPopular && (
        <div className="x-pricing-card-div-4">
          <span className="x-pricing-card-span-5">
            Most Popular
          </span>
        </div>
      )}

      <div className="x-pricing-card-div-6">
        <h3 className="x-pricing-card-h3-7">{name}</h3>
        <p className="x-pricing-card-p-8">{description}</p>
      </div>

      <div className="x-pricing-card-div-9">
        <div className="x-pricing-card-div-10">
          <span className="x-pricing-card-span-11">
            ${price.toLocaleString()}
          </span>
          <span className="x-pricing-card-span-12">/project</span>
        </div>
        {originalPrice && (
          <div className="x-pricing-card-div-13">
            Regular ${originalPrice.toLocaleString()}
          </div>
        )}
      </div>

      <ul className="x-pricing-card-ul-14">
        {features.map((feature, idx) => (
          <li key={idx} className="x-pricing-card-li-15">
            <span className="x-pricing-card-span-16">
              {feature.included ? (
                <Check className="x-pricing-card-check-17" />
              ) : (
                <X className="x-pricing-card-x-18" />
              )}
            </span>
            <span
              className={cn(
                'x-pricing-card-span-19',
                feature.included ? 'x-pricing-card-span-20' : 'x-pricing-card-span-21'
              )}
            >
              {feature.name}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href={ctaHref}
        className={cn(
          'x-pricing-card-link-22',
          isPopular
            ? 'x-pricing-card-link-23'
            : 'x-pricing-card-link-24'
        )}
      >
        {ctaText}
      </Link>
    </div>
  );
}
