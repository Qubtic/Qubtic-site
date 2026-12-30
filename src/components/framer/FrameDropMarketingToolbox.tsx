'use client';
import './FrameDropMarketingToolbox.styles.css';

import * as React from 'react';
import Image from 'next/image';
import {
  Share2,
  Copy,
  Check,
  Globe,
  Download,
  ImageIcon
} from 'lucide-react';
import {
  FaXTwitter,
  FaLinkedinIn
} from 'react-icons/fa6';
import { cn } from '@/lib/utils';

export function FrameDropMarketingToolbox() {
  const [activeTab, setActiveTab] = React.useState<'twitter' | 'linkedin' | 'seo' | 'brand'>('twitter');
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const snippets = {
    twitter: `Designing in Framer just got 10x faster. ⚡

Meet Frame Drop by @qubtictech:
A native Framer plugin packed with responsive sections, liquid glassmorphism, brand token sync, and automated WCAG preflight audits.

Drop directly to your canvas in 1 click. 👇

1/ Modular sections: Heroes, Bentos, Pricing & Nav
2/ Obsidian Dark & Crystal Light themes
3/ Zero code lock-in & atomic canvas safety

Try it free in Framer today: qubtic.tech/framer/frame-drop`,

    linkedin: `Exciting news from Qubtic Technologies! 🚀

We’ve officially launched Frame Drop-our native Framer component suite and page studio designed for modern founders, creative studios, and product designers.

Frame Drop eliminates layout friction by letting you browse, customize, and drop production-grade sections directly onto your Framer canvas with complete responsive layout support and zero code lock-in.

Key Highlights:
✨ 34+ Production-ready sections (Heroes, Bento Grids, Pricing & Social Proof)
🎨 Liquid Glassmorphism design tokens (Dark & Light duality)
🛡️ Built-in WCAG AA accessibility audit engine
⚡ Page Studio Composer for assembling full layouts before dropping

Try it out on Framer today or explore the docs at https://qubtic.tech/framer/frame-drop/docs`,

    seo: {
      pageTitle: 'Frame Drop by Qubtic | Native Framer Component Suite & Studio',
      metaDescription:
        'Build faster in Framer with Frame Drop by Qubtic. 1-click responsive section drops, Liquid Glassmorphism design tokens, automated WCAG accessibility audits, and Page Studio composer.',
      keywords:
        'Framer plugin, Frame Drop, Qubtic Technologies, Framer components, web design system, Framer bento grid, Framer hero sections, Framer templates',
      canonicalUrl: 'https://qubtic.tech/framer/frame-drop/docs',
    },
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const brandAssets = [
    {
      title: 'Official Hero Banner',
      dims: '1024 × 461 PNG',
      src: '/images/framedrop-banner.png',
      desc: 'Primary promotional banner, social graph preview, and marketing asset.',
      aspect: 'x-frame-drop-marketing-toolbox-aspect-1',
      bgDark: false,
    },
    {
      title: 'Frame Drop Logo Mark',
      dims: '1024 × 1024 PNG',
      src: '/images/brand/frame-drop-logo.png',
      desc: 'Official square identity mark with blue camera frame & droplet stack.',
      aspect: 'x-frame-drop-marketing-toolbox-aspect-2',
      bgDark: false,
    },
    {
      title: 'Transparent UI Icon',
      dims: 'Alpha PNG',
      src: '/images/brand/frame-drop-icon-transparent.png',
      desc: 'Clean transparent cutout for dark navigation bars, badges, and button icons.',
      aspect: 'x-frame-drop-marketing-toolbox-aspect-2',
      bgDark: true,
    },
  ];

  return (
    <section id="marketing-toolbox" className="x-frame-drop-marketing-toolbox-section-3">
      <div className="x-frame-drop-marketing-toolbox-div-4">

        {/* Header */}
        <div className="x-frame-drop-marketing-toolbox-div-5">
          <span className="x-frame-drop-marketing-toolbox-span-6">
            <Share2 className="x-frame-drop-marketing-toolbox-share2-7" />
            AGENCY &amp; CREATOR PRESS KIT
          </span>
          <h2 className="x-frame-drop-marketing-toolbox-h2-8">
            Social &amp; Brand Assets
          </h2>
          <p className="x-frame-drop-marketing-toolbox-p-9">
            Ready-to-publish marketing assets, official logos &amp; banners, developer launch threads, and structured SEO metadata.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="x-frame-drop-marketing-toolbox-div-10">
          <button
            onClick={() => setActiveTab('brand')}
            className={cn(
              'x-frame-drop-marketing-toolbox-button-11',
              activeTab === 'brand'
                ? 'x-frame-drop-marketing-toolbox-button-12'
                : 'x-frame-drop-marketing-toolbox-button-13'
            )}
          >
            <div className="x-frame-drop-marketing-toolbox-div-14">
              <Image
                src="/images/brand/frame-drop-icon-transparent.png"
                alt="Frame Drop"
                width={16}
                height={16}
                className="x-frame-drop-marketing-toolbox-image-15"
              />
            </div>
            Official Brand Assets
          </button>

          <button
            onClick={() => setActiveTab('twitter')}
            className={cn(
              'x-frame-drop-marketing-toolbox-button-11',
              activeTab === 'twitter'
                ? 'x-frame-drop-marketing-toolbox-button-16'
                : 'x-frame-drop-marketing-toolbox-button-13'
            )}
          >
            <FaXTwitter className="x-frame-drop-marketing-toolbox-fa-xtwitter-17" />
            Twitter / X Launch Thread
          </button>

          <button
            onClick={() => setActiveTab('linkedin')}
            className={cn(
              'x-frame-drop-marketing-toolbox-button-11',
              activeTab === 'linkedin'
                ? 'x-frame-drop-marketing-toolbox-button-18'
                : 'x-frame-drop-marketing-toolbox-button-13'
            )}
          >
            <FaLinkedinIn className="x-frame-drop-marketing-toolbox-fa-xtwitter-17" />
            LinkedIn Announcement
          </button>

          <button
            onClick={() => setActiveTab('seo')}
            className={cn(
              'x-frame-drop-marketing-toolbox-button-11',
              activeTab === 'seo'
                ? 'x-frame-drop-marketing-toolbox-button-19'
                : 'x-frame-drop-marketing-toolbox-button-13'
            )}
          >
            <Globe className="x-frame-drop-marketing-toolbox-fa-xtwitter-17" />
            SEO &amp; Metadata
          </button>
        </div>

        {/* Content Box */}
        <div className="x-frame-drop-marketing-toolbox-div-20">

          {/* Brand Assets Tab */}
          {activeTab === 'brand' && (
            <div className="x-frame-drop-marketing-toolbox-div-21">
              <div className="x-frame-drop-marketing-toolbox-div-22">
                <span className="x-frame-drop-marketing-toolbox-span-23">
                  <ImageIcon className="x-frame-drop-marketing-toolbox-image-icon-24" />
                  <span>Official Frame Drop Press &amp; Media Kit</span>
                </span>
                <span className="x-frame-drop-marketing-toolbox-span-25">
                  High-Resolution • PNG 300DPI
                </span>
              </div>

              <div className="x-frame-drop-marketing-toolbox-div-26">
                {brandAssets.map((asset, idx) => (
                  <div
                    key={idx}
                    className="group x-frame-drop-marketing-toolbox-div-27"
                  >
                    <div>
                      {/* Image Preview */}
                      <div className={cn(
                        'x-frame-drop-marketing-toolbox-div-28',
                        asset.aspect,
                        asset.bgDark ? 'x-frame-drop-marketing-toolbox-div-29' : 'x-frame-drop-marketing-toolbox-div-30'
                      )}>
                        <Image
                          src={asset.src}
                          alt={asset.title}
                          fill
                          className={cn(
                            asset.bgDark ? 'x-frame-drop-marketing-toolbox-image-31' : 'x-frame-drop-marketing-toolbox-image-32'
                          )}
                        />
                      </div>

                      {/* Info */}
                      <div className="x-frame-drop-marketing-toolbox-div-33">
                        <h4 className="x-frame-drop-marketing-toolbox-h4-34">
                          {asset.title}
                        </h4>
                        <span className="x-frame-drop-marketing-toolbox-span-35">
                          {asset.dims}
                        </span>
                      </div>
                      <p className="x-frame-drop-marketing-toolbox-p-36">
                        {asset.desc}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="x-frame-drop-marketing-toolbox-div-37">
                      <a
                        href={asset.src}
                        download
                        className="x-frame-drop-marketing-toolbox-a-38"
                      >
                        <Download className="x-frame-drop-marketing-toolbox-fa-xtwitter-17" />
                        <span>Download</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(asset.src, `asset-${idx}`)}
                        className="x-frame-drop-marketing-toolbox-button-39"
                        title="Copy asset path"
                      >
                        {copiedKey === `asset-${idx}` ? (
                          <Check className="x-frame-drop-marketing-toolbox-share2-7" />
                        ) : (
                          <Copy className="x-frame-drop-marketing-toolbox-copy-40" />
                        )}
                        <span>{copiedKey === `asset-${idx}` ? 'Copied' : 'Path'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'twitter' && (
            <div>
              <div className="x-frame-drop-marketing-toolbox-div-41">
                <span className="x-frame-drop-marketing-toolbox-span-23">
                  <FaXTwitter className="x-frame-drop-marketing-toolbox-fa-xtwitter-42" />
                  <span>X / Twitter Post Thread</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(snippets.twitter, 'twitter')}
                  className="x-frame-drop-marketing-toolbox-button-43"
                >
                  {copiedKey === 'twitter' ? <Check className="x-frame-drop-marketing-toolbox-check-44" /> : <Copy className="x-frame-drop-marketing-toolbox-fa-xtwitter-17" />}
                  <span>{copiedKey === 'twitter' ? 'Copied Post!' : 'Copy Thread'}</span>
                </button>
              </div>

              <pre className="x-frame-drop-marketing-toolbox-pre-45">
                {snippets.twitter}
              </pre>
            </div>
          )}

          {activeTab === 'linkedin' && (
            <div>
              <div className="x-frame-drop-marketing-toolbox-div-41">
                <span className="x-frame-drop-marketing-toolbox-span-23">
                  <FaLinkedinIn className="x-frame-drop-marketing-toolbox-fa-linkedin-in-46" />
                  <span>LinkedIn Network Article</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(snippets.linkedin, 'linkedin')}
                  className="x-frame-drop-marketing-toolbox-button-47"
                >
                  {copiedKey === 'linkedin' ? <Check className="x-frame-drop-marketing-toolbox-fa-xtwitter-17" /> : <Copy className="x-frame-drop-marketing-toolbox-fa-xtwitter-17" />}
                  <span>{copiedKey === 'linkedin' ? 'Copied Post!' : 'Copy Announcement'}</span>
                </button>
              </div>

              <pre className="x-frame-drop-marketing-toolbox-pre-45">
                {snippets.linkedin}
              </pre>
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="x-frame-drop-marketing-toolbox-div-48">
              <div className="x-frame-drop-marketing-toolbox-div-49">
                <span className="x-frame-drop-marketing-toolbox-span-50">HTML Meta &amp; OpenGraph Standard</span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      JSON.stringify(snippets.seo, null, 2),
                      'seo-json'
                    )
                  }
                  className="x-frame-drop-marketing-toolbox-button-51"
                >
                  {copiedKey === 'seo-json' ? <Check className="x-frame-drop-marketing-toolbox-check-44" /> : <Copy className="x-frame-drop-marketing-toolbox-fa-xtwitter-17" />}
                  <span>{copiedKey === 'seo-json' ? 'Copied JSON!' : 'Copy JSON'}</span>
                </button>
              </div>

              <div className="x-frame-drop-marketing-toolbox-div-52">
                <div className="x-frame-drop-marketing-toolbox-div-53">
                  <span className="x-frame-drop-marketing-toolbox-span-54">
                    Page Title:
                  </span>
                  <p className="x-frame-drop-marketing-toolbox-p-55">
                    {snippets.seo.pageTitle}
                  </p>
                </div>

                <div className="x-frame-drop-marketing-toolbox-div-53">
                  <span className="x-frame-drop-marketing-toolbox-span-54">
                    Meta Description:
                  </span>
                  <p className="x-frame-drop-marketing-toolbox-p-56">
                    {snippets.seo.metaDescription}
                  </p>
                </div>

                <div className="x-frame-drop-marketing-toolbox-div-53">
                  <span className="x-frame-drop-marketing-toolbox-span-54">
                    Keywords:
                  </span>
                  <p className="x-frame-drop-marketing-toolbox-p-57">
                    {snippets.seo.keywords}
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
