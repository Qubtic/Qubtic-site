'use client';
import './FrameDropSubnav.styles.css';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
export function FrameDropSubnav() {
  const navItems = [
    { label: 'Overview', href: '#overview' },
    { label: 'Pillars & Bento', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Catalog (34+)', href: '/framer/frame-drop/docs#catalog' },
    { label: 'Roadmap', href: '/framer/frame-drop/roadmap' },
    { label: 'Version Control', href: '/framer/frame-drop/version-control' },
    { label: 'Design System', href: '#design-system' },
    { label: 'Preflight (WCAG)', href: '#preflight-engine' },
    { label: 'Changelog v0.2.1', href: '#changelog' },
    { label: 'Feature Request', href: '/feature-request' },
    { label: 'Engineering Story', href: '#engineering-story' },
    { label: 'Press Kit', href: '#marketing-toolbox' },
  ];

  return (
    <div className="x-frame-drop-subnav-div-1">
      <div className="x-frame-drop-subnav-div-2">
        <div className="no-scrollbar x-frame-drop-subnav-div-3">
          <Link
            href="/framer/frame-drop"
            className="x-frame-drop-subnav-link-4"
          >
            <Image
              src="/images/brand/frame-drop-icon-transparent.png"
              alt="Frame Drop Logo"
              width={18}
              height={18}
              className="x-frame-drop-subnav-image-5"
            />
            <span className="x-frame-drop-subnav-span-6">Frame Drop</span>
          </Link>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="x-frame-drop-subnav-a-7"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
