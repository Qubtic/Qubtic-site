'use client';
import './BuildStory.css';
import * as React from 'react';
import { useInView, useMotionValueEvent, useScroll } from 'framer-motion';
import { BuildCrew, useBuildScript } from './BuildCrew';

const stages = [
  { title: 'We plan it', text: 'We start with your idea: what you sell and who buys it. Then we sketch every page.' },
  { title: 'We design the pages', text: 'Your colours, words and photos go in, so you can see the site and ask for changes.' },
  { title: 'We build it', text: 'We write the code, or set up WordPress, Shopify, Wix, Webflow or Framer for you.' },
  { title: 'We put it online', text: 'Your site goes live on your own address and fits phones, tablets and computers.' },
  { title: 'We help people find it', text: 'SEO and marketing bring visitors in, and we keep improving what they see.' },
];

const code = ['<Hero title="Fresh coffee, daily">', '  <Button>Order online</Button>', '</Hero>', '<Products items={menu} />', '<Checkout secure />'];

/** The moving pictures on the sample shop: coffee beans, a steaming drink and a gift. */
const shelf = [
  { name: 'Beans', art: (
    <>
      <g className="bs-bean"><ellipse cx="38" cy="30" rx="11" ry="15" fill="#0c3823" /><path d="M38 17 q-7 13 0 26" fill="none" stroke="#e8c48a" strokeWidth="2.5" /></g>
      <g className="bs-bean bs-bean-2"><ellipse cx="62" cy="34" rx="10" ry="13" fill="#164e33" /><path d="M62 23 q7 11 0 22" fill="none" stroke="#e8c48a" strokeWidth="2.5" /></g>
    </>
  ) },
  { name: 'Drinks', art: (
    <>
      <path d="M34 26 H62 V40 Q62 52 48 52 Q34 52 34 40 Z" fill="#0c3823" />
      <path d="M62 30 q11 0 9 8 q-2 6 -10 5" fill="none" stroke="#0c3823" strokeWidth="4" />
      <path className="bs-steam" d="M42 20 q-5 -6 0 -12" /><path className="bs-steam bs-steam-2" d="M54 20 q-5 -6 0 -12" />
    </>
  ) },
  { name: 'Gifts', art: (
    <>
      <rect x="33" y="27" width="34" height="25" rx="3" fill="#0c3823" />
      <path d="M50 27 V52" stroke="#f4efe6" strokeWidth="5" />
      <g className="bs-lid"><rect x="29" y="19" width="42" height="9" rx="3" fill="#164e33" /><path d="M50 19 q-16 -14 -10 -1 M50 19 q16 -14 10 -1" fill="none" stroke="#f4efe6" strokeWidth="3" /></g>
    </>
  ) },
];

/** A sample website that assembles itself as the visitor scrolls. */
export function BuildStory() {
  const ref = React.useRef<HTMLElement>(null);
  const [stage, setStage] = React.useState(0);
  // True while the story fills the screen, so the guide robot can make room on phones.
  const inView = useInView(ref, { margin: '-50% 0px -50% 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (value) => setStage(Math.min(stages.length - 1, Math.floor(value * stages.length))));

  const work = useBuildScript(stage, inView);

  const jump = (index: number) => {
    const section = ref.current;
    if (!section) return;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY + travel * ((index + 0.5) / stages.length), behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="bs" aria-labelledby="bs-title" data-step={stage} data-inview={inView} data-review={work.reviewing}>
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

        <div className="bs-stage" data-stage={stage} data-n={work.made} aria-hidden="true">
          <div className="bs-browser">
            <div className="bs-bar"><i /><i /><i /><span>{stage > 3 || (stage === 3 && work.made > 0) ? '🔒 yourbusiness.com' : 'draft preview'}</span><b>Live</b><em className="bs-publish" /></div>
            <div className="bs-site">
              <div className="bs-nav bs-block"><em>Your Business</em><u /><u /><u /></div>
              <div className="bs-hero bs-block">
                <div><strong><span className="bs-type"><span>Fresh coffee, daily</span></span></strong><small><span className="bs-type bs-type-2"><span>Roasted nearby, ready when you are.</span></span></small><span className="bs-order">Order online</span></div>
                <div className="bs-art">
                  <i /><i /><i />
                  <svg className="bs-cup" viewBox="0 0 100 100">
                    <path className="bs-steam" d="M40 36 q-8 -10 0 -20" /><path className="bs-steam bs-steam-2" d="M52 34 q-8 -10 0 -20" /><path className="bs-steam bs-steam-3" d="M64 36 q-8 -10 0 -20" />
                    <path d="M28 44 H74 V62 Q74 84 51 84 Q28 84 28 62 Z" fill="#f4efe6" />
                    <path d="M74 50 q16 0 13 13 q-3 9 -15 8" fill="none" stroke="#f4efe6" strokeWidth="6" />
                    <path d="M33 49 H69" stroke="#0c3823" strokeWidth="5" strokeLinecap="round" />
                    <ellipse cx="51" cy="90" rx="34" ry="5" fill="#a9cbb8" />
                  </svg>
                </div>
              </div>
              <div className="bs-cards">
                {shelf.map(({ name, art }) => (<div key={name} className="bs-card bs-block"><i><svg viewBox="0 0 100 60">{art}</svg></i><span>{name}</span></div>))}
              </div>
            </div>
          </div>
          <pre className="bs-code">{code.map((line) => (<code key={line}>{line}</code>))}</pre>
          {/* The same shop, as it looks on a phone. */}
          <div className="bs-phone">
            <div className="bp-screen">
              <div className="bp-top"><b>Your Business</b><i /></div>
              <div className="bp-hero">
                <svg viewBox="0 0 100 70">
                  <circle cx="50" cy="36" r="30" fill="#e8c48a" />
                  <path className="bs-steam" d="M42 26 q-6 -8 0 -16" /><path className="bs-steam bs-steam-2" d="M56 26 q-6 -8 0 -16" />
                  <path d="M32 32 H66 V44 Q66 60 49 60 Q32 60 32 44 Z" fill="#f4efe6" />
                  <path d="M66 36 q12 0 10 10 q-2 7 -11 6" fill="none" stroke="#f4efe6" strokeWidth="5" />
                </svg>
                <strong>Fresh coffee, daily</strong>
                <span>Order online</span>
              </div>
              {shelf.slice(0, 2).map(({ name, art }) => (<div key={name} className="bp-item"><svg viewBox="0 0 100 60">{art}</svg><span>{name}<u /></span><em>+</em></div>))}
              <div className="bp-home" />
            </div>
          </div>
          <div className="bs-search">
            <div className="bs-query"><span className="bs-type"><span>coffee near me</span></span></div>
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
          <BuildCrew stage={stage} playing={inView} work={work} />
        </div>
      </div>
    </section>
  );
}
