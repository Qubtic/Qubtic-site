'use client';
import './FrameDropDocsLayout.styles.css';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  BookOpen, 
  ExternalLink, 
  ShieldCheck, 
  ArrowUpRight, 
  Menu, 
  X,
  Terminal
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { FrameDropCatalogExplorer } from '@/components/framer/FrameDropCatalogExplorer';
import { FrameDropDesignSystem } from '@/components/framer/FrameDropDesignSystem';
import { FrameDropPreflightEngine } from '@/components/framer/FrameDropPreflightEngine';
import { FrameDropChangelog } from '@/components/framer/FrameDropChangelog';
import { FrameDropMarketingToolbox } from '@/components/framer/FrameDropMarketingToolbox';
import { FrameDropInstallModal } from '@/components/framer/FrameDropInstallModal';

const docNavigation = [
  {
    group: 'Getting Started',
    items: [
      { title: 'Overview & Architecture', href: '#overview' },
      { title: 'Installation & Setup', href: '#installation' },
      { title: 'Non-Destructive Safety', href: '#canvas-safety' },
    ],
  },
  {
    group: 'Component Library (34 Sections)',
    items: [
      { title: 'All Sections (34)', href: '#catalog' },
      { title: 'Heroes (6)', href: '#catalog-heroes' },
      { title: 'Navigation (2)', href: '#catalog-navigation' },
      { title: 'Bento Grids (3)', href: '#catalog-bento' },
      { title: 'Features & Process (4)', href: '#catalog-features' },
      { title: 'Services & Capabilities (3)', href: '#catalog-services' },
      { title: 'Social Proof & Stats (6)', href: '#catalog-social' },
      { title: 'Portfolio & Work (2)', href: '#catalog-portfolio' },
      { title: 'Pricing Matrices (2)', href: '#catalog-pricing' },
      { title: 'FAQs & Support (2)', href: '#catalog-faq' },
      { title: 'CTAs & Footers (4)', href: '#catalog-cta' },
    ],
  },
  {
    group: 'Design System & Tokens',
    items: [
      { title: 'Liquid Glassmorphism', href: '#design-system' },
      { title: 'Obsidian & Crystal Palettes', href: '#design-system' },
      { title: 'Typography Suite (13 Presets)', href: '#design-system' },
    ],
  },
  {
    group: 'Quality & Preflight',
    items: [
      { title: 'WCAG AA Accessibility', href: '#preflight-engine' },
      { title: 'Contrast Ratio Verification', href: '#preflight-engine' },
      { title: 'Live Preflight Scanner', href: '#preflight-engine' },
    ],
  },
  {
    group: 'Releases & Changelog',
    items: [
      { title: 'Release v0.2.1 Notes', href: '#changelog' },
      { title: 'Product Roadmap & Trajectory', href: '/framer/frame-drop/roadmap' },
      { title: 'Version Control & Rollback', href: '/framer/frame-drop/version-control' },
      { title: 'Feature Request & Community', href: '/feature-request' },
    ],
  },
  {
    group: 'Press Kit & Resources',
    items: [
      { title: 'Social Launch Threads', href: '#marketing-toolbox' },
      { title: 'SEO & Metadata', href: '#marketing-toolbox' },
      { title: 'Engineering Story', href: '/blog/introducing-frame-drop-framer-canvas' },
    ],
  },
];

