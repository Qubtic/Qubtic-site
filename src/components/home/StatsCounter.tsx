'use client';
import './StatsCounter.styles.css';

import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function StatsCounter() {
  const metrics = [
    { value: '99%', label: 'Client Satisfaction', growth: '+12% YoY' },
    { value: '150%', label: 'Avg Conversion Boost', growth: 'Proven ROI' },
    { value: '50+', label: 'Digital Products Shipped', growth: 'Global Reach' },
    { value: '4+', label: 'Years Experience', growth: 'Enterprise Ready' },
    { value: '99.9%', label: 'Cloud Infrastructure Uptime', growth: 'SLA Guaranteed' },
  ];

  return (
    <section className="x-stats-counter-section-1">
      <div className="x-stats-counter-div-2">
        {/* Top Split About Header */}
        <div className="x-stats-counter-div-3">
          <div className="x-stats-counter-div-4">
            <span className="x-stats-counter-span-5">
              WHO WE ARE
            </span>
            <h2 className="x-stats-counter-h2-6">
              About qubtic
            </h2>
          </div>
          <div className="x-stats-counter-div-7">
            <p className="x-stats-counter-p-8">
              At qubtic, we build websites, develop software, and craft scalable apps that help businesses dominate their category. We combine engineering excellence with thoughtful UI/UX to deliver digital experiences that work better, load faster, and convert higher.
            </p>
            <div>
              <Link
                href="/about"
                className="group x-stats-counter-link-9"
              >
                <span>Read our full story</span>
                <ArrowUpRight className="x-stats-counter-arrow-up-right-10" />
              </Link>
            </div>
          </div>
        </div>

        {/* 5-Column Metrics Bar Chart Layout - Matches Image 2 */}
        <div className="x-stats-counter-div-11">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="group x-stats-counter-div-12"
            >
              <div className="x-stats-counter-div-13">
                <span className="x-stats-counter-span-14">
                  {metric.growth}
                </span>
                <span className="x-stats-counter-span-15" />
              </div>
              <div>
                <span className="x-stats-counter-span-16">
                  {metric.value}
                </span>
                <span className="x-stats-counter-span-17">
                  {metric.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
