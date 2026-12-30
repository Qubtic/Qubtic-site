'use client';
import './InteractiveCostEstimator.styles.css';

import * as React from 'react';
import { useState } from 'react';
import { ArrowUpRight, Calculator, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type ProjectType = 'web' | 'saas' | 'shopify' | 'framer';

interface FeatureOption {
  id: string;
  label: string;
  price: number;
}

const basePrices: Record<ProjectType, { label: string; base: number; weeks: string }> = {
  web: { label: 'Custom Web Application', base: 2999, weeks: '3-4 Weeks' },
  saas: { label: 'Full-Stack SaaS Platform', base: 6999, weeks: '6-8 Weeks' },
  shopify: { label: 'Shopify App & Automation', base: 3499, weeks: '4-5 Weeks' },
  framer: { label: 'Interactive Framer Website', base: 1499, weeks: '2-3 Weeks' },
};

const featureList: FeatureOption[] = [
  { id: 'design-system', label: 'Bespoke Figma UI/UX Design System', price: 1200 },
  { id: 'billing', label: 'Stripe Billing & Subscription Engine', price: 1500 },
  { id: 'database', label: 'Multi-Tenant Database & Migrations', price: 1800 },
  { id: 'ai-api', label: 'AI Assistant / Custom API Integrations', price: 2000 },
  { id: 'seo-audit', label: 'Advanced SEO & Schema JSON-LD Setup', price: 800 },
  { id: 'sla-support', label: '60-Day Dedicated SLA Support & Warranty', price: 1000 },
];

export default function InteractiveCostEstimator() {
  const [projectType, setProjectType] = useState<ProjectType>('web');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['design-system', 'seo-audit']);
  const [isRush, setIsRush] = useState<boolean>(false);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const featureTotal = selectedFeatures.reduce((acc, featId) => {
    const feat = featureList.find((f) => f.id === featId);
    return acc + (feat ? feat.price : 0);
  }, 0);

  const subtotal = basePrices[projectType].base + featureTotal;
  const finalTotal = isRush ? Math.round(subtotal * 1.25) : subtotal;
  const lowEstimate = Math.round(finalTotal * 0.9);
  const highEstimate = Math.round(finalTotal * 1.15);

  return (
    <div className="x-interactive-cost-estimator-div-1">
      <div className="x-interactive-cost-estimator-div-2">
        <div>
          <div className="x-interactive-cost-estimator-div-3">
            <Calculator className="x-interactive-cost-estimator-calculator-4" />
            <span>INSTANT PROJECT SCOPING</span>
          </div>
          <h2 className="x-interactive-cost-estimator-h2-5">
            Interactive Cost Estimator
          </h2>
        </div>
        <p className="x-interactive-cost-estimator-p-6">
          Select your requirements below to calculate a transparent ballpark estimate and scope breakdown.
        </p>
      </div>

      <div className="x-interactive-cost-estimator-div-7">
        {/* Left Controls */}
        <div className="x-interactive-cost-estimator-div-8">
          {/* Step 1: Project Type */}
          <div>
            <label className="x-interactive-cost-estimator-label-9">
              1. Select Project Type
            </label>
            <div className="x-interactive-cost-estimator-div-10">
              {(Object.keys(basePrices) as ProjectType[]).map((key) => {
                const isSelected = projectType === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setProjectType(key)}
                    className={`x-interactive-cost-estimator-button-11 ${
                      isSelected
                        ? 'x-interactive-cost-estimator-button-12'
                        : 'x-interactive-cost-estimator-button-13'
                    }`}
                  >
                    <span className="x-interactive-cost-estimator-span-14">
                      {basePrices[key].label}
                    </span>
                    <span className="x-interactive-cost-estimator-span-15">
                      From ${basePrices[key].base.toLocaleString()} · {basePrices[key].weeks}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Add-On Capabilities */}
          <div>
            <label className="x-interactive-cost-estimator-label-9">
              2. Add Desired Features &amp; Modules
            </label>
            <div className="x-interactive-cost-estimator-div-10">
              {featureList.map((feat) => {
                const isChecked = selectedFeatures.includes(feat.id);
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => toggleFeature(feat.id)}
                    className={`x-interactive-cost-estimator-button-16 ${
                      isChecked
                        ? 'x-interactive-cost-estimator-button-17'
                        : 'x-interactive-cost-estimator-button-18'
                    }`}
                  >
                    <div className="x-interactive-cost-estimator-div-19">
                      <div
                        className={`x-interactive-cost-estimator-div-20 ${
                          isChecked
                            ? 'x-interactive-cost-estimator-div-21'
                            : 'x-interactive-cost-estimator-div-22'
                        }`}
                      >
                        {isChecked && <Check className="x-interactive-cost-estimator-check-23" />}
                      </div>
                      <span className="x-interactive-cost-estimator-span-24">
                        {feat.label}
                      </span>
                    </div>
                    <span
                      className={`x-interactive-cost-estimator-span-25 ${
                        isChecked ? 'x-interactive-cost-estimator-span-26' : 'x-interactive-cost-estimator-span-27'
                      }`}
                    >
                      +${feat.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Delivery Velocity */}
          <div>
            <label className="x-interactive-cost-estimator-label-9">
              3. Delivery Velocity
            </label>
            <div className="x-interactive-cost-estimator-div-10">
              <button
                type="button"
                onClick={() => setIsRush(false)}
                className={`x-interactive-cost-estimator-button-28 ${
                  !isRush
                    ? 'x-interactive-cost-estimator-button-29'
                    : 'x-interactive-cost-estimator-button-30'
                }`}
              >
                <span className="x-interactive-cost-estimator-span-31">
                  Standard Velocity
                </span>
                <span className="x-interactive-cost-estimator-span-32">
                  Thorough sprint cycles ({basePrices[projectType].weeks})
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsRush(true)}
                className={`x-interactive-cost-estimator-button-28 ${
                  isRush
                    ? 'x-interactive-cost-estimator-button-29'
                    : 'x-interactive-cost-estimator-button-30'
                }`}
              >
                <div className="x-interactive-cost-estimator-div-33">
                  <span className="x-interactive-cost-estimator-span-34">
                    Fast-Track Sprint
                  </span>
                  <span className="x-interactive-cost-estimator-span-35">
                    PRIORITY
                  </span>
                </div>
                <span className="x-interactive-cost-estimator-span-32">
                  Dedicated double-velocity sprint squads
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Summary Card */}
        <div className="x-interactive-cost-estimator-div-36">
          <div>
            <span className="x-interactive-cost-estimator-span-37">
              ESTIMATED PROJECT INVESTMENT
            </span>
            <div className="x-interactive-cost-estimator-div-38">
              <span className="x-interactive-cost-estimator-span-39">
                ${lowEstimate.toLocaleString()} – ${highEstimate.toLocaleString()}
              </span>
              <span className="x-interactive-cost-estimator-span-40">
                Estimated milestone delivery: {isRush ? 'Accelerated Sprint' : basePrices[projectType].weeks}
              </span>
            </div>

            {/* Inclusions summary */}
            <div className="x-interactive-cost-estimator-div-41">
              <span className="x-interactive-cost-estimator-span-42">
                Included in This Estimate:
              </span>
              <ul className="x-interactive-cost-estimator-ul-43">
                <li className="x-interactive-cost-estimator-li-44">
                  <Check className="x-interactive-cost-estimator-check-45" />
                  <span>{basePrices[projectType].label} Core Architecture</span>
                </li>
                {selectedFeatures.map((featId) => {
                  const feat = featureList.find((f) => f.id === featId);
                  if (!feat) return null;
                  return (
                    <li key={featId} className="x-interactive-cost-estimator-li-44">
                      <Check className="x-interactive-cost-estimator-check-45" />
                      <span>{feat.label}</span>
                    </li>
                  );
                })}
                <li className="x-interactive-cost-estimator-li-44">
                  <Check className="x-interactive-cost-estimator-check-45" />
                  <span>100% Code Ownership &amp; IP Transfer Upon Final Payment</span>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <Button
              href={`/contact?service=${encodeURIComponent(basePrices[projectType].label)}`}
              variant="lime"
              size="lg"
              className="group x-interactive-cost-estimator-button-46"
            >
              <span>Book Discovery Call With This Scope</span>
              <ArrowUpRight className="x-interactive-cost-estimator-arrow-up-right-47" />
            </Button>
            <p className="x-interactive-cost-estimator-p-48">
              No obligation · Full proposal &amp; timeline returned in 24h
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
