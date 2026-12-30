'use client';
import './FeaturedProjects.styles.css';

import * as React from 'react';
import { ArrowUpRight, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CloudImage } from '@/components/ui/CloudImage';

export default function FeaturedProjects() {
  const projects = [
    {
      title: 'NextHub E-Commerce Infrastructure',
      category: 'Web App & Headless Commerce',
      tag: 'WEB DEVELOPMENT',
      metric: '+150% Conversion Increase',
      description:
        'Engineered a headless multi-region e-commerce platform using Next.js 16, resulting in sub-second load times and a dramatic boost in checkout conversion rate.',
      image: '/images/work-1.jpg',
      slug: 'nexthub',
      highlights: ['Sub-second LCP score', 'Stripe & Shopify GraphQL', 'Automated inventory sync'],
    },
    {
      title: 'Analytix Pro Real-Time SaaS Dashboard',
      category: 'SaaS Platform & Data Engine',
      tag: 'SAAS PRODUCT',
      metric: '40K+ Daily Active Users',
      description:
        'Architected an end-to-end B2B analytics platform with real-time websocket data pipelines, role-based access control, and intuitive data visualization widgets.',
      image: '/images/work-2.jpg',
      slug: 'analytix-pro',
      highlights: ['Sub-50ms query response', 'Multi-tenant architecture', 'Automated PDF reporting'],
    },
    {
      title: 'StockSync Shopify Inventory App',
      category: 'Shopify Public App',
      tag: 'SHOPIFY ECOSYSTEM',
      metric: '1,200+ Active Stores',
      description:
        'Created a high-volume inventory sync and order management Shopify app featuring webhook automation and custom merchant dashboard controls.',
      image: '/images/hero-banner.jpg',
      slug: 'stocksync',
      highlights: ['Shopify App Store featured', '99.99% webhook uptime', '20+ hours saved/store/week'],
    },
  ];

  return (
    <section className="x-featured-projects-section-1">
      <div className="x-featured-projects-div-2">
        {/* Section Header */}
        <div className="x-featured-projects-div-3">
          <div className="x-featured-projects-div-4">
            <div className="x-featured-projects-div-5">
              <span className="x-featured-projects-span-6" />
              <span className="x-featured-projects-span-7">Featured Case Studies</span>
            </div>
            <h2 className="x-featured-projects-h2-8">
              Our Work
            </h2>
          </div>
          <div>
            <Button href="/portfolio" variant="outline" size="md" className="group x-featured-projects-button-9">
              <span>View All Projects</span>
              <ArrowUpRight className="x-featured-projects-arrow-up-right-10" />
            </Button>
          </div>
        </div>

        {/* Alternating Project Rows - Matches Editorial Layout */}
        <div className="x-featured-projects-div-11">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={project.slug}
                className="x-featured-projects-div-12"
              >
                {/* Content Column */}
                <div
                  className={`x-featured-projects-div-13 ${isEven ? 'x-featured-projects-div-14' : 'x-featured-projects-div-15'
                    }`}
                >
                  <div className="x-featured-projects-div-16">
                    <span className="x-featured-projects-span-17">
                      {project.tag}
                    </span>
                    <div className="x-featured-projects-div-18">
                      <TrendingUp className="x-featured-projects-trending-up-19" />
                      <span>{project.metric}</span>
                    </div>
                  </div>

                  <h3 className="x-featured-projects-h3-20">
                    {project.title}
                  </h3>

                  <p className="x-featured-projects-p-21">
                    {project.description}
                  </p>

                  {/* Highlights list */}
                  <ul className="x-featured-projects-ul-22">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="x-featured-projects-li-23">
                        <CheckCircle2 className="x-featured-projects-check-circle2-24" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <Button href={`/portfolio/${project.slug}`} variant="dark" size="md" className="group">
                      <span>View Case Study</span>
                      <ArrowUpRight className="x-featured-projects-arrow-up-right-10" />
                    </Button>
                  </div>
                </div>

                {/* Visual Image Column */}
                <div
                  className={`x-featured-projects-div-25 ${isEven ? 'x-featured-projects-div-15' : 'x-featured-projects-div-14'
                    }`}
                >
                  <CloudImage
                    src={project.image}
                    alt={project.title}
                    fill
                    className="x-featured-projects-cloud-image-26"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    crop={{ type: 'auto', source: true }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
