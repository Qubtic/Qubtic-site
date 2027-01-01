'use client';
import './WorkHeroSection.styles.css';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Users } from 'lucide-react';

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
                OUR WORK
              </span>
            </div>

            <h1 className="x-work-hero-section-h1-10">
              Real products we <span className="x-work-hero-section-span-11">have built</span>
            </h1>

            <p className="x-work-hero-section-p-12">
              Business software, web apps, Framer plugins and a Wix app, all built by Qubtic.
            </p>

            <div className="x-work-hero-section-div-13">
              <Link
                href="#case-studies"
                className="group x-work-hero-section-link-14"
              >
                <span>See the projects</span>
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
                  alt="A team working together on a project"
                  fill
                  priority
                  className="x-work-hero-section-image-30"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Glassmorphism Badge 1 - Top Right */}
              <div className="x-work-hero-section-div-31">
                <span className="x-work-hero-section-span-32" />
                We work with you
              </div>

              {/* Glassmorphism Badge 2 - Bottom Left */}
              <div className="x-work-hero-section-div-33">
                <div className="x-work-hero-section-div-34">
                  <Users className="x-work-hero-section-users-35" />
                </div>
                <div>
                  <p className="x-work-hero-section-p-36">From idea to launch</p>
                  <p className="x-work-hero-section-p-37">Plan, build and support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
