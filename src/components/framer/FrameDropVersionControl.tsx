'use client';
import './FrameDropVersionControl.styles.css';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  GitBranch, 
  RotateCcw, 
  ShieldCheck, 
  CheckCircle2, 
  Download, 
  Save, 
  FileCode2, 
  Layers, 
  History, 
  ExternalLink, 
  Cpu, 
  ArrowRight,
  Terminal,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { FrameDropInstallModal } from '@/components/framer/FrameDropInstallModal';

interface MockSnapshot {
  id: string;
  name: string;
  date: string;
  sectionsCount: number;
  theme: string;
  badge: string;
}

export function FrameDropVersionControl() {
  const [isInstallOpen, setIsInstallOpen] = React.useState(false);
  const [simulatedSnapshots, setSimulatedSnapshots] = React.useState<MockSnapshot[]>([
    {
      id: 'snap-03',
      name: 'Client Presentation Final Draft',
      date: '10 mins ago',
      sectionsCount: 5,
      theme: 'Obsidian Dark',
      badge: 'Active Draft',
    },
    {
      id: 'snap-02',
      name: 'Light Mode Typography Exploration',
      date: '2 hours ago',
      sectionsCount: 4,
      theme: 'Crystal Light',
      badge: 'Snapshot',
    },
    {
      id: 'snap-01',
      name: 'Initial Wireframe Composition',
      date: 'Yesterday',
      sectionsCount: 3,
      theme: 'Obsidian Dark',
      badge: 'Baseline',
    },
  ]);
  const [activeSnapshotId, setActiveSnapshotId] = React.useState('snap-03');
  const [rollbackSuccess, setRollbackSuccess] = React.useState<string | null>(null);

  const handleSimulateRollback = (id: string, name: string) => {
    setActiveSnapshotId(id);
    setRollbackSuccess(name);
    setTimeout(() => {
      setRollbackSuccess(null);
    }, 3000);
  };

  const releases = [
    {
      version: 'v0.2.1',
      badge: 'Current Stable',
      date: 'October 2026',
      summary: 'Framer Marketplace Security Hardening, Zero-PII Browser Pairing on Qubtic, and Strict DOM Sanitization.',
      changes: [
        'Eliminated all in-plugin personal identity fields (email, name, OTP) in favor of RFC 8628 OAuth 2.0 Device Pairing on qubtic.tech.',
        'Permanently locked backend API endpoint to https://qubtic.tech with zero arbitrary URL configuration or local storage overrides.',
        'Removed all external health check probes, /api/health requests, and background interval polling.',
        'Enforced strict DOM and element sanitization with zero raw innerHTML or dangerouslySetInnerHTML sinks.',
        'Added dynamic brand logo customization with vector emblem and image URL support.',
      ],
    },
    {
      version: 'v0.2.0',
      badge: 'Previous Milestone',
      date: 'October 2026',
      summary: '34 Production Section Presets, Liquid Glassmorphism Design System, and WCAG Preflight Engine.',
      changes: [
        'Added 34 production-grade section presets across 10 core page categories.',
        'Integrated automated WCAG AA preflight contrast checker (>= 4.5:1 ratio).',
        'Built-in non-destructive canvas architecture with transactional rollback on insertion interrupts.',
        'Curated 13-preset typography suite including Plus Jakarta Sans, Syne, and Cinzel.',
      ],
    },
    {
      version: 'v0.1.5',
      badge: 'Previous Milestone',
      date: 'September 2026',
      summary: 'Visual Studio Flow Composer, Obsidian Dark & Crystal Light palettes, and portable JSON backup.',
      changes: [
        'Added visual multi-slot reordering and live copy editing before dropping to canvas.',
        'Introduced dual theme token harmony with translucent glassmorphic borders.',
        'Enabled portable workspace state backup and restore via standard JSON.',
        'Framer CMS collection blueprints for Case Studies and Journal Resources.',
      ],
    },
    {
      version: 'v0.1.0',
      badge: 'Initial Release',
      date: 'August 2026',
      summary: 'Initial canvas insertion engine and foundation component library.',
      changes: [
        'Initial Framer Plugin Marketplace build with 15 core section layouts.',
        'Responsive container query breakpoints across mobile, tablet, and desktop.',
        'Pure native Framer React component generation with zero dependencies.',
      ],
    },
  ];

  return (
    <div className="x-frame-drop-version-control-div-1">
      {/* Top Banner / Breadcrumbs */}
      <div className="x-frame-drop-version-control-div-2">
        <div className="x-frame-drop-version-control-div-3">
          <div className="x-frame-drop-version-control-div-4">
            <Link href="/framer/frame-drop" className="x-frame-drop-version-control-link-5">
              <Image
                src="/images/brand/frame-drop-icon-transparent.png"
                alt="Frame Drop Logo"
                width={18}
                height={18}
                className="x-frame-drop-version-control-image-6"
              />
              <span>Frame Drop</span>
            </Link>
            <span>/</span>
            <span className="x-frame-drop-version-control-span-7">Version Control &amp; Rollback</span>
          </div>

          <div className="x-frame-drop-version-control-div-8">
            <Link
              href="/framer/frame-drop/docs"
              className="x-frame-drop-version-control-link-9"
            >
              <span>Documentation</span>
            </Link>
            <span className="x-frame-drop-version-control-span-10">&bull;</span>
            <Link
              href="/framer/frame-drop/roadmap"
              className="x-frame-drop-version-control-link-9"
            >
              <span>Product Roadmap</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsInstallOpen(true)}
              className="x-frame-drop-version-control-button-11"
            >
              <span>Install Plugin</span>
              <ExternalLink className="x-frame-drop-version-control-external-link-12" />
            </button>
          </div>
        </div>
      </div>

      <div className="x-frame-drop-version-control-div-13">
        
        {/* Header Hero */}
        <div className="x-frame-drop-version-control-div-14">
          <span className="x-frame-drop-version-control-span-15">
            <GitBranch className="x-frame-drop-version-control-git-branch-16" />
            CANVAS VERSION CONTROL &amp; ROLLBACK
          </span>
          <h1 className="x-frame-drop-version-control-h1-17">
            Non-Destructive Safety &amp; Version History
          </h1>
          <p className="x-frame-drop-version-control-p-18">
            Never risk losing client work or overwriting existing component code. Frame Drop isolates code generation into safe namespaces, provides point-in-time draft snapshots, and executes automated transactional rollbacks.
          </p>
        </div>

        {/* 3 Pillars of Version Control Grid */}
        <div className="x-frame-drop-version-control-div-19">
          <div className="x-frame-drop-version-control-div-20">
            <div className="x-frame-drop-version-control-div-21">
              <RotateCcw className="x-frame-drop-version-control-rotate-ccw-22" />
            </div>
            <h3 className="x-frame-drop-version-control-h3-23">
              Transactional Rollback
            </h3>
            <p className="x-frame-drop-version-control-p-24">
              If a network interruption, permission error, or manual cancellation occurs during insertion, all generated canvas nodes are immediately swept and removed, preserving your canvas tree.
            </p>
            <span className="x-frame-drop-version-control-span-25">
              <ShieldCheck className="x-frame-drop-version-control-shield-check-26" />
              Automated Teardown Active
            </span>
          </div>

          <div className="x-frame-drop-version-control-div-20">
            <div className="x-frame-drop-version-control-div-21">
              <FileCode2 className="x-frame-drop-version-control-rotate-ccw-22" />
            </div>
            <h3 className="x-frame-drop-version-control-h3-23">
              Code File Isolation
            </h3>
            <p className="x-frame-drop-version-control-p-24">
              Frame Drop inspects existing project files before writing. Component exports are sandboxed into dedicated files (e.g. <code>FrameDropSection.tsx</code>), avoiding collisions with custom user code.
            </p>
            <span className="x-frame-drop-version-control-span-27">
              <Cpu className="x-frame-drop-version-control-cpu-28" />
              Namespace Sandboxed
            </span>
          </div>

          <div className="x-frame-drop-version-control-div-20">
            <div className="x-frame-drop-version-control-div-21">
              <History className="x-frame-drop-version-control-rotate-ccw-22" />
            </div>
            <h3 className="x-frame-drop-version-control-h3-23">
              Draft Version Snapshots
            </h3>
            <p className="x-frame-drop-version-control-p-24">
              Capture point-in-time snapshots of your page layouts, custom copy, and token settings. Restore previous iterations in 1 click or export portable JSON backups across team projects.
            </p>
            <span className="x-frame-drop-version-control-span-29">
              <Save className="x-frame-drop-version-control-save-30" />
              1-Click Snapshot Restore
            </span>
          </div>
        </div>

        {/* Interactive Snapshot Simulator Section */}
        <div className="x-frame-drop-version-control-div-31">
          <div className="x-frame-drop-version-control-div-32">
            <div>
              <span className="x-frame-drop-version-control-span-33">
                Interactive Simulator
              </span>
              <h2 className="x-frame-drop-version-control-h2-34">
                Draft Snapshot &amp; Rollback Manager
              </h2>
            </div>
            <p className="x-frame-drop-version-control-p-35">
              Test how Frame Drop records point-in-time composition states and allows instantaneous rollbacks without modifying published canvas files.
            </p>
          </div>

          {rollbackSuccess && (
            <div className="x-frame-drop-version-control-div-36">
              <Check className="x-frame-drop-version-control-check-37" />
              <span>Draft state successfully rolled back to <strong>&ldquo;{rollbackSuccess}&rdquo;</strong>!</span>
            </div>
          )}

          <div className="x-frame-drop-version-control-div-38">
            {simulatedSnapshots.map((snap) => {
              const isActive = activeSnapshotId === snap.id;
              return (
                <div
                  key={snap.id}
                  className={cn(
                    'x-frame-drop-version-control-div-39',
                    isActive
                      ? 'x-frame-drop-version-control-div-40'
                      : 'x-frame-drop-version-control-div-41'
                  )}
                >
                  <div className="x-frame-drop-version-control-div-42">
                    <div
                      className={cn(
                        'x-frame-drop-version-control-div-43',
                        isActive ? 'x-frame-drop-version-control-div-44' : 'x-frame-drop-version-control-div-45'
                      )}
                    >
                      <History className="x-frame-drop-version-control-history-46" />
                    </div>
                    <div>
                      <div className="x-frame-drop-version-control-div-47">
                        <h4 className="x-frame-drop-version-control-h4-48">
                          {snap.name}
                        </h4>
                        <span
                          className={cn(
                            'x-frame-drop-version-control-span-49',
                            isActive ? 'x-frame-drop-version-control-div-44' : 'x-frame-drop-version-control-span-50'
                          )}
                        >
                          {snap.badge}
                        </span>
                      </div>
                      <div className="x-frame-drop-version-control-div-51">
                        <span>{snap.date}</span>
                        <span>&bull;</span>
                        <span>{snap.sectionsCount} Sections</span>
                        <span>&bull;</span>
                        <span>Theme: {snap.theme}</span>
                      </div>
                    </div>
                  </div>

                  <div className="x-frame-drop-version-control-div-52">
                    {isActive ? (
                      <span className="x-frame-drop-version-control-span-53">
                        <Check className="x-frame-drop-version-control-cpu-28" />
                        Current Active State
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSimulateRollback(snap.id, snap.name)}
                        className="x-frame-drop-version-control-button-54"
                      >
                        <RotateCcw className="x-frame-drop-version-control-external-link-12" />
                        <span>Rollback to This</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Release Version History Section */}
        <div className="x-frame-drop-version-control-div-31">
          <div className="x-frame-drop-version-control-div-55">
            <div>
              <span className="x-frame-drop-version-control-span-33">
                Version History
              </span>
              <h2 className="x-frame-drop-version-control-h2-34">
                Release Timeline &amp; Changelog
              </h2>
            </div>
            <span className="x-frame-drop-version-control-span-56">
              BUILD #2026.10-STABLE
            </span>
          </div>

          <div className="x-frame-drop-version-control-div-57">
            {releases.map((rel) => (
              <div key={rel.version} className="x-frame-drop-version-control-div-58">
                <div className="x-frame-drop-version-control-div-59" />
                <div className="x-frame-drop-version-control-div-60">
                  <span className="x-frame-drop-version-control-span-61">
                    {rel.version}
                  </span>
                  <span className="x-frame-drop-version-control-span-62">
                    {rel.badge}
                  </span>
                  <span className="x-frame-drop-version-control-span-63">
                    {rel.date}
                  </span>
                </div>
                <p className="x-frame-drop-version-control-p-64">
                  {rel.summary}
                </p>
                <ul className="x-frame-drop-version-control-ul-65">
                  {rel.changes.map((change, idx) => (
                    <li key={idx} className="x-frame-drop-version-control-li-66">
                      <span className="x-frame-drop-version-control-span-67" />
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>

      <FrameDropInstallModal isOpen={isInstallOpen} onClose={() => setIsInstallOpen(false)} />
    </div>
  );
}
