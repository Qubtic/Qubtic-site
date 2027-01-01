import './ServiceShowcase.css';
import { LiveQubi } from '@/components/experience/LiveQubi';
import type { Pose } from '@/components/experience/qubiScene';
import * as React from 'react';

const cream = '#F6F3EA';
const ink = '#0C3823';
const green = '#2C7A52';
const lime = '#CCFF00';
const sand = '#E8C48A';
const sage = '#A9CBB8';
const night = '#06170F';

/** A rounded label that floats in the scene. */
function Chip({ x, y, w, text, fill = cream, delay }: { x: number; y: number; w: number; text: string; fill?: string; delay: number }) {
  return (
    <g className={`hs-pop hs-d${delay}`}>
      <g className={`hs-hover hs-d${(delay % 4) + 1}`}>
        <rect x={x} y={y} width={w} height="32" rx="16" fill={fill} />
        <text x={x + w / 2} y={y + 21} textAnchor="middle" className="hs-text" fill={ink}>{text}</text>
      </g>
    </g>
  );
}

/** A line with light running along it. */
function Flow({ d, color = lime }: { d: string; color?: string }) {
  return (
    <>
      <path d={d} fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="3" />
      <path className="hs-flow" d={d} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" pathLength={100} />
    </>
  );
}

function Websites() {
  return (
    <>
      <g className="hs-pop">
        <rect x="70" y="92" width="340" height="270" rx="18" fill={cream} />
        <circle cx="92" cy="113" r="5" fill={ink} />
        <circle cx="108" cy="113" r="5" fill={sand} />
        <circle cx="124" cy="113" r="5" fill={sage} />
        <rect x="148" y="105" width="190" height="16" rx="8" fill="#fff" />
      </g>
      <g className="hs-drop hs-d1">
        <rect x="88" y="136" width="304" height="104" rx="14" fill={ink} />
        <rect x="106" y="156" width="130" height="14" rx="7" fill={cream} />
        <rect x="106" y="178" width="100" height="14" rx="7" fill={cream} />
        <rect x="106" y="204" width="78" height="22" rx="11" fill={lime} />
        <circle className="hs-blink" cx="336" cy="186" r="34" fill={sand} />
        <circle cx="306" cy="208" r="17" fill="#6FBF8F" />
        <circle cx="368" cy="212" r="10" fill={lime} />
      </g>
      {[88, 192, 296].map((x, i) => (
        <g key={x} className={`hs-drop hs-d${i + 3}`}>
          <rect x={x} y="254" width="96" height="90" rx="12" fill="#fff" />
          <rect x={x + 10} y="264" width="76" height="40" rx="8" fill={[sand, sage, sand][i]} />
          <rect x={x + 10} y="314" width="60" height="8" rx="4" fill={sage} />
          <rect x={x + 10} y="328" width="40" height="8" rx="4" fill={sage} />
        </g>
      ))}
      <circle className="hs-ripple" cx="146" cy="215" r="20" fill="none" stroke={lime} strokeWidth="4" />
      <g className="hs-cursor">
        <path d="M0 0l0 26 7-7 6 13 6-3-6-12 10-1z" fill="#fff" stroke={night} strokeWidth="2" strokeLinejoin="round" />
      </g>
      <Chip x={24} y={62} w={112} text="WordPress" delay={2} />
      <Chip x={182} y={40} w={92} text="Shopify" fill={lime} delay={3} />
      <Chip x={330} y={58} w={68} text="Wix" delay={4} />
      <Chip x={14} y={296} w={96} text="Webflow" fill={sage} delay={5} />
      <Chip x={148} y={382} w={90} text="Framer" delay={6} />
      <Chip x={262} y={392} w={78} text="React" fill={sand} delay={7} />
    </>
  );
}

