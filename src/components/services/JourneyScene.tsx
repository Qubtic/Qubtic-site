import '@/components/home/ServiceShowcase.css';

const cream = '#F6F3EA';
const ink = '#0C3823';
const green = '#2C7A52';
const sand = '#E8C48A';
const sage = '#A9CBB8';

const Tick = ({ x, y, delay }: { x: number; y: number; delay: number }) => (
  <path className={`hs-draw hs-d${delay}`} d={`M${x} ${y}l7 7 14-15`} fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={100} />
);

/** You tell us what you need. */
function Discovery() {
  return (
    <>
      <g className="hs-pop">
        <path d="M60 70h230a22 22 0 0 1 22 22v76a22 22 0 0 1 -22 22H130l-42 34v-34H60a22 22 0 0 1 -22 -22V92a22 22 0 0 1 22 -22z" fill={cream} />
        {[104, 128, 152].map((y, i) => <rect key={y} className={`hs-slide hs-d${i + 2}`} x="66" y={y} width={200 - i * 44} height="11" rx="5.5" fill={i ? sage : ink} />)}
      </g>
      <g className="hs-pop hs-d5">
        <path d="M190 226h230a22 22 0 0 1 22 22v60a22 22 0 0 1 -22 22h-28v32l-40 -32H190a22 22 0 0 1 -22 -22v-60a22 22 0 0 1 22 -22z" fill={green} />
        {[222, 248, 274].map((x, i) => <circle key={x} className={`hs-type hs-d${i + 1}`} cx={x + 56} cy="278" r="9" fill={cream} />)}
      </g>
      <g className="hs-search-glass">
        <circle cx="370" cy="130" r="38" fill="#fff" fillOpacity="0.15" stroke={sand} strokeWidth="9" />
        <path d="M398 158l32 32" stroke={sand} strokeWidth="13" strokeLinecap="round" />
      </g>
    </>
  );
}

/** We draw the plan together. */
function Plan() {
  return (
    <>
      <g className="hs-pop">
        <rect x="54" y="50" width="372" height="350" rx="22" fill={cream} />
        <rect x="80" y="76" width="130" height="14" rx="7" fill={ink} />
      </g>
      <g className="hs-drop hs-d2"><rect x="80" y="112" width="200" height="80" rx="12" fill="none" stroke={green} strokeWidth="3" strokeDasharray="9 8" /></g>
      <g className="hs-drop hs-d3"><rect x="296" y="112" width="104" height="80" rx="12" fill={sage} /></g>
      {[218, 266, 314].map((y, i) => (
        <g key={y} className={`hs-slide hs-d${i + 3}`}>
          <rect x="80" y={y} width="320" height="36" rx="10" fill="#fff" />
          <circle cx="104" cy={y + 18} r="12" fill={i === 2 ? sand : '#BFE5CB'} />
          <Tick x={95} y={y + 17} delay={i + 4} />
          <rect x="130" y={y + 14} width={200 - i * 36} height="9" rx="4.5" fill={green} />
        </g>
      ))}
    </>
  );
}

/** We build it in small pieces you can try. */
function Build() {
  return (
    <>
      <g className="hs-pop">
        <rect x="48" y="70" width="384" height="300" rx="20" fill={cream} />
        {[[74, ink], [92, sand], [110, sage]].map(([cx, fill]) => <circle key={cx} cx={cx} cy="94" r="6" fill={String(fill)} />)}
      </g>
      <g className="hs-drop hs-d1"><rect x="72" y="116" width="336" height="88" rx="14" fill={ink} /><rect x="94" y="140" width="140" height="14" rx="7" fill={cream} /><rect x="94" y="164" width="88" height="20" rx="10" fill={sand} /></g>
      {[72, 188, 304].map((x, i) => (
        <g key={x} className={`hs-drop hs-d${i + 3}`}>
          <rect x={x} y="220" width="104" height="76" rx="12" fill={[sage, sand, sage][i]} />
        </g>
      ))}
      <g className="hs-drop hs-d6"><rect x="72" y="312" width="336" height="34" rx="10" fill={green} /></g>
      <g className="hs-spin">
        <circle cx="418" cy="66" r="30" fill="none" stroke={sage} strokeWidth="12" strokeDasharray="12 11.5" />
        <circle cx="418" cy="66" r="21" fill={green} />
      </g>
    </>
  );
}

/** It goes live. */
function Launch() {
  return (
    <>
      <g className="hs-pop">
        <rect x="56" y="226" width="368" height="160" rx="20" fill={cream} />
        {[30, 52, 46, 78, 104].map((h, i) => <rect key={h} className={`hs-grow hs-d${i + 1}`} x={92 + i * 62} y={362 - h} width="36" height={h} rx="8" fill={i === 4 ? sand : green} />)}
      </g>
      <circle className="hs-ripple" cx="240" cy="136" r="70" fill="none" stroke={sage} strokeWidth="4" />
      <circle className="hs-ripple hs-d6" cx="240" cy="136" r="70" fill="none" stroke={sage} strokeWidth="4" />
      <g className="hs-rocket">
        <path className="hs-jet" d="M222 188 L240 250 L258 188 Z" fill="#FF9A2E" />
        <path d="M240 40 C286 76 288 142 272 192 H208 C192 142 194 76 240 40 Z" fill="#F4F5F1" />
        <circle cx="240" cy="112" r="20" fill={green} />
        <path d="M208 150 L176 200 L212 192 Z M272 150 L304 200 L268 192 Z" fill={sand} />
      </g>
      <g className="hs-pop hs-d6">
        <rect x="320" y="56" width="104" height="40" rx="20" fill={cream} />
        <circle className="hs-blink" cx="344" cy="76" r="8" fill={green} />
        <text x="362" y="81" className="hs-text" fill={ink}>Live</text>
      </g>
    </>
  );
}

const steps = [
  { Scene: Discovery, label: 'A conversation about what you need' },
  { Scene: Plan, label: 'A page plan with a checklist' },
  { Scene: Build, label: 'Pages being put together block by block' },
  { Scene: Launch, label: 'A rocket taking the finished work live' },
];

export function JourneyScene({ step }: { step: number }) {
  const { Scene, label } = steps[step] ?? steps[0];
  return (
    <svg key={step} viewBox="0 0 480 450" role="img" aria-label={label} className="hs">
      <circle cx="240" cy="225" r="190" className="hs-halo" />
      <Scene />
    </svg>
  );
}
