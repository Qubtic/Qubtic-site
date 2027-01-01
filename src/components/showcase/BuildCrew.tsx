import './BuildCrew.css';
import { LiveQubi } from '@/components/experience/LiveQubi';

/** Who is working at each step, and what they are doing. */
const jobs = [
  { agent: 'Planning agent', task: 'Sketching your pages' },
  { agent: 'Design agent', task: 'Adding colours and photos' },
  { agent: 'Code agent', task: 'Writing and testing code' },
  { agent: 'Launch agent', task: 'Putting your site online' },
  { agent: 'Growth agent', task: 'Helping people find you' },
];

/** What the lead robot holds, one tool for each step, drawn around the hand at 0, 0. */
function Tools() {
  return (
    <>
      <g className="bc-tool bc-tool-0">
        <path d="M-4 6 L14 -24 L22 -19 L4 11 L-5 14 Z" fill="#e8c48a" />
        <path d="M-5 14 L-4 6 L4 11 Z" fill="#0b1f16" />
      </g>
      <g className="bc-tool bc-tool-1">
        <path d="M0 4 V-16 H14 V-22" fill="none" stroke="#a9cbb8" strokeWidth="4" strokeLinecap="round" />
        <rect x="0" y="-34" width="30" height="13" rx="5" fill="#2c7a52" />
      </g>
      <g className="bc-tool bc-tool-2">
        <path d="M0 6 L12 -20" stroke="#e8c48a" strokeWidth="5" strokeLinecap="round" />
        <rect x="2" y="-32" width="24" height="12" rx="3" fill="#a9cbb8" transform="rotate(24 14 -26)" />
      </g>
      <g className="bc-tool bc-tool-3">
        <path d="M8 -38 C18 -30 18 -14 14 -6 H2 C-2 -14 -2 -30 8 -38 Z" fill="#f4efe6" />
        <circle cx="8" cy="-23" r="4" fill="#2c7a52" />
        <path d="M2 -12 L-5 -2 L3 -6 Z M14 -12 L21 -2 L13 -6 Z" fill="#e8c48a" />
        <path className="bc-flame" d="M4 -5 L8 10 L12 -5 Z" fill="#ff9a2e" />
      </g>
      <g className="bc-tool bc-tool-4">
        {/* A megaphone: handle in the hand, cone, wide rim and sound. */}
        <path d="M2 -6 L0 7" stroke="#0c3823" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="-9" y="-16" width="10" height="12" rx="3" fill="#e8c48a" />
        <path d="M0 -17 L20 -27 V7 L0 -3 Z" fill="#164e33" />
        <rect x="19" y="-29" width="6" height="38" rx="3" fill="#2c7a52" />
        <path className="bc-shout" d="M31 -18 q6 8 0 16 M38 -24 q11 14 0 28" fill="none" stroke="#6fbf8f" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </>
  );
}

/** How far right each robot stands at each step, matching BuildCrew.css. */
const leadSpots = [-6, 70, 5, -6, 24];
const helperSpots = [87, -5, 84, 46, 84];

/** The robot team that builds the sample website while the visitor scrolls. */
export function BuildCrew({ stage }: { stage: number }) {
  return (
    <div className="bc" data-stage={stage}>
      <div className="bc-job" key={stage}>
        <span className="bc-ping" />
        <p><b>{jobs[stage].agent}</b><small>{jobs[stage].task}</small></p>
        <span className="bc-dots"><i /><i /><i /></span>
      </div>

      <LiveQubi className="bc-bot bc-lead" pose="hold" at={stage} across={leadSpots} skipTab>
        <svg viewBox="0 0 400 400">
        <g transform="translate(375 208) scale(3)">
          <g className="bc-arm"><Tools /></g>
        </g>
        </svg>
      </LiveQubi>

      {/* The helper carries the next block over. */}
      <LiveQubi className="bc-bot bc-helper" pose="carry" at={stage} across={helperSpots} skipTab>
        <svg viewBox="0 0 400 400">
        <g transform="translate(182 150) scale(2.6)">
          <g className="bc-crate">
            <path d="M0 26 L24 36 L0 46 L-24 36 Z" fill="#e8c48a" />
            <path d="M-24 36 L0 46 V62 L-24 52 Z" fill="#164e33" />
            <path d="M24 36 L0 46 V62 L24 52 Z" fill="#2c7a52" />
          </g>
        </g>
        </svg>
      </LiveQubi>

      <div className="bc-sparks"><i /><i /><i /><i /><i /><i /></div>
    </div>
  );
}
