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
                PRICING
              </span>
              <h1 className="x-pricing-page-h1-10">
                Clear pricing for your project
              </h1>
              <p className="x-pricing-page-p-11">
                Pay in stages as the work is done. We agree the scope and price before we start.
              </p>

              {/* Value Highlights */}
              <div className="x-pricing-page-div-12">
                <div className="x-pricing-page-div-13">
                  <ShieldCheck className="x-pricing-page-shield-check-14" />
                  <span className="x-pricing-page-span-15">Pay by milestone</span>
                </div>
                <div className="x-pricing-page-div-13">
                  <Zap className="x-pricing-page-shield-check-14" />
                  <span className="x-pricing-page-span-15">Agreed timeline</span>
                </div>
                <div className="x-pricing-page-div-13">
                  <Award className="x-pricing-page-shield-check-14" />
                  <span className="x-pricing-page-span-15">You own the code</span>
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
            Need something different?
          </h3>
          <p className="x-pricing-page-p-31">
            For CRM and ERP systems, ongoing support, SEO or marketing, we prepare a quote for your needs.
          </p>
          <Button href="/contact" variant="outline" size="md" className="x-pricing-page-button-32">
            <span>Ask for a quote</span>
            <ArrowUpRight className="x-pricing-page-arrow-up-right-33" />
          </Button>
        </div>

        {/* FAQ Section */}
        <div>
          <SectionHeading
            badge="QUESTIONS & ANSWERS"
            title="Frequently Asked Questions"
            subtitle="How payment, timelines and support work."
            align="center"
          />
          <PricingFAQ />
        </div>
      </div>
    </div>
  );
}
