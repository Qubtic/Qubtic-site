'use client';
import './ServiceJourney.css';

import * as React from 'react';
import { useInView } from 'framer-motion';
import { LiveQubi } from '@/components/experience/LiveQubi';
import type { Pose } from '@/components/experience/qubiScene';
import { JourneyScene } from './JourneyScene';

const poses: Pose[] = ['wave', 'think', 'point', 'cheer'];
/** How far right the robot stands at each step, matching ServiceJourney.css. */
const spots = [70, 4, 72, 8];

interface Step {
  title: string;
  description: string;
}

function JourneyStep({ step, index, active, onSeen }: { step: Step; index: number; active: number; onSeen: (index: number) => void }) {
  const ref = React.useRef<HTMLLIElement>(null);
  // A step takes over when it crosses the middle of the screen.
  const middle = useInView(ref, { margin: '-55% 0px -44% 0px' });

  React.useEffect(() => {
    if (middle) onSeen(index);
  }, [middle, index, onSeen]);

  return (
    <li ref={ref} className={`sj-step ${index === active ? 'is-active' : ''} ${index < active ? 'is-done' : ''}`}>
      <span className="sj-num" aria-hidden="true">{index + 1}</span>
      <div className="sj-card">
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
    </li>
  );
}

/** The road a project takes, with Qubi flying along as you scroll. */
export default function ServiceJourney({ title, steps }: { title: string; steps: Step[] }) {
  const [active, setActive] = React.useState(0);
  const section = React.useRef<HTMLElement>(null);
  const inView = useInView(section, { margin: '-50% 0px -50% 0px' });
  const shown = Math.min(active, poses.length - 1);

  return (
    <section ref={section} id="journey" className="sj" data-inview={inView} aria-label={`Your ${title} journey`}>
      <h2 className="sj-title">Your journey, step by step</h2>
      <div className="sj-grid">
        <div className="sj-stage">
          <div className="sj-box">
            <JourneyScene step={shown} />
            <LiveQubi pose={poses[shown]} at={shown} across={spots} className={`sj-qubi sj-qubi-${shown}`} />
          </div>
          <p className="sj-now" aria-live="polite">Step {active + 1} of {steps.length}: {steps[active]?.title}</p>
        </div>
        <ol className="sj-steps">
          {steps.map((step, index) => <JourneyStep key={step.title} step={step} index={index} active={active} onSeen={setActive} />)}
        </ol>
      </div>
    </section>
  );
}