function Apps() {
  return (
    <>
      <g className="hs-pop">
        <rect x="64" y="96" width="290" height="194" rx="16" fill={night} />
        <rect x="74" y="106" width="270" height="174" rx="9" fill={cream} />
        <path d="M44 290h330l14 20a8 8 0 0 1 -7 12H37a8 8 0 0 1 -7 -12z" fill="#DFE4DE" />
        <rect x="86" y="118" width="46" height="150" rx="8" fill={ink} />
        {[132, 152, 172].map((y) => (<rect key={y} x="95" y={y} width="28" height="7" rx="3.5" fill={sage} />))}
      </g>
      {[42, 70, 54, 96, 120].map((h, i) => (
        <rect key={h} className={`hs-grow hs-d${i + 1}`} x={146 + i * 38} y={266 - h} width="26" height={h} rx="7" fill={i === 4 ? sand : i % 2 ? green : ink} />
      ))}
      <path className="hs-draw hs-d4" d="M150 200 L196 178 L232 190 L272 148 L328 128" fill="none" stroke={sand} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={100} />
      <g className="hs-slide hs-d3">
        <g className="hs-hover hs-d2">
          <rect x="336" y="170" width="106" height="210" rx="22" fill={night} />
          <rect x="343" y="177" width="92" height="196" rx="17" fill={cream} />
          <rect x="371" y="183" width="36" height="8" rx="4" fill={night} />
          <rect x="355" y="202" width="68" height="56" rx="10" fill={ink} />
          <circle className="hs-blink" cx="389" cy="230" r="14" fill={lime} />
          {[270, 296, 322].map((y, i) => (<rect key={y} className={`hs-slide hs-d${i + 4}`} x="355" y={y} width="68" height="18" rx="7" fill={[sage, sand, sage][i]} />))}
          <rect x="355" y="348" width="68" height="16" rx="8" fill={green} />
        </g>
      </g>
      <Flow d="M 60 340 C 130 430, 270 430, 336 350" />
      <g>
        <path d="M390.0 82.1 L391.4 70.5 L404.6 70.5 L406.0 82.1 L413.5 85.2 L422.7 78.0 L432.0 87.3 L424.8 96.5 L427.9 104.0 L439.5 105.4 L439.5 118.6 L427.9 120.0 L424.8 127.5 L432.0 136.7 L422.7 146.0 L413.5 138.8 L406.0 141.9 L404.6 153.5 L391.4 153.5 L390.0 141.9 L382.5 138.8 L373.3 146.0 L364.0 136.7 L371.2 127.5 L368.1 120.0 L356.5 118.6 L356.5 105.4 L368.1 104.0 L371.2 96.5 L364.0 87.3 L373.3 78.0 L382.5 85.2 Z" strokeLinejoin="round" stroke={sage} strokeWidth="3" fill={sage} opacity="0.85" />
        <circle cx="398" cy="112" r="13" fill={ink} />
      </g>
      <Chip x={40} y={52} w={102} text="Web app" delay={2} />
      <Chip x={176} y={40} w={118} text="Mobile app" fill={lime} delay={4} />
    </>
  );
}

function AiSystems() {
  const nodes = [
    { x: 76, y: 92, text: 'Chat', fill: cream },
    { x: 404, y: 92, text: 'CRM', fill: sand },
    { x: 50, y: 226, text: 'ERP', fill: sage },
    { x: 430, y: 226, text: 'MCP', fill: lime },
    { x: 100, y: 356, text: 'Email', fill: sand },
    { x: 380, y: 356, text: 'Flows', fill: cream },
  ];
  return (
    <>
      <circle className="hs-spin" cx="240" cy="226" r="106" fill="none" stroke={sage} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="6 12" />
      <circle className="hs-spin hs-back" cx="240" cy="226" r="136" fill="none" stroke={lime} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 14" strokeLinecap="round" />
      {nodes.map((node) => (<Flow key={node.text} d={`M240 226 Q ${(240 + node.x) / 2} ${node.y} ${node.x} ${node.y}`} />))}
      <circle className="hs-ripple" cx="240" cy="226" r="62" fill="none" stroke={lime} strokeWidth="3" />
      <circle className="hs-ripple hs-d6" cx="240" cy="226" r="62" fill="none" stroke={lime} strokeWidth="3" />
      <circle cx="240" cy="226" r="86" fill={night} fillOpacity="0.85" />
      {nodes.map((node, i) => (
        <g key={node.text} className={`hs-pop hs-d${i + 1}`}>
          <g className={`hs-hover hs-d${(i % 4) + 1}`}>
            <circle cx={node.x} cy={node.y} r="34" fill={node.fill} />
            <text x={node.x} y={node.y + 5} textAnchor="middle" className="hs-text" fill={ink}>{node.text}</text>
          </g>
        </g>
      ))}
      <g className="hs-drop hs-d6">
        <rect x="160" y="376" width="160" height="48" rx="24" fill={cream} />
        {[200, 224, 248].map((x, i) => (<circle key={x} className={`hs-type hs-d${i + 1}`} cx={x} cy="400" r="6" fill={green} />))}
        <path className="hs-draw hs-d7" d="M272 400l8 8 16-17" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={100} />
      </g>
    </>
  );
}

