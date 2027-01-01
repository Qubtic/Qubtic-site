'use client';
import './BuildCrew.css';
import * as React from 'react';
import { LiveQubi } from '@/components/experience/LiveQubi';

type Who = 'planner' | 'maker' | 'boss';
type Spot = [x: number, y: number];
type Action = { who: Who; think: string; doing: string; done: string; spot: Spot };

/**
 * The work, one move at a time. Each move adds one piece to the sample website,
 * so nothing shows up until a robot has made it.
 */
const script: Action[][] = [
  [
    { who: 'planner', think: 'Who buys this? People nearby.', doing: 'Drawing the menu bar', done: 'Your turn: the big message.', spot: [72, 8] },
    { who: 'maker', think: 'The main message goes on top.', doing: 'Sketching the banner', done: 'Now the products.', spot: [-7, 30] },
    { who: 'planner', think: 'Three things to sell, side by side.', doing: 'Sketching the product boxes', done: 'The plan is ready!', spot: [72, 64] },
  ],
  [
    { who: 'maker', think: 'Warm coffee colours will suit this.', doing: 'Painting the banner', done: 'How do the colours look?', spot: [73, 30] },
    { who: 'planner', think: 'A short headline: fresh coffee, daily.', doing: 'Writing the headline', done: 'Words are in.', spot: [-8, 36] },
    { who: 'maker', think: 'A hot cup and product pictures.', doing: 'Placing the pictures', done: 'Design is done!', spot: [-7, 68] },
  ],
  [
    { who: 'planner', think: 'The header and button come first.', doing: 'Writing the code', done: 'Header works.', spot: [20, 68] },
    { who: 'maker', think: 'The menu needs to load the drinks.', doing: 'Connecting the products', done: 'Products connected.', spot: [76, 40] },
    { who: 'planner', think: 'Can a customer pay safely?', doing: 'Testing the checkout', done: 'All tests passed!', spot: [20, 68] },
  ],
  [
    { who: 'maker', think: 'It needs its own web address.', doing: 'Connecting the address', done: 'Address is set.', spot: [66, 2] },
    { who: 'planner', think: 'Ready to go live?', doing: 'Publishing the site', done: 'We are live!', spot: [38, 6] },
    { who: 'maker', think: 'Most people will visit on a phone.', doing: 'Building the phone view', done: 'It fits the phone.', spot: [14, 62] },
  ],
  [
    { who: 'planner', think: 'What do people search for?', doing: 'Adding search words', done: 'Words added.', spot: [24, 66] },
    { who: 'maker', think: 'Now help the shop climb the results.', doing: 'Improving the ranking', done: 'Number one!', spot: [24, 38] },
    { who: 'boss', think: 'Let me check every page for the owner.', doing: 'Checking the work', done: 'Approved. Great work, team!', spot: [34, 26] },
  ],
];

const names: Record<Who, string> = { planner: 'Planner bot', maker: 'Maker bot', boss: 'Qubi, reviewing' };
const rest: Record<Who, Spot> = { planner: [-8, 4], maker: [80, 4], boss: [86, 66] };
// The celebration: one row along the bottom, with clear space between the three.
const party: Record<Who, Spot> = { planner: [-4, 74], maker: [81, 74], boss: [34, 68] };

// Every place a robot can fly to, so it knows which way to lean on the way there.
const places: Spot[] = [...Object.values(rest), ...Object.values(party), ...script.flat().map((action) => action.spot)];
const across = places.map(([x]) => x);
const placeOf = ([x, y]: Spot) => places.findIndex((place) => place[0] === x && place[1] === y);

/** Runs the moves of the current step: first the robot thinks, then it makes. */
export function useBuildScript(stage: number, playing: boolean) {
  const [turn, setTurn] = React.useState({ stage, move: 0, making: false });
  const now = turn.stage === stage ? turn : { stage, move: 0, making: false };
  const [still, setStill] = React.useState(false);
  const total = script[stage].length;

  React.useEffect(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);

  React.useEffect(() => {
    if (!playing || still || now.move >= total) return;
    const wait = now.making ? 1700 : 1500;
    const next = window.setTimeout(() => setTurn(now.making ? { stage, move: now.move + 1, making: false } : { stage, move: now.move, making: true }), wait);
    return () => window.clearTimeout(next);
  }, [playing, still, stage, total, now.move, now.making]);

  const move = still ? total : now.move;
  const making = !still && now.making;
  return {
    move,
    making,
    /** How many pieces of this step are on the website. */
    made: Math.min(total, move + (making ? 1 : 0)),
    finished: move >= total,
    /** The owner's final check is on screen. */
    reviewing: stage === script.length - 1 && move >= total - 1,
  };
}

/** The tools a robot can hold, one for each kind of job, drawn around the hand at 0, 0. */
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

/** The two robots that build the sample website, and the review at the end. */
export function BuildCrew({ stage, playing, work }: { stage: number; playing: boolean; work: ReturnType<typeof useBuildScript> }) {
  const { move, making, finished, reviewing } = work;
  const moves = script[stage];
  const current = finished ? undefined : moves[move];
  const victory = finished && stage === script.length - 1;

  return (
    <div className="bc" data-stage={stage}>
      {(['planner', 'maker', 'boss'] as const).map((who) => {
        if (who === 'boss' && !reviewing) return null;
        // A robot stays where it last worked until its next turn comes.
        const last = moves.slice(0, move + 1).filter((action) => action.who === who).pop();
        // The two builders step aside while the owner checks, and the owner joins the row at the end.
        const [x, y] = victory || (reviewing && who !== 'boss') ? party[who] : last?.spot ?? rest[who];
        const active = playing && current?.who === who;
        // The partner answers while the other one is making something.
        const said = !active && !finished && making === false && moves[move - 1]?.who === who ? moves[move - 1].done : '';
        const closing = finished && !victory && moves[moves.length - 1].who === who ? moves[moves.length - 1].done : '';
        const side = x < 30 ? 'is-left' : x > 55 ? 'is-right' : 'is-middle';

        return (
          <div key={who} className={`bc-unit bc-${who} ${side} ${y < 30 ? 'is-high' : ''} ${active ? 'is-active' : ''} ${finished ? 'is-happy' : ''}`} data-x={x} data-y={y}>
            {(active || said || closing) && (
              <p className="bc-say" key={`${stage}-${move}-${active ? (making ? 'make' : 'think') : 'said'}`}>
                <b>{names[who]}{active && <em>{making ? moves[move].doing : 'thinking'}<span><i /><i /><i /></span></em>}</b>
                {active ? moves[move].think : said || closing}
              </p>
            )}
            <LiveQubi className="bc-bot" pose={finished ? 'cheer' : active ? (making ? 'hold' : 'think') : 'wave'} at={placeOf([x, y])} across={across} skipTab>
              {active && making && (
                <svg viewBox="0 0 400 400">
                  <g transform="translate(375 208) scale(3)"><g className="bc-arm" data-tool={stage}><Tools /></g></g>
                </svg>
              )}
            </LiveQubi>
            {active && making && <div className="bc-sparks"><i /><i /><i /><i /><i /><i /></div>}
          </div>
        );
      })}

      {victory && (
        <>
          <div className="bc-stamp">✓ Approved. Great work, team!</div>
          <div className="bc-confetti">{Array.from({ length: 24 }, (_, index) => <i key={index} />)}</div>
        </>
      )}
    </div>
  );
}
