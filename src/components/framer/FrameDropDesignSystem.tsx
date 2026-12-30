'use client';
import './FrameDropDesignSystem.styles.css';

import * as React from 'react';
import { 
  Type, 
  Sun, 
  Moon, 
  Check, 
  Droplet 
} from 'lucide-react';
import { cn } from '@/lib/utils';

type FontName = 'Inter' | 'Plus Jakarta Sans' | 'Outfit' | 'DM Sans' | 'Syne' | 'Cinzel';

export function FrameDropDesignSystem() {
  const [activeTheme, setActiveTheme] = React.useState<'obsidian' | 'crystal'>('obsidian');
  const [selectedFont, setSelectedFont] = React.useState<FontName>('Plus Jakarta Sans');

  const fonts: { name: FontName; tag: string; sample: string }[] = [
    { name: 'Plus Jakarta Sans', tag: 'Headings & Display', sample: 'High-Converting Precision' },
    { name: 'Inter', tag: 'UI & Body Microcopy', sample: 'Neutral, crisp, legible at 11px' },
    { name: 'Outfit', tag: 'Tech & Modern SaaS', sample: 'Geometric curves and balanced punch' },
    { name: 'DM Sans', tag: 'Friendly & Commercial', sample: 'Humanist geometry for digital stores' },
    { name: 'Syne', tag: 'Avant-Garde & Creative', sample: 'Expressive brutalist editorial flare' },
    { name: 'Cinzel', tag: 'Luxury & High Fashion', sample: 'Classical proportions with modern edge' },
  ] as const;

  const colorTokens = [
    { name: 'Obsidian Dark', hex: '#0A0D0C', role: 'Default Dark Background', swatchClass: 'fd-token-swatch-obsidian' },
    { name: 'Dark Surface', hex: '#121615', role: 'Glassmorphic Card Elevation', swatchClass: 'fd-token-swatch-surface' },
    { name: 'Crystal Light', hex: '#F4EFE6', role: 'Warm Ambient Base', swatchClass: 'fd-token-swatch-crystal' },
    { name: 'Forest Green', hex: '#0C3823', role: 'Primary Brand Action', swatchClass: 'fd-token-swatch-forest' },
    { name: 'Deep Forest', hex: '#164E33', role: 'Hover & Border Accent', swatchClass: 'fd-token-swatch-deep-forest' },
    { name: 'Neon Lime', hex: '#CCFF00', role: 'High-Impact Focus Beacon', swatchClass: 'fd-token-swatch-lime' },
  ];

  return (
    <section id="design-system" className="x-frame-drop-design-system-section-1">
      <div className="x-frame-drop-design-system-div-2">
        
        {/* Section Header */}
        <div className="x-frame-drop-design-system-div-3">
          <span className="x-frame-drop-design-system-span-4">
            <span className="x-frame-drop-design-system-span-5" />
            TOKEN HARMONY &amp; PALETTES
          </span>
          <h2 className="x-frame-drop-design-system-h2-6">
            Liquid Glassmorphism &amp; Theme Duality
          </h2>
          <p className="x-frame-drop-design-system-p-7">
            Frame Drop brings Qubtic’s signature design tokens to Framer. Seamlessly navigate between Obsidian Dark (`#0A0D0C`) and Crystal Light palettes with calibrated elevation, translucent glass borders, and curated typography.
          </p>
        </div>

        <div className="x-frame-drop-design-system-div-8">
          
          {/* Left Column: Color Palette & Font Pickers (Span 5) */}
          <div className="x-frame-drop-design-system-div-9">
            
            {/* Color Swatch Card */}
            <div className="x-frame-drop-design-system-div-10">
              <div className="x-frame-drop-design-system-div-11">
                <Droplet className="x-frame-drop-design-system-droplet-12" />
                <h3 className="x-frame-drop-design-system-h3-13">
                  Calibrated Token Palette
                </h3>
              </div>

              <div className="x-frame-drop-design-system-div-14">
                {colorTokens.map((token) => (
                  <div
                    key={token.name}
                    className="x-frame-drop-design-system-div-15"
                  >
                    <div className="x-frame-drop-design-system-div-16">
                      <span
                        className={cn('fd-token-swatch', token.swatchClass)}
                      />
                      <span className="x-frame-drop-design-system-span-17">
                        {token.hex}
                      </span>
                    </div>
                    <span className="x-frame-drop-design-system-span-18">{token.name}</span>
                    <span className="x-frame-drop-design-system-span-19">{token.role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Font Pairings Picker */}
            <div className="x-frame-drop-design-system-div-10">
              <div className="x-frame-drop-design-system-div-20">
                <Type className="x-frame-drop-design-system-droplet-12" />
                <h3 className="x-frame-drop-design-system-h3-13">
                  Curated Typography Suite (13 Presets)
                </h3>
              </div>
              <p className="x-frame-drop-design-system-p-21">
                Preview 6 flagship pairings from Frame Drop’s 13 native typography presets (including Inter, Plus Jakarta Sans, Outfit, DM Sans, Syne, and Cinzel).
              </p>

              <div className="x-frame-drop-design-system-div-22">
                {fonts.map((f) => (
                  <button
                    key={f.name}
                    onClick={() => setSelectedFont(f.name)}
                    className={cn(
                      'x-frame-drop-design-system-button-23',
                      selectedFont === f.name
                        ? 'x-frame-drop-design-system-button-24'
                        : 'x-frame-drop-design-system-button-25'
                    )}
                  >
                    <div>
                      <div className="x-frame-drop-design-system-div-26">
                        <span className="x-frame-drop-design-system-span-27">{f.name}</span>
                        <span
                          className={cn(
                            'x-frame-drop-design-system-span-28',
                            selectedFont === f.name
                              ? 'x-frame-drop-design-system-span-29'
                              : 'x-frame-drop-design-system-span-30'
                          )}
                        >
                          {f.tag}
                        </span>
                      </div>
                      <p
                        className={cn(
                          'x-frame-drop-design-system-p-31',
                          selectedFont === f.name ? 'x-frame-drop-design-system-p-32' : 'x-frame-drop-design-system-p-33'
                        )}
                      >
                        {f.sample}
                      </p>
                    </div>
                    {selectedFont === f.name && (
                      <Check className="x-frame-drop-design-system-check-34" />
                    )}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Live Interactive Dual-Theme Canvas Sandbox (Span 7) */}
          <div className="x-frame-drop-design-system-div-35">
            <div className="x-frame-drop-design-system-div-36">
              
              {/* Controls Bar */}
              <div className="x-frame-drop-design-system-div-37">
                <div>
                  <h3 className="x-frame-drop-design-system-h3-13">
                    Interactive Theme Sandbox
                  </h3>
                  <span className="x-frame-drop-design-system-span-38">
                    Active Font: <span className="x-frame-drop-design-system-span-39">{selectedFont}</span>
                  </span>
                </div>

                <div className="x-frame-drop-design-system-div-40">
                  <button
                    onClick={() => setActiveTheme('obsidian')}
                    className={cn(
                      'x-frame-drop-design-system-button-41',
                      activeTheme === 'obsidian'
                        ? 'x-frame-drop-design-system-button-42'
                        : 'x-frame-drop-design-system-button-43'
                    )}
                  >
                    <Moon className="x-frame-drop-design-system-moon-44" />
                    Obsidian Dark
                  </button>
                  <button
                    onClick={() => setActiveTheme('crystal')}
                    className={cn(
                      'x-frame-drop-design-system-button-41',
                      activeTheme === 'crystal'
                        ? 'x-frame-drop-design-system-button-45'
                        : 'x-frame-drop-design-system-button-43'
                    )}
                  >
                    <Sun className="x-frame-drop-design-system-sun-46" />
                    Crystal Light
                  </button>
                </div>
              </div>

              {/* The Live Component Card */}
              <div
                className={cn(
                  'x-frame-drop-design-system-div-47',
                  activeTheme === 'obsidian'
                    ? 'x-frame-drop-design-system-div-48'
                    : 'x-frame-drop-design-system-div-49'
                )}
              >
                {/* Ambient Internal Glow */}
                <div
                  className={cn(
                    'x-frame-drop-design-system-div-50',
                    activeTheme === 'obsidian'
                      ? 'x-frame-drop-design-system-div-51'
                      : 'x-frame-drop-design-system-div-52'
                  )}
                />

                {/* Subtitle Eyebrow */}
                <div className="x-frame-drop-design-system-div-20">
                  <span className="x-frame-drop-design-system-span-5" />
                  <span className="x-frame-drop-design-system-span-53">
                    Live Component Drop
                  </span>
                </div>

                {/* Dynamic Title */}
                <h4 className="x-frame-drop-design-system-h4-54">
                  Engineered with Liquid Precision.
                </h4>

                <p className="x-frame-drop-design-system-p-55">
                  Every micro-interaction, drop shadow, and translucent border is mathematically calibrated to reflect optical refraction across all modern displays.
                </p>

                {/* Mockup Metric Bento Row Inside Live Card */}
                <div className="x-frame-drop-design-system-div-56">
                  <div
                    className={cn(
                      'x-frame-drop-design-system-div-57',
                      activeTheme === 'obsidian'
                        ? 'x-frame-drop-design-system-div-58'
                        : 'x-frame-drop-design-system-div-59'
                    )}
                  >
                    <span className="x-frame-drop-design-system-span-60">4.8:1</span>
                    <span className="x-frame-drop-design-system-span-61">Contrast Score</span>
                  </div>
                  <div
                    className={cn(
                      'x-frame-drop-design-system-div-57',
                      activeTheme === 'obsidian'
                        ? 'x-frame-drop-design-system-div-58'
                        : 'x-frame-drop-design-system-div-59'
                    )}
                  >
                    <span className="x-frame-drop-design-system-span-62">
                      0ms
                    </span>
                    <span className="x-frame-drop-design-system-span-61">Overhead Latency</span>
                  </div>
                  <div
                    className={cn(
                      'x-frame-drop-design-system-div-63',
                      activeTheme === 'obsidian'
                        ? 'x-frame-drop-design-system-div-58'
                        : 'x-frame-drop-design-system-div-59'
                    )}
                  >
                    <span className="x-frame-drop-design-system-span-60">100%</span>
                    <span className="x-frame-drop-design-system-span-61">React Native</span>
                  </div>
                </div>

                {/* Mock CTA Buttons */}
                <div className="x-frame-drop-design-system-div-64">
                  <span
                    className={cn(
                      'x-frame-drop-design-system-span-65',
                      activeTheme === 'obsidian'
                        ? 'x-frame-drop-design-system-span-66'
                        : 'x-frame-drop-design-system-span-67'
                    )}
                  >
                    Primary Action
                  </span>
                  <span
                    className={cn(
                      'x-frame-drop-design-system-span-68',
                      activeTheme === 'obsidian'
                        ? 'x-frame-drop-design-system-span-69'
                        : 'x-frame-drop-design-system-span-70'
                    )}
                  >
                    Secondary Button
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
