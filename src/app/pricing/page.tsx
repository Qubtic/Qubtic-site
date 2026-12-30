'use client';
import './page.styles.css';

import { useState, useEffect } from 'react';
import { PricingToggle } from '@/components/pricing/PricingToggle';
import { PricingCard } from '@/components/pricing/PricingCard';
import { PricingFAQ } from '@/components/pricing/PricingFAQ';
import InteractiveCostEstimator from '@/components/pricing/InteractiveCostEstimator';
import { PricingAnimation } from '@/components/pricing/PricingAnimation';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowUpRight, Loader2, ShieldCheck, Zap, Award } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PricingData } from '@/lib/store';

type CategoryDisplay = 'Web Development' | 'SaaS Development' | 'Shopify Apps' | 'Framer';

const categoryMap: Record<CategoryDisplay, keyof PricingData> = {
  'Web Development': 'web',
  'SaaS Development': 'saas',
  'Shopify Apps': 'shopify',
  'Framer': 'framer',
};

const categories: CategoryDisplay[] = ['Web Development', 'SaaS Development', 'Shopify Apps', 'Framer'];

export default function PricingPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryDisplay>('Web Development');
  const [isAnnual, setIsAnnual] = useState(false);
  const [pricing, setPricing] = useState<PricingData | null>(null);

  useEffect(() => {
    fetch('/api/admin/pricing')
      .then((res) => res.json())
      .then((data) => setPricing(data))
      .catch((err) => console.error('Failed to load pricing data', err));
  }, []);

  const currentCategoryKey = categoryMap[selectedCategory];
  const activePlans = pricing ? pricing[currentCategoryKey] || [] : [];

  return (
    <div className="x-pricing-page-div-1">
      <div className="x-pricing-page-div-2">
        
        {/* Hero Banner Section with Lottie Animation */}
        <div className="x-pricing-page-div-3">
          {/* Ambient Background Glow */}
          <div className="x-pricing-page-div-4" />
          <div className="x-pricing-page-div-5" />

          <div className="x-pricing-page-div-6">
            {/* Left Header Content */}
            <div className="x-pricing-page-div-7">
              <span className="x-pricing-page-span-8">
                <span className="x-pricing-page-span-9" />
                TRANSPARENT VALUE
              </span>
              <h1 className="x-pricing-page-h1-10">
                Pricing Plans Built for Scale
              </h1>
              <p className="x-pricing-page-p-11">
                Honest, milestone-driven pricing for startups, creators, and scaling enterprises. No surprise fees or hidden lock-ins.
              </p>

              {/* Value Highlights */}
              <div className="x-pricing-page-div-12">
                <div className="x-pricing-page-div-13">
                  <ShieldCheck className="x-pricing-page-shield-check-14" />
                  <span className="x-pricing-page-span-15">Milestone Guarantees</span>
                </div>
                <div className="x-pricing-page-div-13">
                  <Zap className="x-pricing-page-shield-check-14" />
                  <span className="x-pricing-page-span-15">Rapid Delivery</span>
                </div>
                <div className="x-pricing-page-div-13">
                  <Award className="x-pricing-page-shield-check-14" />
                  <span className="x-pricing-page-span-15">Full Source IP</span>
                </div>
              </div>
            </div>

            {/* Right Lottie Animation Graphic */}
            <div className="x-pricing-page-div-16">
              <div className="x-pricing-page-div-17">
                <div className="x-pricing-page-div-18" />
                <PricingAnimation />
              </div>
            </div>
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div className="x-pricing-page-div-19">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`x-pricing-page-button-20 ${
                selectedCategory === cat
                  ? 'x-pricing-page-button-21'
                  : 'x-pricing-page-button-22'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Annual Discount Switch */}
        <div className="x-pricing-page-div-23">
          <PricingToggle isAnnual={isAnnual} onToggle={setIsAnnual} />
        </div>

        {/* Pricing Cards Grid */}
        {!pricing ? (
          <div className="x-pricing-page-div-24">
            <Loader2 className="x-pricing-page-loader2-25" />
          </div>
        ) : (
          <div className="x-pricing-page-div-26">
            {activePlans.map((tier, idx) => {
              const basePrice = isAnnual ? tier.price.annual : tier.price.monthly;
              const original = isAnnual ? tier.price.monthly : undefined;
              return (
                <PricingCard
                  key={idx}
                  name={tier.name}
                  price={basePrice}
                  originalPrice={original}
                  description={tier.description}
                  features={tier.features}
                  isPopular={tier.popular}
                  ctaText={tier.cta || (tier.popular ? 'Get Started' : 'Select Plan')}
                  ctaHref="/contact"
                />
              );
            })}
          </div>
        )}

        {/* Interactive Scope & Cost Estimator */}
        <div className="x-pricing-page-div-27">
          <InteractiveCostEstimator />
        </div>

        {/* Custom Solution Box */}
        <div className="x-pricing-page-div-28">
          <div className="x-pricing-page-div-29" />
          <h3 className="x-pricing-page-h3-30">
            Need a Custom Architecture or Retainer?
          </h3>
          <p className="x-pricing-page-p-31">
            We configure dedicated development squads, long-term SLA retainers, and enterprise system migrations tailored to your exact roadmap.
          </p>
          <Button href="/contact" variant="outline" size="md" className="x-pricing-page-button-32">
            <span>Request Custom Proposal</span>
            <ArrowUpRight className="x-pricing-page-arrow-up-right-33" />
          </Button>
        </div>

        {/* FAQ Section */}
        <div>
          <SectionHeading
            badge="QUESTIONS & ANSWERS"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about our billing, milestone delivery, and warranties."
            align="center"
          />
          <PricingFAQ />
        </div>
      </div>
    </div>
  );
}
