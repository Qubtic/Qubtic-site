'use client';
import './FrameDropPageContent.styles.css';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles, Mail, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FrameDropHero } from '@/components/framer/FrameDropHero';
import { FrameDropSubnav } from '@/components/framer/FrameDropSubnav';
import { FrameDropBentoGrid } from '@/components/framer/FrameDropBentoGrid';
import { FrameDropHowItWorks } from '@/components/framer/FrameDropHowItWorks';
import { FrameDropCatalogExplorer } from '@/components/framer/FrameDropCatalogExplorer';
import { FrameDropDesignSystem } from '@/components/framer/FrameDropDesignSystem';
import { FrameDropPreflightEngine } from '@/components/framer/FrameDropPreflightEngine';
import { FrameDropChangelog } from '@/components/framer/FrameDropChangelog';
import { FrameDropBlogArticle } from '@/components/framer/FrameDropBlogArticle';
import { FrameDropMarketingToolbox } from '@/components/framer/FrameDropMarketingToolbox';
import { FrameDropInstallModal } from '@/components/framer/FrameDropInstallModal';

export function FrameDropPageContent() {
  const [isInstallModalOpen, setIsInstallModalOpen] = React.useState(false);

  const openInstall = () => setIsInstallModalOpen(true);
  const closeInstall = () => setIsInstallModalOpen(false);

  return (
    <div className="x-frame-drop-page-content-div-1">
      {/* Hero Section */}
      <div id="overview">
        <FrameDropHero onInstallClick={openInstall} />
      </div>

      {/* Floating Sticky Sub-Nav */}
      <FrameDropSubnav />

      {/* Value Pillars (Bento Grid) */}
      <FrameDropBentoGrid />

      {/* 3-Step Workflow ("How It Works") */}
      <FrameDropHowItWorks />

      {/* 34+ Production Section Catalog Explorer */}
      <FrameDropCatalogExplorer />

      {/* Design System & Liquid Glassmorphism */}
      <FrameDropDesignSystem />

      {/* WCAG AA & Contrast Preflight Engine */}
      <FrameDropPreflightEngine />

      {/* Release Notes / Changelog v0.2.1 */}
      <FrameDropChangelog />

      {/* Official Launch Article / Blog Post */}
      <FrameDropBlogArticle onInstallClick={openInstall} />

      {/* Social & Launch Snippets (Press Kit) */}
      <FrameDropMarketingToolbox />

      {/* Bottom Conversion CTA Section */}
      <section className="x-frame-drop-page-content-section-2">
        <div className="x-frame-drop-page-content-div-3" />
        <div className="x-frame-drop-page-content-div-4" />

        <div className="x-frame-drop-page-content-div-5">
          <div className="x-frame-drop-page-content-div-6">
            <span className="x-frame-drop-page-content-span-7">
              <span className="x-frame-drop-page-content-span-8" />
              START BUILDING TODAY
            </span>

            <h2 className="x-frame-drop-page-content-h2-9">
              Ready to Accelerate Your <br className="x-frame-drop-page-content-br-10" />
              Framer Workflow?
            </h2>

            <p className="x-frame-drop-page-content-p-11">
              Join forward-thinking founders, design agencies, and creators building pixel-perfect, WCAG-audited landing pages with Frame Drop by Qubtic.
            </p>

            <div className="x-frame-drop-page-content-div-12">
              <button
                type="button"
                onClick={openInstall}
                className="x-frame-drop-page-content-button-13"
              >
                <span>Open on Framer Free</span>
                <ArrowUpRight className="x-frame-drop-page-content-arrow-up-right-14" />
              </button>

              <Link
                href="/contact"
                className="x-frame-drop-page-content-link-15"
              >
                <Mail className="x-frame-drop-page-content-mail-16" />
                <span>Talk with Qubtic Engineers</span>
              </Link>
            </div>

            <div className="x-frame-drop-page-content-div-17">
              <span className="x-frame-drop-page-content-span-18">
                <CheckCircle2 className="x-frame-drop-page-content-check-circle2-19" />
                No Credit Card Required
              </span>
              <span className="x-frame-drop-page-content-span-18">
                <ShieldCheck className="x-frame-drop-page-content-check-circle2-19" />
                Atomic Canvas Safety
              </span>
              <span className="x-frame-drop-page-content-span-18">
                <Sparkles className="x-frame-drop-page-content-mail-16" />
                34+ Curated Sections
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Install Modal */}
      <FrameDropInstallModal
        isOpen={isInstallModalOpen}
        onClose={closeInstall}
      />
    </div>
  );
}
