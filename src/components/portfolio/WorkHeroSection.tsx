'use client';
import './WorkHeroSection.styles.css';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Users, CheckCircle2, Award } from 'lucide-react';

export default function WorkHeroSection() {
  return (
    <section className="x-work-hero-section-section-1">
      {/* Background Glows */}
      <div className="x-work-hero-section-div-2" />
      <div className="x-work-hero-section-div-3" />
      
      <div className="x-work-hero-section-div-4">
        <div className="x-work-hero-section-div-5">
          {/* Left Column: Text & CTAs */}
          <div className="x-work-hero-section-div-6">
            {/* Watermark Tag */}
            <div className="x-work-hero-section-div-7">
              <span className="x-work-hero-section-span-8" />
              <span className="x-work-hero-section-span-9">
                PROVEN TRACK RECORD
              </span>
            </div>

            <h1 className="x-work-hero-section-h1-10">
              Engineering Digital Products That <span className="x-work-hero-section-span-11">Scale Growth</span>
            </h1>

            <p className="x-work-hero-section-p-12">
              A curated selection of scalable software platforms, custom web applications, Shopify apps, and design systems engineered by Qubtic in direct collaboration with our partners.
            </p>

            <div className="x-work-hero-section-div-13">
              <Link
                href="#case-studies"
                className="group x-work-hero-section-link-14"
              >
                <span>Explore Case Studies</span>
                <ArrowDown className="x-work-hero-section-arrow-down-15" />
              </Link>
              <Link
                href="/contact"
                className="group x-work-hero-section-link-16"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="x-work-hero-section-arrow-up-right-17" />
              </Link>
            </div>

            {/* Quick Metrics Pills */}
            <div className="x-work-hero-section-div-18">
              <div className="x-work-hero-section-div-19">
                <div className="x-work-hero-section-div-20">
                  <CheckCircle2 className="x-work-hero-section-check-circle2-21" />
                </div>
                <div>
                  <p className="x-work-hero-section-p-22">50+</p>
                  <p className="x-work-hero-section-p-23">Projects Delivered</p>
                </div>
              </div>
              <div className="x-work-hero-section-div-19">
                <div className="x-work-hero-section-div-20">
                  <Users className="x-work-hero-section-check-circle2-21" />
                </div>
                <div>
                  <p className="x-work-hero-section-p-22">100%</p>
                  <p className="x-work-hero-section-p-23">In-House Team</p>
                </div>
              </div>
              <div className="x-work-hero-section-div-24">
                <div className="x-work-hero-section-div-20">
                  <Award className="x-work-hero-section-check-circle2-21" />
                </div>
                <div>
                  <p className="x-work-hero-section-p-22">4.9/5</p>
                  <p className="x-work-hero-section-p-23">Client Rating</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Team Illustration */}
          <div className="x-work-hero-section-div-25">
            <div className="x-work-hero-section-div-26">
              {/* Background radial glows */}
              <div className="x-work-hero-section-div-27" />
              <div className="x-work-hero-section-div-28" />

              {/* 3D Image */}
              <div className="x-work-hero-section-div-29">
                <Image
                  src="/images/work-team.png"
                  alt="Qubtic Team Collaboration"
                  fill
                  priority
                  className="x-work-hero-section-image-30"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Glassmorphism Badge 1 - Top Right */}
              <div className="x-work-hero-section-div-31">
                <span className="x-work-hero-section-span-32" />
                Collaborative Team Sprints
              </div>

              {/* Glassmorphism Badge 2 - Bottom Left */}
              <div className="x-work-hero-section-div-33">
                <div className="x-work-hero-section-div-34">
                  <Users className="x-work-hero-section-users-35" />
                </div>
                <div>
                  <p className="x-work-hero-section-p-36">Cross-Functional Experts</p>
                  <p className="x-work-hero-section-p-37">Design, Product &amp; Tech</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
