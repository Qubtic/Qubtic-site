'use client';
import './FrameDropChangelog.styles.css';

import * as React from 'react';
import {
  Sparkles,
  Tag,
  Calendar,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sliders,
  KeyRound,
  Cpu
} from 'lucide-react';

export function FrameDropChangelog() {
  const changelogItems = [
    {
      title: 'Expanded Section Catalog',
      badge: '34+ Sections',
      description:
        '34 curated sections across Heroes, Floating Navbars, Bento Grids, Features & Process, Services, Social Proof & Stats, Portfolio, Pricing, and FAQs.',
      icon: Layers,
    },
    {
      title: 'Liquid Glassmorphism Design System',
      badge: 'Obsidian & Crystal',
      description:
        'Obsidian Dark (#0A0D0C) and Crystal Light palettes with calibrated elevation, translucent glass borders, and backdrop filters.',
      icon: Sliders,
    },
    {
      title: 'Page Studio Composer',
      badge: 'Studio Mode',
      description:
        'Reorder and preview multi-slot sections with live copy editing before canvas generation.',
      icon: Sparkles,
    },
    {
      title: 'Preflight Quality Engine',
      badge: 'WCAG AA Verified',
      description:
        'Built-in automated checks for WCAG AA contrast, mobile overflow heuristics, and heading hierarchy.',
      icon: ShieldCheck,
    },
    {
      title: 'RFC 8628 Browser Pairing',
      badge: 'Zero-PII Auth',
      description:
        'Secure external browser pairing on Qubtic with zero passwords or personal data transmitted from Framer.',
      icon: KeyRound,
    },
    {
      title: 'Non-Destructive Canvas Architecture',
      badge: 'Atomic Safety',
      description:
        'Smart component file collision detection, preventing any accidental overwrite of your existing Framer code.',
      icon: Cpu,
    },
  ];

  return (
    <section id="changelog" className="x-frame-drop-changelog-section-1">
      <div className="x-frame-drop-changelog-div-2">

        {/* Release Tag Ribbon */}
        <div className="x-frame-drop-changelog-div-3">
          <div className="x-frame-drop-changelog-div-4">
            <div className="x-frame-drop-changelog-div-5">
              <span className="x-frame-drop-changelog-span-6">
                <Tag className="x-frame-drop-changelog-tag-7" />
                Release v0.2.1
              </span>
              <span className="x-frame-drop-changelog-span-8">
                <Calendar className="x-frame-drop-changelog-calendar-9" />
                October 2026
              </span>
              <span className="x-frame-drop-changelog-span-10">
                Product Launch &amp; Updates
              </span>
            </div>

            <span className="x-frame-drop-changelog-span-11">
              BUILD #2026.10-STABLE
            </span>
          </div>

          {/* Heading & Quote Callout */}
          <div className="x-frame-drop-changelog-div-12">
            <h2 className="x-frame-drop-changelog-h2-13">
              What&apos;s New: Introducing Frame Drop for Framer by Qubtic
            </h2>

            <blockquote className="x-frame-drop-changelog-blockquote-14">
              &ldquo;We&apos;re excited to unveil Frame Drop-a native Framer plugin built by the Qubtic Technologies engineering and design teams to accelerate how modern websites are built.&rdquo;
            </blockquote>
          </div>

          {/* What's Included Grid */}
          <div>
            <h3 className="x-frame-drop-changelog-h3-15">
              What&apos;s Included in this Release:
            </h3>

            <div className="x-frame-drop-changelog-div-16">
              {changelogItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="x-frame-drop-changelog-div-17"
                  >
                    <div>
                      <div className="x-frame-drop-changelog-div-18">
                        <div className="x-frame-drop-changelog-div-19">
                          <Icon className="x-frame-drop-changelog-icon-20" />
                        </div>
                        <span className="x-frame-drop-changelog-span-21">
                          {item.badge}
                        </span>
                      </div>

                      <h4 className="x-frame-drop-changelog-h4-22">
                        {item.title}
                      </h4>
                      <p className="x-frame-drop-changelog-p-23">
                        {item.description}
                      </p>
                    </div>

                    <div className="x-frame-drop-changelog-div-24">
                      <CheckCircle2 className="x-frame-drop-changelog-check-circle2-25" />
                      <span>Production Ready</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
