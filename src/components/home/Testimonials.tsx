'use client';
import './Testimonials.styles.css';

import * as React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        'qubtic transformed our e-commerce platform into a high-performance machine. Our checkout conversion rate jumped by 150% within 60 days of launch.',
      author: 'Sarah Mitchell',
      role: 'CEO & Founder',
      company: 'TechVentures Retail',
      rating: 5,
    },
    {
      quote:
        'Building our enterprise SaaS platform with qubtic was seamless. Their engineering standards, security focus, and UI precision exceeded all benchmarks.',
      author: 'David Park',
      role: 'Head of Product',
      company: 'DataFlow Systems',
      rating: 5,
    },
    {
      quote:
        'The custom Shopify app qubtic built automated 20+ hours of inventory management per week. Truly a world-class IT solutions studio.',
      author: 'Maria Garcia',
      role: 'VP of E-Commerce',
      company: 'StyleHub Global',
      rating: 5,
    },
  ];

  return (
    <section className="x-testimonials-section-1">
      <div className="x-testimonials-div-2">
        {/* Header */}
        <div className="x-testimonials-div-3">
          <div className="x-testimonials-div-4">
            <span className="x-testimonials-span-5" />
            <span className="x-testimonials-span-6">Client Feedback</span>
          </div>
          <h2 className="x-testimonials-h2-7">
            What Clients Say
          </h2>
          <p className="x-testimonials-p-8">
            Real feedback from founders and engineering leaders we partner with.
          </p>
        </div>

        {/* Testimonials 2-Column Grid - Expansive Full Width */}
        <div className="x-testimonials-div-9">
          {testimonials.slice(0, 2).map((item, idx) => (
            <div
              key={idx}
              className="x-testimonials-div-10"
            >
              <Quote className="x-testimonials-quote-11" />

              <p className="x-testimonials-p-12">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="x-testimonials-div-13">
                <div className="x-testimonials-div-14">
                  <div className="x-testimonials-div-15">
                    {item.author.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="x-testimonials-h4-16">
                      {item.author}
                    </h4>
                    <p className="x-testimonials-p-17">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="x-testimonials-div-18">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="x-testimonials-star-19" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
