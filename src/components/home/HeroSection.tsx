'use client';
import './HeroSection.styles.css';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroBackdrop } from '@/components/experience/HeroBackdrop';

interface HeroSectionProps {
  settings?: {
    heroBadge?: string;
    heroTitle?: string;
    heroSubtitle?: string;
    primaryCtaText?: string;
  };
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const title = 'Websites, apps and software that help your business grow';
  const subtitle = 'Qubtic builds websites, web and mobile apps, CRM and ERP systems, AI tools and automations. We also help people find you through SEO and marketing.';
  const ctaText = 'See our work';

  return (
    <section className="x-hero-section-section-1">
      <div className="x-hero-section-div-2" />
      <div className="x-hero-section-div-3" />
      <div className="x-hero-section-div-4" />

      <HeroBackdrop />

      <div className="x-hero-section-div-5">
        <div className="x-hero-section-div-6">
          {/* Left Column: Text & CTAs */}
          <div className="x-hero-section-div-7">
            {/* Top Watermark Accent: - QUBTIC - */}
            <div className="x-hero-section-div-8">
              <span className="x-hero-section-span-9" />
              <span className="x-hero-section-span-10">
                QUBTIC
              </span>
              <span className="x-hero-section-span-9" />
            </div>

            {/* Badge Pill */}
            {/* <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#164E33]/15 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#164E33] shadow-xs backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#CCFF00] shadow-[0_0_0_4px_rgba(204,255,0,0.2)]" />
              {badge}
            </div> */}

            <h1 className="x-hero-section-h1-11">
              {title}
            </h1>
            <p className="x-hero-section-p-12">
              {subtitle}
            </p>

            <div className="x-hero-section-div-13">
              <Link href="/portfolio" className="group x-hero-section-link-14">
                {ctaText}
                <ArrowUpRight className="x-hero-section-arrow-up-right-15" />
              </Link>
              <Link href="/contact" className="group x-hero-section-link-16">
                Start a project
                <ArrowUpRight className="x-hero-section-arrow-up-right-15" />
              </Link>
            </div>

            <ul className="hero-offer">
              <li><Link href="#what-we-build">Websites</Link></li>
              <li><Link href="#what-we-build">SaaS products</Link></li>
              <li><Link href="#what-we-build">AI solutions</Link></li>
            </ul>

            <div className="x-hero-section-div-17">
              <span>Scroll to explore</span>
              <motion.span animate={reduceMotion ? undefined : { y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
                <ArrowDown className="x-hero-section-arrow-down-18" />
              </motion.span>
            </div>
          </div>

          {/* Right Column: 3D Animation Graphic */}
          <div className="x-hero-section-div-19">
            <div className="x-hero-section-div-20">
              {/* Soft Ambient Radial Glow Behind the Cube */}
              <div className="x-hero-section-div-21" />
              <div className="x-hero-section-div-22" />

              <div className="x-hero-section-div-23">
                <Image
                  src="/3d-casual-life-blockchain-technologies.gif"
                  alt="3D Qubtic Animated Cube"
                  width={420}
                  height={420}
                  unoptimized
                  priority
                  className="x-hero-section-image-24"
                />
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 50, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="x-hero-section-div-25"
        >
          <div className="x-hero-section-div-26">
            <Image src="/images/hero-banner.jpg" alt="A team working together on a project" fill priority className="x-hero-section-image-27" sizes="100vw" />
            <div className="x-hero-section-div-28" />
          </div>

          <div className="x-hero-section-div-29">
            <span className="x-hero-section-span-30" />
            Websites · Software · Growth
          </div>

          <div className="x-hero-section-div-31">
            <ArrowUpRight className="x-hero-section-arrow-up-right-32" />
          </div>

          <div className="x-hero-section-div-33">
            <div><p className="x-hero-section-p-34">Framer & Wix</p><p className="x-hero-section-p-35">Published plugins and apps</p></div>
            <div><p className="x-hero-section-p-34">Qubtic Estate</p><p className="x-hero-section-p-35">Our own real estate CRM</p></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