function Growth() {
  return (
    <>
      <g className="hs-pop">
        <rect x="48" y="86" width="296" height="292" rx="18" fill={cream} />
        <rect x="68" y="104" width="256" height="34" rx="17" fill="#fff" />
        <circle cx="87" cy="120" r="7" fill="none" stroke={ink} strokeWidth="3" />
        <path d="M92 126l6 6" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <rect className="hs-typing" x="108" y="116" width="120" height="9" rx="4.5" fill={ink} />
      </g>
      {[154, 208].map((y, i) => (
        <g key={y} className="hs-sink">
          <rect x="68" y={y + 2} width="256" height="44" rx="10" fill="#fff" />
          <rect x="82" y={y + 13} width={120 - i * 24} height="8" rx="4" fill={sage} />
          <rect x="82" y={y + 28} width={180 - i * 30} height="7" rx="3.5" fill="#DFE9E2" />
        </g>
      ))}
      <g className="hs-climb">
        <rect x="68" y="264" width="256" height="48" rx="12" fill="#DDF1E3" stroke={green} strokeWidth="2" />
        <circle cx="90" cy="288" r="11" fill={green} />
        <text x="110" y="286" className="hs-text" fill={ink}>Your business</text>
        <rect x="110" y="295" width="130" height="7" rx="3.5" fill={green} />
      </g>
      {[30, 46, 40, 66, 88, 112].map((h, i) => (
        <rect key={h} className={`hs-grow hs-d${i + 1}`} x={78 + i * 42} y={366 - h * 0.42} width="26" height={h * 0.42} rx="5" fill={i === 5 ? green : sage} />
      ))}
      <Flow d="M 24 438 C 150 436, 250 400, 300 330 S 380 150, 428 82" color={sand} />
      <g className="hs-rocket">
        <g transform="translate(420 100) rotate(32)">
          <path className="hs-jet" d="M-7 22 L0 48 L7 22 Z" fill="#FF9A2E" />
          <path d="M0 -36 C18 -20 18 6 12 22 H-12 C-18 6 -18 -20 0 -36 Z" fill="#F4F5F1" />
          <circle cx="0" cy="-8" r="8" fill={green} />
          <path d="M-12 8 L-24 28 L-10 22 Z M12 8 L24 28 L10 22 Z" fill={sand} />
        </g>
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className={`hs-visit hs-d${i * 2 + 1}`}>
          <circle cx="452" cy={238 + i * 52} r="17" fill={[lime, sand, sage][i]} />
          <circle cx="452" cy={233 + i * 52} r="6" fill={ink} />
          <path d={`M441 ${249 + i * 52} a11 9 0 0 1 22 0`} fill={ink} />
        </g>
      ))}
      <Chip x={26} y={42} w={68} text="SEO" fill={lime} delay={2} />
      <Chip x={130} y={34} w={108} text="Marketing" delay={4} />
    </>
  );
}

