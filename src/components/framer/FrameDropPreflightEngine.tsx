'use client';
import './FrameDropPreflightEngine.styles.css';

import * as React from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  RefreshCw, 
  Smartphone, 
  Type, 
  Eye, 
  ImageIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface FrameDropPreflightEngineProps {
  className?: string;
}

export function FrameDropPreflightEngine({ className }: FrameDropPreflightEngineProps) {
  const [isRunningAudit, setIsRunningAudit] = React.useState(false);
  const [lastScanned, setLastScanned] = React.useState('Just now');
  const [auditScore, setAuditScore] = React.useState(100);

  const handleRunAudit = () => {
    setIsRunningAudit(true);
    setTimeout(() => {
      setIsRunningAudit(false);
      setLastScanned('Just now');
      setAuditScore(100);
    }, 1200);
  };

  const auditChecks = [
    {
      title: 'Automated Contrast Ratio Verification',
      badge: '≥ 4.5:1 WCAG AA',
      status: 'Passed (4.85:1 avg)',
      description: 'Scans all foreground typography against Obsidian Dark (#0A0D0C) and Crystal Light (#F4EFE6) backgrounds.',
      icon: Eye,
    },
    {
      title: 'Semantic Heading Hierarchy Scanner',
      badge: 'H1 - H4 Architecture',
      status: 'Passed (No Skipped Levels)',
      description: 'Guarantees singular document H1 with strict sequential descending H2/H3 nesting for screen readers.',
      icon: Type,
    },
    {
      title: 'Media Alt-Text & ARIA Label Engine',
      badge: '100% Coverage',
      status: 'Passed (0 Missing Tags)',
      description: 'Checks decorative vs informational images, ensuring descriptive alt tags and ARIA hidden attributes.',
      icon: ImageIcon,
    },
    {
      title: 'Mobile Viewport & Tap Target Heuristics',
      badge: '48x48px Minimum',
      status: 'Passed (Zero Overflow)',
      description: 'Simulates mobile device rendering to prevent horizontal scroll bars and enforce comfortable touch targets.',
      icon: Smartphone,
    },
  ];

  return (
    <section id="preflight-engine" className={cn('x-frame-drop-preflight-engine-section-1', className)}>
      <div className="x-frame-drop-preflight-engine-div-2">
        
        {/* Header Bar */}
        <div className="x-frame-drop-preflight-engine-div-3">
          <div className="x-frame-drop-preflight-engine-div-4">
            <span className="x-frame-drop-preflight-engine-span-5">
              <ShieldCheck className="x-frame-drop-preflight-engine-shield-check-6" />
              QUALITY PREFLIGHT ENGINE
            </span>
            <h2 className="x-frame-drop-preflight-engine-h2-7">
              Built-in Quality Preflight Engine
            </h2>
            <p className="x-frame-drop-preflight-engine-p-8">
              Every section passes automated contrast ratio audits (≥ 4.5:1), heading hierarchy verification, image alt-text scans, and mobile viewport checks before you publish.
            </p>
          </div>

          {/* Trigger Scan Controls */}
          <div className="x-frame-drop-preflight-engine-div-9">
            <div className="x-frame-drop-preflight-engine-div-10">
              <span className="x-frame-drop-preflight-engine-span-11" />
              <span>Last Verification: <strong className="x-frame-drop-preflight-engine-strong-12">{lastScanned}</strong></span>
            </div>

            <button
              type="button"
              onClick={handleRunAudit}
              disabled={isRunningAudit}
              className="x-frame-drop-preflight-engine-button-13"
            >
              <RefreshCw className={cn('x-frame-drop-preflight-engine-refresh-cw-14', isRunningAudit && 'x-frame-drop-preflight-engine-refresh-cw-15')} />
              <span>{isRunningAudit ? 'Scanning Canvas...' : 'Run Preflight Audit'}</span>
            </button>
          </div>
        </div>

        {/* Audit Dashboard Card */}
        <div className="x-frame-drop-preflight-engine-div-16">
          
          {/* Top Score Banner */}
          <div className="x-frame-drop-preflight-engine-div-17">
            <div className="x-frame-drop-preflight-engine-div-18">
              <div className="x-frame-drop-preflight-engine-div-19">
                {auditScore}%
              </div>
              <div>
                <div className="x-frame-drop-preflight-engine-div-20">
                  <h3 className="x-frame-drop-preflight-engine-h3-21">
                    Accessibility &amp; Structural Health Score
                  </h3>
                  <span className="x-frame-drop-preflight-engine-span-22">
                    Compliant
                  </span>
                </div>
                <p className="x-frame-drop-preflight-engine-p-23">
                  Pre-insertion preflight engine guarantees zero compliance warnings on Framer publish.
                </p>
              </div>
            </div>

            <div className="x-frame-drop-preflight-engine-div-24">
              <span className="x-frame-drop-preflight-engine-span-25">WCAG 2.1 AA / AAA</span>
              <span className="x-frame-drop-preflight-engine-span-26">European &amp; US Standards</span>
            </div>
          </div>

          {/* Audit Items 4-Column Grid */}
          <div className="x-frame-drop-preflight-engine-div-27">
            {auditChecks.map((check) => {
              const Icon = check.icon;
              return (
                <div
                  key={check.title}
                  className="x-frame-drop-preflight-engine-div-28"
                >
                  <div>
                    {/* Icon & Badge Header */}
                    <div className="x-frame-drop-preflight-engine-div-29">
                      <div className="x-frame-drop-preflight-engine-div-30">
                        <Icon className="x-frame-drop-preflight-engine-icon-31" />
                      </div>
                      <span className="x-frame-drop-preflight-engine-span-32">
                        {check.badge}
                      </span>
                    </div>

                    <h4 className="x-frame-drop-preflight-engine-h4-33">
                      {check.title}
                    </h4>
                    <p className="x-frame-drop-preflight-engine-p-34">
                      {check.description}
                    </p>
                  </div>

                  <div className="x-frame-drop-preflight-engine-div-35">
                    <span className="x-frame-drop-preflight-engine-span-36">
                      <CheckCircle2 className="x-frame-drop-preflight-engine-check-circle2-37" />
                      <span>{check.status}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
