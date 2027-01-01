'use client';
import './WhatWeBuild.css';
import * as React from 'react';
import Link from 'next/link';
import { useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const platforms = [
  { name: 'React', sample: 'Book a table' },
  { name: 'WordPress', sample: 'Stories from our kitchen' },
  { name: 'Shopify', sample: 'Shop new arrivals' },
  { name: 'Wix', sample: 'Pick your time' },
  { name: 'Webflow', sample: 'Meet the studio' },
  { name: 'Framer', sample: 'Launching soon' },
];

/** The three things Qubtic offers, each with a small working picture of it. */
export function WhatWeBuild() {
  const ref = React.useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });
  const [platform, setPlatform] = React.useState(0);
  const [run, setRun] = React.useState(0);

  return (
    <section id="what-we-build" className="ww" aria-labelledby="ww-title">
      <div className="ww-inner">
        <h2 id="ww-title" className="ww-title">Websites first. SaaS products and AI when you need more.</h2>
        <div ref={ref} className={`ww-grid ${seen ? 'is-seen' : ''}`}>
          <article className="ww-panel ww-web">
            <h3>Websites and online stores</h3>
            <p>Custom built, or on the platform you already know. Pick one to see it change.</p>
            <div className="ww-chips" role="group" aria-label="Website platforms">
              {platforms.map((item, i) => (
                <button key={item.name} type="button" aria-pressed={i === platform} onClick={() => setPlatform(i)}>{item.name}</button>
              ))}
            </div>
            <div className="ww-site" data-layout={platform % 3} data-platform={platform} aria-hidden="true">
              <div className="ww-site-bar"><i /><i /><i /><span>{platforms[platform].name} website</span></div>
              <div className="ww-site-body"><b><strong key={platform}>{platforms[platform].sample}</strong><em /></b><b /><b /><b /><b /></div>
            </div>
            <Link href="/services#websites-and-cms">See website services <ArrowUpRight size={16} /></Link>
          </article>

          <article className="ww-panel ww-saas">
            <h3>SaaS products</h3>
            <p>Accounts, payments and dashboards for software you sell by subscription.</p>
            <div className="ww-dash" aria-hidden="true">
              <div className="ww-ring" />
              <div className="ww-bars">{[1, 2, 3, 4, 5, 6, 7].map((bar) => (<i key={bar} />))}</div>
            </div>
            <Link href="/services/web-app-development">See web app development <ArrowUpRight size={16} /></Link>
          </article>

          <article className="ww-panel ww-ai">
            <h3>AI solutions</h3>
            <p>Chatbots that answer from your content, AI agents, MCP connections and automations.</p>
            <div key={run} className="ww-chat" aria-hidden="true">
              <span className="q">Do you deliver on Fridays?</span>
              <span className="a">Yes. Order before noon and it arrives the same day.</span>
              <span className="q">Great, book one for me.</span>
              <span className="a">Done. I have sent you the details.</span>
            </div>
            <div className="ww-row">
              <Link href="/services/ai-integration">See AI integration <ArrowUpRight size={16} /></Link>
              <button type="button" onClick={() => setRun(run + 1)}>Replay chat</button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
