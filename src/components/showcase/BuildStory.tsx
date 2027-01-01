'use client';
import './BuildStory.css';
import * as React from 'react';
import { useInView, useMotionValueEvent, useScroll } from 'framer-motion';
import { BuildCrew } from './BuildCrew';

const stages = [
  { title: 'We plan it', text: 'We learn what you sell and who buys it, then sketch every page before any code is written.' },
  { title: 'We design the pages', text: 'Your colours, words and photos go in, so you can see the site and ask for changes.' },
  { title: 'We build it', text: 'We write the code, or set up WordPress, Shopify, Wix, Webflow or Framer for you.' },
  { title: 'We put it online', text: 'Your site goes live on your own address and fits phones, tablets and computers.' },
  { title: 'We help people find it', text: 'SEO and marketing bring visitors in, and we keep improving what they see.' },
];

const code = ['<Hero title="Fresh coffee, daily">', '  <Button>Order online</Button>', '</Hero>', '<Products items={menu} />', '<Checkout secure />'];

/** A sample website that assembles itself as the visitor scrolls. */
export function BuildStory() {
  const ref = React.useRef<HTMLElement>(null);
  const [stage, setStage] = React.useState(0);
  // True while the story fills the screen, so the guide robot can make room on phones.
  const inView = useInView(ref, { margin: '-50% 0px -50% 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (value) => setStage(Math.min(stages.length - 1, Math.floor(value * stages.length))));

  const jump = (index: number) => {
    const section = ref.current;
    if (!section) return;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY + travel * ((index + 0.5) / stages.length), behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="bs" aria-labelledby="bs-title" data-step={stage} data-inview={inView}>
      <div className="bs-pin">
        <div className="bs-copy">
          <h2 id="bs-title" className="bs-title">Watch your website come together</h2>
          <ol className="bs-steps">
            {stages.map((item, index) => (
              <li key={item.title} className={index === stage ? 'is-on' : index < stage ? 'is-done' : ''}>
                <button type="button" onClick={() => jump(index)} aria-current={index === stage ? 'step' : undefined}>
                  <span className="bs-dot" />
                  {item.title}
                </button>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
          <div className="bs-progress" aria-hidden="true"><i /></div>
        </div>

        <div className="bs-stage" data-stage={stage} aria-hidden="true">
          <div className="bs-browser">
            <div className="bs-bar"><i /><i /><i /><span>{stage >= 3 ? '🔒 yourbusiness.com' : 'draft preview'}</span><b>Live</b></div>
            <div className="bs-site">
              <div className="bs-nav bs-block"><em>Your Business</em><u /><u /><u /></div>
              <div className="bs-hero bs-block">
                <div><strong>Fresh coffee, daily</strong><small>Roasted nearby, ready when you are.</small><span>Order online</span></div>
                <div className="bs-art"><i /><i /><i /></div>
              </div>
              <div className="bs-cards">
                {['Beans', 'Drinks', 'Gifts'].map((name) => (<div key={name} className="bs-card bs-block"><i /><span>{name}</span></div>))}
              </div>
            </div>
          </div>
          <pre className="bs-code">{code.map((line) => (<code key={line}>{line}</code>))}</pre>
          <div className="bs-phone"><i /><strong>Fresh coffee, daily</strong><span /><u /><u /></div>
          <div className="bs-search">
            <div className="bs-query">coffee near me</div>
            <div className="bs-result is-you"><b>Your Business</b><small>yourbusiness.com</small></div>
            <div className="bs-result" /><div className="bs-result" />
            <svg viewBox="0 0 200 60">
              <defs>
                <linearGradient id="bs-line" x1="0" x2="1"><stop offset="0" stopColor="#164e33" /><stop offset="0.6" stopColor="#2f9e68" /><stop offset="1" stopColor="#2f9e68" /></linearGradient>
                <linearGradient id="bs-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2f9e68" stopOpacity="0.28" /><stop offset="1" stopColor="#2f9e68" stopOpacity="0" /></linearGradient>
              </defs>
              <path className="bs-area" d="M4 54 C40 50 60 44 90 38 S150 22 196 6 V60 H4 Z" />
              <path d="M4 54 C40 50 60 44 90 38 S150 22 196 6" />
              <circle className="bs-peak" cx="195" cy="7" r="5" />
            </svg>
          </div>
          <BuildCrew stage={stage} />
        </div>
      </div>
    </section>
  );
}
