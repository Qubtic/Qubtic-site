'use client';

import * as React from 'react';
import { Pause, Play } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';
import { QubiFace } from './QubiFace';
import { ServiceScene } from './ServiceScene';

const STEP_MS = 5000;

const steps = [
  { title: 'Discover', line: 'We map your goals, users and constraints before drawing anything.' },
  { title: 'Design', line: 'Flows and screens become a clickable prototype you can react to.' },
  { title: 'Build', line: 'We engineer it in small slices, so you see progress as it happens.' },
  { title: 'Launch', line: 'We test, deploy and watch the first real visitors closely.' },
  { title: 'Grow', line: 'We read the numbers together and improve what matters.' },
];

const ink = '#164E33';
const lime = '#CCFF00';
const card = '#F6F3EA';
const sage = '#9DB8A8';

function Discover() {
  const notes = [
    [50, 80, lime], [190, 55, card], [330, 100, '#E8C48A'], [70, 300, '#E8C48A'], [310, 310, card], [200, 370, lime],
  ] as const;
  return (
    <>
      {notes.map(([x, y, color], i) => (
        <g key={i} className="scene-build" style={{ animationDelay: `${i * 0.25}s` }}>
          <path d={`M240 225L${x + 50} ${y + 35}`} stroke={card} strokeOpacity=".3" strokeDasharray="5 7" />
          <rect x={x} y={y} width="100" height="70" rx="12" fill={color} />
          <rect x={x + 14} y={y + 18} width="72" height="7" rx="3.5" fill={ink} />
          <rect x={x + 14} y={y + 34} width="50" height="7" rx="3.5" fill={ink} opacity=".5" />
        </g>
      ))}
      <g className="scene-search">
        <circle cx="240" cy="220" r="52" fill="#ffffff22" stroke="#fff" strokeWidth="9" />
        <path d="M278 258l40 40" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      </g>
    </>
  );
}

function Build() {
  const lines = [[0, 150], [24, 190], [48, 120], [48, 170], [24, 90], [0, 130], [24, 210], [24, 140]];
  return (
    <>
      <rect x="45" y="80" width="390" height="320" rx="18" fill="#06170F" stroke={card} strokeOpacity=".2" />
      <circle cx="72" cy="106" r="6" fill={lime} />
      <circle cx="92" cy="106" r="6" fill={sage} />
      {lines.map(([indent, width], i) => (
        <g key={i} className="scene-type" style={{ animationDelay: `${i * 0.35}s` }}>
          <rect x={75 + indent} y={140 + i * 30} width="34" height="10" rx="5" fill={lime} />
          <rect x={117 + indent} y={140 + i * 30} width={width} height="10" rx="5" fill={i % 3 ? sage : card} />
        </g>
      ))}
      <g className="scene-float">
        <rect x="340" y="300" width="110" height="110" rx="24" fill={card} />
        <path d="M382 335l-20 20 20 20M408 335l20 20-20 20" fill="none" stroke={ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Launch() {
  return (
    <>
      {[[60, 90], [110, 250], [390, 120], [420, 300], [330, 60], [80, 390]].map(([x, y], i) => (
        <rect key={i} className="scene-star" style={{ animationDelay: `${i * 0.3}s` }} x={x} y={y} width="8" height="8" fill={card} />
      ))}
      <g className="scene-rocket">
        <path d="M240 70c48 38 62 108 44 190h-88c-18-82-4-152 44-190z" fill={card} />
        <circle cx="240" cy="165" r="25" fill={ink} stroke={lime} strokeWidth="7" />
        <path d="M198 210l-42 62v34l48-30zM282 210l42 62v34l-48-30z" fill={lime} />
        <path className="scene-flame" d="M214 262h52l-26 82z" fill="#E8C48A" />
      </g>
      {[150, 195, 240, 285, 330].map((x, i) => (
        <circle key={x} className="scene-smoke" style={{ animationDelay: `${i * 0.2}s` }} cx={x} cy="410" r="30" fill={sage} />
      ))}
    </>
  );
}

function Grow() {
  const bars = [70, 105, 92, 150, 190, 255];
  return (
    <>
      <rect x="45" y="70" width="390" height="340" rx="18" fill={card} />
      <path d="M75 375h330M75 290h330M75 205h330" stroke={ink} strokeOpacity=".12" />
      {bars.map((height, i) => (
        <rect key={i} className="scene-rise" style={{ animationDelay: `${i * 0.15}s` }} x={85 + i * 53} y={375 - height} width="36" height={height} rx="9" fill={i === bars.length - 1 ? lime : ink} />
      ))}
      <path className="scene-draw" d="M95 280l55-42 52 14 54-60 52-34 62-64" fill="none" stroke="#E8A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '.9s' }} />
    </>
  );
}

function StepScene({ step }: { step: number }) {
  if (step === 1) return <ServiceScene index={1} />;
  const Scene = [Discover, Discover, Build, Launch, Grow][step];
  return (
    <svg key={step} viewBox="0 0 480 480" role="img" aria-label={`${steps[step].title} stage illustration`} className="absolute inset-0 h-full w-full">
      <Scene />
    </svg>
  );
}

/** A self-playing walkthrough that behaves like a short explainer video. */
export function ProcessSimulation() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [step, setStep] = React.useState(0);
  const [choice, setChoice] = React.useState<boolean | null>(null);
  const playing = choice ?? !reduceMotion;
  const running = playing && inView;

  return (
    <section className="px-3 py-3 sm:px-5 sm:py-5">
      <div ref={ref} className={`relative overflow-hidden rounded-[28px] bg-[#082417] px-5 py-14 text-white sm:rounded-[40px] sm:px-10 md:py-20 ${running ? '' : 'scene-paused'}`}>
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-2xl font-heading text-4xl font-semibold tracking-[-0.05em] sm:text-5xl md:text-6xl">
            Watch an idea ship.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/60">Five stages, from the first conversation to steady growth.</p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div className="relative aspect-square max-h-[540px] w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#164E33] to-[#0A2A1B] sm:aspect-[4/3]">
              <div className="absolute inset-x-0 bottom-24 top-2">
                <StepScene step={step} />
              </div>
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-[#06170F]/75 p-3 backdrop-blur-md">
                <button type="button" onClick={() => setChoice(!playing)} aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#CCFF00] text-[#082417]">
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <QubiFace className="h-9 w-9 shrink-0" />
                <p className="text-xs leading-5 text-white/85 sm:text-sm">{steps[step].line}</p>
              </div>
            </div>

            <ol className="flex flex-col justify-center gap-2">
              {steps.map((item, index) => {
                const active = index === step;
                return (
                  <li key={item.title}>
                    <button type="button" onClick={() => setStep(index)} aria-current={active ? 'step' : undefined} className={`w-full rounded-2xl border px-5 py-4 text-left transition-colors ${active ? 'border-white/25 bg-white/10' : 'border-transparent text-white/45 hover:text-white'}`}>
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs">0{index + 1}</span>
                        <span className="font-heading text-2xl font-semibold tracking-[-0.04em]">{item.title}</span>
                      </span>
                      <span className="mt-3 block h-1 overflow-hidden rounded-full bg-white/10">
                        {active && (
                          <span
                            key={step}
                            className="scene-progress block h-full origin-left bg-[#CCFF00]"
                            style={{ animationDuration: `${STEP_MS}ms` }}
                            onAnimationEnd={() => setStep((current) => (current + 1) % steps.length)}
                          />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
