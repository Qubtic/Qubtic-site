'use client';
import './FrameDropRoadmap.styles.css';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Layers, 
  ShieldCheck, 
  Palette, 
  Database, 
  Cpu, 
  ArrowUpRight, 
  Lightbulb, 
  ExternalLink,
  ChevronRight,
  GitBranch,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { FrameDropInstallModal } from '@/components/framer/FrameDropInstallModal';

export type RoadmapStatus = 'shipped' | 'in-progress' | 'planned' | 'under-review';

export interface RoadmapItem {
  id: string;
  title: string;
  category: 'Canvas Engine' | 'Component Presets' | 'Design Tokens' | 'CMS & Blueprints' | 'Accessibility';
  status: RoadmapStatus;
  milestone: string;
  description: string;
  highlights: string[];
  votes: number;
}

const roadmapData: RoadmapItem[] = [
  // Shipped (v0.2.1)
  {
    id: 'feat-external-web-pairing',
    title: 'Browser Pairing Authentication on Qubtic',
    category: 'Canvas Engine',
    status: 'shipped',
    milestone: 'v0.2.1 (Stable)',
    description: 'RFC 8628 pairing flow handing off authentication securely to qubtic.tech without collecting passwords, emails, or PII inside the plugin.',
    highlights: ['1-Click browser handoff', 'Auto-sync pairing code', 'Early Bird Pro entitlement'],
    votes: 362,
  },
  {
    id: 'feat-marketplace-security',
    title: 'Marketplace Security & Strict DOM Sanitization',
    category: 'Canvas Engine',
    status: 'shipped',
    milestone: 'v0.2.1 (Stable)',
    description: 'Immutable API endpoint lockdown to qubtic.tech, complete removal of health check polling, and zero raw innerHTML or dangerouslySetInnerHTML sinks.',
    highlights: ['API endpoint locked', '0 innerHTML sinks', 'Zero health check pings'],
    votes: 310,
  },

  // Shipped (v0.2.0)
  {
    id: 'feat-catalog-34',
    title: '34+ Production Section Presets',
    category: 'Component Presets',
    status: 'shipped',
    milestone: 'v0.2.0 (Stable)',
    description: 'Curated library of 34 production-ready Framer sections across 10 categories: Heroes, Navigation, Bento Grids, Features, Services, Stats, Portfolio, Pricing, FAQs, and CTAs.',
    highlights: ['100% Native React code', 'Early Bird Pro tier support', '1-Click canvas drop'],
    votes: 342,
  },
  {
    id: 'feat-liquid-glass',
    title: 'Liquid Glassmorphism Design System',
    category: 'Design Tokens',
    status: 'shipped',
    milestone: 'v0.2.0 (Stable)',
    description: 'Calibrated token harmony featuring Obsidian Dark (#0A0D0C) and Crystal Light (#F4EFE6) palettes with optical refraction and translucent borders.',
    highlights: ['Theme duality switcher', 'Sub-pixel glass borders', 'Optical blur presets'],
    votes: 288,
  },
  {
    id: 'feat-preflight-engine',
    title: 'Automated WCAG AA Preflight Engine',
    category: 'Accessibility',
    status: 'shipped',
    milestone: 'v0.2.0 (Stable)',
    description: 'Integrated pre-insertion verification guaranteeing >= 4.5:1 contrast ratios, single H1 heading hierarchy, descriptive image alt-tags, and 48x48px tap targets.',
    highlights: ['Zero compliance warnings', 'Real-time score audit', 'Mobile overflow checks'],
    votes: 215,
  },
  {
    id: 'feat-non-destructive-safety',
    title: 'Non-Destructive Canvas Safety & Rollback',
    category: 'Canvas Engine',
    status: 'shipped',
    milestone: 'v0.2.0 (Stable)',
    description: 'Isolated component code files (FrameDropSection.tsx) with transactional rollback if an insertion is interrupted or fails.',
    highlights: ['Zero code overwrite', 'Namespace sandboxing', 'Automated node teardown'],
    votes: 264,
  },

  // In Development (v0.2.2)
  {
    id: 'feat-canvas-sync',
    title: 'Bi-Directional Canvas Node Sync',
    category: 'Canvas Engine',
    status: 'in-progress',
    milestone: 'v0.2.2 (Q4 2026)',
    description: 'Read live property overrides directly from the active Framer canvas tree and reflect customized token values back into the plugin UI.',
    highlights: ['Active node inspection', 'Live token reflection', 'Zero re-import latency'],
    votes: 412,
  },
  {
    id: 'feat-cms-autolink',
    title: 'One-Click Framer CMS Blueprints',
    category: 'CMS & Blueprints',
    status: 'in-progress',
    milestone: 'v0.2.1 (Q4 2026)',
    description: 'Automated provisioning of editable Framer CMS collections for portfolio case studies, blog resources, and team member directories.',
    highlights: ['Pre-mapped schema fields', 'Sample content generator', 'Dynamic slot binding'],
    votes: 356,
  },
  {
    id: 'feat-smart-color-mapper',
    title: 'Intelligent Project Color Style Matcher',
    category: 'Design Tokens',
    status: 'in-progress',
    milestone: 'v0.2.1 (Q4 2026)',
    description: 'Scan all existing Framer color styles in the active project and automatically map brand tokens to matching local color variables.',
    highlights: ['Framer style auto-detect', 'Token mapping matrix', 'Live contrast evaluation'],
    votes: 279,
  },

  // Planned (v0.3.0)
  {
    id: 'feat-page-studio-composer',
    title: 'Full Page Multi-Slot Composer with Drag & Drop',
    category: 'Canvas Engine',
    status: 'planned',
    milestone: 'v0.3.0 (Q1 2027)',
    description: 'Visual multi-section builder allowing designers to assemble, reorder, preview, and insert complete landing pages in a single transaction.',
    highlights: ['Drag-and-drop reordering', 'Shared brand propagating', 'Full page 1-click drop'],
    votes: 520,
  },
  {
    id: 'feat-custom-component-exporter',
    title: 'Standalone Component TSX Exporter',
    category: 'Component Presets',
    status: 'planned',
    milestone: 'v0.3.0 (Q1 2027)',
    description: 'Export customized Framer components as self-contained TypeScript/React packages for direct integration in Next.js or Vite projects.',
    highlights: ['Clean Tailwind/CSS output', 'Zero vendor lock-in', 'Portable React TSX'],
    votes: 384,
  },
  {
    id: 'feat-breakpoint-staging',
    title: 'Interactive Multi-Breakpoint Staging View',
    category: 'Accessibility',
    status: 'planned',
    milestone: 'v0.3.0 (Q1 2027)',
    description: 'Simultaneous side-by-side preview of sections across 375px (Mobile), 768px (Tablet), 1200px (Desktop), and 1440px (Ultra-wide).',
    highlights: ['Live synchronized scrolling', 'Container query debugging', 'Tap target validation'],
    votes: 310,
  },

  // Under Review
  {
    id: 'feat-ai-copy-sync',
    title: 'Context-Aware Copy & Brand Voice Generator',
    category: 'CMS & Blueprints',
    status: 'under-review',
    milestone: 'Under Consideration',
    description: 'Generate high-converting headlines, body copy, and value propositions tailored to your company website and industry positioning.',
    highlights: ['Brand tone calibration', 'WCAG headline lengths', 'Instant slot populator'],
    votes: 245,
  },
];