export function FrameDropDocsLayout() {
  const [isInstallModalOpen, setIsInstallModalOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeHash, setActiveHash] = React.useState('#overview');

  React.useEffect(() => {
    const updateHash = () => {
      if (typeof window !== 'undefined' && window.location.hash) {
        setActiveHash(window.location.hash.toLowerCase());
      }
    };
    updateHash();
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  return (
    <div className="x-frame-drop-docs-layout-div-1">
      {/* Docs Top Bar */}
      <div className="x-frame-drop-docs-layout-div-2">
        <div className="x-frame-drop-docs-layout-div-3">
          <div className="x-frame-drop-docs-layout-div-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="x-frame-drop-docs-layout-button-5"
              aria-label="Toggle Docs Sidebar"
            >
              {mobileMenuOpen ? <X className="x-frame-drop-docs-layout-x-6" /> : <Menu className="x-frame-drop-docs-layout-x-6" />}
            </button>

            <div className="x-frame-drop-docs-layout-div-7">
              <Link href="/framer/frame-drop" className="x-frame-drop-docs-layout-link-8">
                <Image
                  src="/images/brand/frame-drop-icon-transparent.png"
                  alt="Frame Drop Logo"
                  width={18}
                  height={18}
                  className="x-frame-drop-docs-layout-image-9"
                />
                <span>Frame Drop</span>
              </Link>
              <span>/</span>
              <span className="x-frame-drop-docs-layout-span-10">Documentation</span>
            </div>

            <span className="x-frame-drop-docs-layout-span-11">
              v0.2.1
            </span>
          </div>

          <div className="x-frame-drop-docs-layout-div-4">
            <Link
              href="/framer/frame-drop"
              className="x-frame-drop-docs-layout-link-12"
            >
              <span>Product Overview</span>
              <ArrowUpRight className="x-frame-drop-docs-layout-arrow-up-right-13" />
            </Link>

            <button
              onClick={() => setIsInstallModalOpen(true)}
              className="x-frame-drop-docs-layout-button-14"
            >
              <span>Install Plugin</span>
              <ExternalLink className="x-frame-drop-docs-layout-external-link-15" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Container with Sidebar */}
      <div className="x-frame-drop-docs-layout-div-16">
        <div className="x-frame-drop-docs-layout-div-17">
          
          {/* Left Sticky Sidebar (Desktop & Mobile Drawer) */}
          <aside
            className={cn(
              'x-frame-drop-docs-layout-aside-18',
              mobileMenuOpen
                ? 'x-frame-drop-docs-layout-aside-19'
                : 'x-frame-drop-docs-layout-aside-20'
            )}
          >
            <div className="x-frame-drop-docs-layout-div-21">
              <div className="x-frame-drop-docs-layout-div-22">
                <Image
                  src="/images/brand/frame-drop-icon-transparent.png"
                  alt="Frame Drop"
                  width={20}
                  height={20}
                  className="x-frame-drop-docs-layout-image-23"
                />
                <h3 className="x-frame-drop-docs-layout-h3-24">
                  DOCUMENTATION DIRECTORY
                </h3>
              </div>

              <div className="x-frame-drop-docs-layout-div-25">
                {docNavigation.map((group) => (
                  <div key={group.group}>
                    <h4 className="x-frame-drop-docs-layout-h4-26">
                      {group.group}
                    </h4>
                    <ul className="x-frame-drop-docs-layout-ul-27">
                      {group.items.map((item) => {
                        const isActive = activeHash === item.href.toLowerCase();
                        return (
                          <li key={item.title}>
                            <a
                              href={item.href}
                              onClick={() => {
                                setActiveHash(item.href.toLowerCase());
                                setMobileMenuOpen(false);
                              }}
                              className={cn(
                                'x-frame-drop-docs-layout-a-28',
                                isActive
                                  ? 'x-frame-drop-docs-layout-a-29'
                                  : 'x-frame-drop-docs-layout-a-30'
                              )}
                            >
                              {item.title}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="x-frame-drop-docs-layout-div-31">
                <span className="x-frame-drop-docs-layout-span-32">Need custom components?</span>
                <Link
                  href="/contact"
                  className="x-frame-drop-docs-layout-link-33"
                >
                  <span>Talk with Studio Engineers</span>
                  <ArrowUpRight className="x-frame-drop-docs-layout-arrow-up-right-13" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Main Documentation Content Area (Span 9) */}
          <main className="x-frame-drop-docs-layout-main-34">
            
            {/* Overview / Introduction Section */}
            <section id="overview" className="x-frame-drop-docs-layout-section-35">
              <div className="x-frame-drop-docs-layout-div-36">
                <span className="x-frame-drop-docs-layout-span-37">
                  <BookOpen className="x-frame-drop-docs-layout-arrow-up-right-13" />
                  DEVELOPER &amp; DESIGNER GUIDE
                </span>

                <h1 className="x-frame-drop-docs-layout-h1-38">
                  Frame Drop Documentation
                </h1>

                <p className="x-frame-drop-docs-layout-p-39">
                  Frame Drop is the native Framer component suite and page studio engineered by Qubtic Technologies. It enables creators, agencies, and founders to drop production-grade, WCAG-audited sections directly onto the Framer canvas.
                </p>

                {/* Hero Banner Visual Card */}
                <div className="x-frame-drop-docs-layout-div-40">
                  <div className="x-frame-drop-docs-layout-div-41">
                    <Image
                      src="/images/framedrop-banner.png"
                      alt="Frame Drop Official Banner"
                      fill
                      priority
                      className="x-frame-drop-docs-layout-image-42"
                      sizes="(max-width: 1200px) 100vw, 900px"
                    />
                  </div>
                </div>

                {/* Quick Feature Grid */}
                <div className="x-frame-drop-docs-layout-div-43">
                  <div className="x-frame-drop-docs-layout-div-44">
                    <span className="x-frame-drop-docs-layout-span-45">34+ Sections</span>
                    <span className="x-frame-drop-docs-layout-span-46">Heroes, Bentos, Navbars &amp; Pricing</span>
                  </div>
                  <div className="x-frame-drop-docs-layout-div-44">
                    <span className="x-frame-drop-docs-layout-span-47">WCAG AA</span>
                    <span className="x-frame-drop-docs-layout-span-46">≥ 4.5:1 Contrast &amp; Alt-Text Audited</span>
                  </div>
                  <div className="x-frame-drop-docs-layout-div-44">
                    <span className="x-frame-drop-docs-layout-span-45">Zero Lock-in</span>
                    <span className="x-frame-drop-docs-layout-span-46">Pure native Framer React components</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Installation & Setup Section */}
            <section id="installation" className="x-frame-drop-docs-layout-section-35">
              <div className="x-frame-drop-docs-layout-div-48">
                <Terminal className="x-frame-drop-docs-layout-terminal-49" />
                <span className="x-frame-drop-docs-layout-span-50">
                  QUICKSTART
                </span>
              </div>
              <h2 className="x-frame-drop-docs-layout-h2-51">
                Installation &amp; Canvas Setup
              </h2>

              <p className="x-frame-drop-docs-layout-p-52">
                Install Frame Drop directly inside your Framer desktop app or browser canvas with zero configuration:
              </p>

              <div className="x-frame-drop-docs-layout-div-53">
                <div className="x-frame-drop-docs-layout-div-54">
                  <div className="x-frame-drop-docs-layout-div-55">
                    01
                  </div>
                  <div>
                    <h3 className="x-frame-drop-docs-layout-h3-56">
                      Open Your Framer Project
                    </h3>
                    <p className="x-frame-drop-docs-layout-p-57">
                      Navigate to any existing Framer project or launch a new canvas in your Framer account.
                    </p>
                  </div>
                </div>

                <div className="x-frame-drop-docs-layout-div-54">
                  <div className="x-frame-drop-docs-layout-div-55">
                    02
                  </div>
                  <div>
                    <h3 className="x-frame-drop-docs-layout-h3-56">
                      Invoke Plugin Search
                    </h3>
                    <p className="x-frame-drop-docs-layout-p-57">
                      Press <kbd className="x-frame-drop-docs-layout-kbd-58">Cmd + K</kbd> (Mac) or <kbd className="x-frame-drop-docs-layout-kbd-58">Ctrl + K</kbd> (Windows) and type <strong>&ldquo;Frame Drop&rdquo;</strong>.
                    </p>
                  </div>
                </div>

                <div className="x-frame-drop-docs-layout-div-54">
                  <div className="x-frame-drop-docs-layout-div-55">
                    03
                  </div>
                  <div>
                    <h3 className="x-frame-drop-docs-layout-h3-56">
                      One-Click Insertion
                    </h3>
                    <p className="x-frame-drop-docs-layout-p-57">
                      Browse sections or use the Visual Page Composer to drop responsive layouts directly into your canvas tree.
                    </p>
                  </div>
                </div>
              </div>

              <div className="x-frame-drop-docs-layout-div-59">
                <button
                  type="button"
                  onClick={() => setIsInstallModalOpen(true)}
                  className="x-frame-drop-docs-layout-button-60"
                >
                  <span>Launch Framer Marketplace</span>
                  <ExternalLink className="x-frame-drop-docs-layout-arrow-up-right-13" />
                </button>
              </div>
            </section>

            {/* Non-Destructive Canvas Architecture Section */}
            <section id="canvas-safety" className="x-frame-drop-docs-layout-section-35">
              <div className="x-frame-drop-docs-layout-div-48">
                <ShieldCheck className="x-frame-drop-docs-layout-terminal-49" />
                <span className="x-frame-drop-docs-layout-span-50">
                  SAFETY ARCHITECTURE
                </span>
              </div>
              <h2 className="x-frame-drop-docs-layout-h2-61">
                Non-Destructive Canvas Architecture &amp; Rollback
              </h2>

              <p className="x-frame-drop-docs-layout-p-52">
                Never worry about overwriting custom code. Frame Drop inspects project files, isolates component exports into safe namespaces, and executes automated transactional rollbacks if anything interrupts your insertion.
              </p>

              <div className="x-frame-drop-docs-layout-div-62">
                <div className="x-frame-drop-docs-layout-div-63">
                  <span>File Isolation &amp; Transactional Rollback</span>
                  <span>Active</span>
                </div>
                <p className="x-frame-drop-docs-layout-p-64">
                  Before any component tree is written, Frame Drop verifies project permissions and isolates code files (e.g. frame-dropSection.tsx), preventing collision with custom code. If an insertion fails, all generated canvas nodes are immediately removed, preserving your project state.
                </p>
              </div>
            </section>

            {/* Interactive Component Catalog */}
            <FrameDropCatalogExplorer />

            {/* Liquid Glassmorphism & Design Tokens */}
            <FrameDropDesignSystem />

            {/* WCAG & Quality Preflight Engine */}
            <FrameDropPreflightEngine />

            {/* Release Changelog v0.2.1 */}
            <FrameDropChangelog />

            {/* Press Kit & Marketing Toolbox */}
            <FrameDropMarketingToolbox />

          </main>

        </div>
      </div>

      {/* Install Modal */}
      <FrameDropInstallModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
      />
    </div>
  );
}