function Security() {
  return (
    <>
      <g className="hs-pop">
        <rect x="40" y="112" width="216" height="256" rx="16" fill={cream} />
        <rect x="60" y="132" width="110" height="12" rx="6" fill={ink} />
      </g>
      {[170, 216, 262, 308].map((y, i) => (
        <g key={y} className={`hs-slide hs-d${i + 1}`}>
          <rect x="56" y={y} width="184" height="36" rx="10" fill="#fff" />
          <circle cx="78" cy={y + 18} r="11" fill={i === 2 ? sand : '#BFE5CB'} />
          <path className={`hs-draw hs-d${i + 3}`} d={`M72 ${y + 18}l4 5 9-10`} fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" pathLength={100} />
          <rect x="100" y={y + 10} width={110 - i * 12} height="7" rx="3.5" fill={green} />
          <rect x="100" y={y + 23} width={74 - i * 6} height="6" rx="3" fill={sage} />
        </g>
      ))}
      <rect className="hs-scan" x="44" y="150" width="208" height="5" rx="2.5" fill={green} />
      <circle className="hs-ripple" cx="346" cy="222" r="96" fill="none" stroke={lime} strokeWidth="3" />
      <circle className="hs-ripple hs-d6" cx="346" cy="222" r="96" fill="none" stroke={lime} strokeWidth="3" />
      <circle className="hs-spin" cx="346" cy="222" r="104" fill="none" stroke={sage} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="5 13" />
      <g className="hs-drop hs-d2">
        <path d="M346 136 L420 164 V222 C420 270 390 298 346 314 C302 298 272 270 272 222 V164 Z" fill={green} />
        <path d="M346 152 L406 175 V222 C406 260 382 284 346 298 C310 284 286 260 286 222 V175 Z" fill={ink} />
        <path className="hs-draw hs-d6" d="M316 222l21 22 41-46" fill="none" stroke={lime} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" pathLength={100} />
      </g>
      {[{ x: 446, y: 108, c: 'hs-bug' }, { x: 456, y: 330, c: 'hs-bug hs-d5' }, { x: 262, y: 74, c: 'hs-bug hs-d3' }].map((bug) => (
        <g key={bug.y} className={bug.c}>
          <circle cx={bug.x} cy={bug.y} r="12" fill={sand} />
          <path d={`M${bug.x - 18} ${bug.y - 8}l8 4M${bug.x - 18} ${bug.y + 9}l8 -5M${bug.x + 18} ${bug.y - 8}l-8 4M${bug.x + 18} ${bug.y + 9}l-8 -5`} stroke={sand} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <Chip x={62} y={56} w={112} text="Site audit" delay={3} />
      <Chip x={300} y={368} w={100} text="Security" fill={lime} delay={5} />
      <g className="hs-search-glass">
        <circle cx="222" cy="330" r="26" fill="#fff" fillOpacity="0.2" stroke="#fff" strokeWidth="7" />
        <path d="M241 350l24 24" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      </g>
    </>
  );
}

const scenes: { Scene: () => React.JSX.Element; pose: Pose; label: string }[] = [
  { Scene: Websites, pose: 'point', label: 'A robot builds a website while platform names float around it' },
  { Scene: Apps, pose: 'cheer', label: 'A web dashboard and a mobile app sharing live data' },
  { Scene: AiSystems, pose: 'wave', label: 'An AI assistant connected to chat, CRM, ERP and other tools' },
  { Scene: Growth, pose: 'cheer', label: 'A business climbing the search results as visitors arrive' },
  { Scene: Security, pose: 'think', label: 'A website checklist being ticked off behind a security shield' },
];

/** How far right the robot stands in each drawing, matching ServiceShowcase.css. */
const spots = [414, 70, 240, 372, 252];

/** The drawing for one service group, without the robot. */
export function ServiceScene({ index }: { index: number }) {
  const { Scene, label } = scenes[index] ?? scenes[0];
  return (
    <svg key={index} viewBox="0 0 480 450" role="img" aria-label={label} className="hs">
      <circle cx="240" cy="225" r="190" className="hs-halo" />
      {[[20, 150], [462, 40], [22, 404], [452, 420]].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className={`hs-hover hs-d${i + 1}`} opacity="0.7">
            <path d="M0 -11 L11 -5.500 L0 0 L-11 -5.500 Z" fill={sage} />
            <path d="M-11 -5.500 L0 0 V12 L-11 6.500 Z" fill={ink} />
            <path d="M11 -5.500 L0 0 V12 L11 6.500 Z" fill={green} />
          </g>
        </g>
      ))}
      <Scene />
    </svg>
  );
}

/** The moving picture for the service group that is selected on the home page. */
export function ServiceShowcase({ index }: { index: number }) {
  const { pose } = scenes[index] ?? scenes[0];
  return (
    <div className="hs-frame">
    <div className="hs-box">
    <ServiceScene index={index} />
    <LiveQubi pose={pose} at={index} across={spots} className={`hs-qubi hs-qubi-${index}`} />
    </div>
    </div>
  );
}