const statusTabs = [
  { label: 'All Milestones', value: 'all' },
  { label: 'Shipped (v0.2.1)', value: 'shipped' },
  { label: 'In Development (v0.2.2)', value: 'in-progress' },
  { label: 'Planned (v0.3.0)', value: 'planned' },
  { label: 'Under Consideration', value: 'under-review' },
] as const;

export function FrameDropRoadmap() {
  const [selectedFilter, setSelectedFilter] = React.useState<string>('all');
  const [isInstallOpen, setIsInstallOpen] = React.useState(false);

  const filteredItems = roadmapData.filter((item) => {
    if (selectedFilter === 'all') return true;
    return item.status === selectedFilter;
  });

  return (
    <div className="x-frame-drop-roadmap-div-1">
      {/* Top Banner / Breadcrumbs */}
      <div className="x-frame-drop-roadmap-div-2">
        <div className="x-frame-drop-roadmap-div-3">
          <div className="x-frame-drop-roadmap-div-4">
            <Link href="/framer/frame-drop" className="x-frame-drop-roadmap-link-5">
              <Image
                src="/images/brand/frame-drop-icon-transparent.png"
                alt="Frame Drop Logo"
                width={18}
                height={18}
                className="x-frame-drop-roadmap-image-6"
              />
              <span>Frame Drop</span>
            </Link>
            <span>/</span>
            <span className="x-frame-drop-roadmap-span-7">Product Roadmap</span>
          </div>

          <div className="x-frame-drop-roadmap-div-8">
            <Link
              href="/framer/frame-drop/docs"
              className="x-frame-drop-roadmap-link-9"
            >
              <span>Documentation</span>
            </Link>
            <span className="x-frame-drop-roadmap-span-10">&bull;</span>
            <Link
              href="/framer/frame-drop/version-control"
              className="x-frame-drop-roadmap-link-9"
            >
              <span>Version Control</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsInstallOpen(true)}
              className="x-frame-drop-roadmap-button-11"
            >
              <span>Install Plugin</span>
              <ExternalLink className="x-frame-drop-roadmap-external-link-12" />
            </button>
          </div>
        </div>
      </div>

      <div className="x-frame-drop-roadmap-div-13">
        
        {/* Header Hero */}
        <div className="x-frame-drop-roadmap-div-14">
          <span className="x-frame-drop-roadmap-span-15">
            <Compass className="x-frame-drop-roadmap-compass-16" />
            PRODUCT EVOLUTION &amp; TRAJECTORY
          </span>
          <h1 className="x-frame-drop-roadmap-h1-17">
            Frame Drop Public Roadmap
          </h1>
          <p className="x-frame-drop-roadmap-p-18">
            Discover what our engineering and design teams are actively shipping, testing, and planning for Frame Drop. Every feature is prioritized according to real community feedback and production studio demands.
          </p>
        </div>

        {/* Milestone Quick Summary Strip */}
        <div className="x-frame-drop-roadmap-div-19">
          <div className="x-frame-drop-roadmap-div-20">
            <div className="x-frame-drop-roadmap-div-21">
              <span className="x-frame-drop-roadmap-span-22">
                Active Release
              </span>
              <span className="x-frame-drop-roadmap-span-23">v0.2.1</span>
            </div>
            <h3 className="x-frame-drop-roadmap-h3-24">
              Production Foundation
            </h3>
            <p className="x-frame-drop-roadmap-p-25">
              34 Section Presets, Liquid Glassmorphism tokens, automated WCAG AA checks, and RFC 8628 pairing auth.
            </p>
          </div>

          <div className="x-frame-drop-roadmap-div-20">
            <div className="x-frame-drop-roadmap-div-21">
              <span className="x-frame-drop-roadmap-span-26">
                In Development
              </span>
              <span className="x-frame-drop-roadmap-span-27">v0.2.1</span>
            </div>
            <h3 className="x-frame-drop-roadmap-h3-24">
              Studio Intelligence
            </h3>
            <p className="x-frame-drop-roadmap-p-25">
              Live Bi-Directional Canvas Node Sync, Framer CMS Collection auto-blueprints, and Project Color Matcher.
            </p>
          </div>

          <div className="x-frame-drop-roadmap-div-20">
            <div className="x-frame-drop-roadmap-div-21">
              <span className="x-frame-drop-roadmap-span-28">
                Planned
              </span>
              <span className="x-frame-drop-roadmap-span-29">v0.3.0</span>
            </div>
            <h3 className="x-frame-drop-roadmap-h3-24">
              Visual Page Composer
            </h3>
            <p className="x-frame-drop-roadmap-p-25">
              Drag-and-drop full page assembler, portable React TSX exporter, and live synchronized breakpoint staging.
            </p>
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="x-frame-drop-roadmap-div-30">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setSelectedFilter(tab.value)}
              className={cn(
                'x-frame-drop-roadmap-button-31',
                selectedFilter === tab.value
                  ? 'x-frame-drop-roadmap-button-32'
                  : 'x-frame-drop-roadmap-button-33'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Roadmap Items Grid */}
        <div className="x-frame-drop-roadmap-div-34">
          {filteredItems.map((item) => {
            const isShipped = item.status === 'shipped';
            const isInProgress = item.status === 'in-progress';
            const isPlanned = item.status === 'planned';

            return (
              <div
                key={item.id}
                className="x-frame-drop-roadmap-div-35"
              >
                <div>
                  {/* Top Bar with Category, Milestone & Status */}
                  <div className="x-frame-drop-roadmap-div-36">
                    <span className="x-frame-drop-roadmap-span-37">
                      {item.category}
                    </span>

                    <span
                      className={cn(
                        'x-frame-drop-roadmap-span-38',
                        isShipped && 'x-frame-drop-roadmap-span-39',
                        isInProgress && 'x-frame-drop-roadmap-span-40',
                        isPlanned && 'x-frame-drop-roadmap-span-41',
                        item.status === 'under-review' && 'x-frame-drop-roadmap-span-42'
                      )}
                    >
                      {item.milestone}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="x-frame-drop-roadmap-h3-43">
                    {item.title}
                  </h3>
                  <p className="x-frame-drop-roadmap-p-44">
                    {item.description}
                  </p>

                  {/* Feature Highlights List */}
                  <div className="x-frame-drop-roadmap-div-45">
                    {item.highlights.map((highlight, idx) => (
                      <div key={idx} className="x-frame-drop-roadmap-div-46">
                        <CheckCircle2 className="x-frame-drop-roadmap-check-circle2-47" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div className="x-frame-drop-roadmap-div-48">
                  <span className="x-frame-drop-roadmap-span-49">
                    {item.votes} Community Votes
                  </span>

                  <Link
                    href="/feature-request"
                    className="x-frame-drop-roadmap-link-50"
                  >
                    <span>Vote / Feedback</span>
                    <ArrowUpRight className="x-frame-drop-roadmap-arrow-up-right-51" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Suggestion Bottom Card */}
        <div className="x-frame-drop-roadmap-div-52">
          <div className="x-frame-drop-roadmap-div-53" />
          <div className="x-frame-drop-roadmap-div-54">
            <span className="x-frame-drop-roadmap-span-55">
              <Lightbulb className="x-frame-drop-roadmap-lightbulb-56" />
              HAVE A FEATURE REQUEST?
            </span>
            <h2 className="x-frame-drop-roadmap-h2-57">
              Shape the Next Release of Frame Drop
            </h2>
            <p className="x-frame-drop-roadmap-p-58">
              Our engineering team reviews community ideas on weekly triage sprints. Submit your component layouts, token needs, or Framer integration ideas directly.
            </p>
            <div className="x-frame-drop-roadmap-div-59">
              <Link
                href="/feature-request"
                className="x-frame-drop-roadmap-link-60"
              >
                <span>Submit Feature Request</span>
                <ArrowRight className="x-frame-drop-roadmap-arrow-up-right-51" />
              </Link>
              <Link
                href="/framer/frame-drop/docs"
                className="x-frame-drop-roadmap-link-61"
              >
                <span>Browse Live Docs</span>
              </Link>
            </div>
          </div>
        </div>

      </div>

      <FrameDropInstallModal isOpen={isInstallOpen} onClose={() => setIsInstallOpen(false)} />
    </div>
  );
}
