/**
 * Looping illustrations for the four services, drawn in SVG and animated with
 * CSS (see experience.css). The order matches the list in ServicesOverview.
 */
const card = '#F6F3EA';
const ink = '#164E33';
const lime = '#CCFF00';
const sand = '#E8C48A';
const sage = '#9DB8A8';

function Cursor({ className }: { className: string }) {
  return (
    <g className={className}>
      <path d="M0 0l0 26 7-7 6 13 6-3-6-12 10-1z" fill="#fff" stroke="#06170F" strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}

function WebDesign() {
  return (
    <>
      <rect x="40" y="70" width="400" height="320" rx="18" fill={card} />
      <circle cx="64" cy="93" r="5" fill={ink} />
      <circle cx="82" cy="93" r="5" fill={sand} />
      <circle cx="100" cy="93" r="5" fill={sage} />
      <rect x="130" y="85" width="220" height="16" rx="8" fill="#fff" />
      <path d="M40 115h400" stroke={ink} strokeOpacity=".12" />
      <g className="scene-build" style={{ animationDelay: '0s' }}>
        <rect x="62" y="135" width="170" height="20" rx="6" fill={ink} />
        <rect x="62" y="163" width="130" height="20" rx="6" fill={ink} />
        <rect x="62" y="196" width="160" height="8" rx="4" fill={sage} />
      </g>
      <g className="scene-build" style={{ animationDelay: '.35s' }}>
        <rect x="62" y="222" width="90" height="28" rx="14" fill={lime} />
      </g>
      <g className="scene-build" style={{ animationDelay: '.7s' }}>
        <rect x="260" y="135" width="156" height="115" rx="12" fill={ink} />
        <circle cx="300" cy="170" r="14" fill={lime} />
        <path d="M260 250l56-55 36 34 24-22 40 37v-6 12H260z" fill={sage} />
      </g>
      {[62, 186, 310].map((x, i) => (
        <g key={x} className="scene-build" style={{ animationDelay: `${1.05 + i * 0.2}s` }}>
          <rect x={x} y="275" width="106" height="90" rx="10" fill="#fff" />
          <rect x={x + 14} y="290" width="26" height="26" rx="7" fill={i === 1 ? lime : sand} />
          <rect x={x + 14} y="330" width="70" height="8" rx="4" fill={sage} />
          <rect x={x + 14} y="345" width="50" height="8" rx="4" fill={sage} />
        </g>
      ))}
      <Cursor className="scene-cursor" />
    </>
  );
}

function UiUx() {
  return (
    <>
      <rect x="140" y="40" width="200" height="400" rx="34" fill="#06170F" />
      <rect x="150" y="50" width="180" height="380" rx="26" fill={card} />
      <rect x="210" y="60" width="60" height="12" rx="6" fill="#06170F" />
      <rect x="168" y="96" width="90" height="12" rx="6" fill={ink} />
      <rect x="168" y="124" width="144" height="92" rx="14" fill={ink} />
      <path className="scene-draw" d="M182 195l26-22 24 10 26-34 40 12" fill="none" stroke={lime} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[234, 286, 338].map((y, i) => (
        <g key={y} className="scene-slide" style={{ animationDelay: `${i * 0.25}s` }}>
          <rect x="168" y={y} width="144" height="42" rx="12" fill="#fff" />
          <circle cx="190" cy={y + 21} r="10" fill={i === 1 ? lime : sand} />
          <rect x="208" y={y + 12} width="66" height="7" rx="3.5" fill={ink} />
          <rect x="208" y={y + 25} width="44" height="6" rx="3" fill={sage} />
        </g>
      ))}
      <rect x="168" y="392" width="144" height="26" rx="13" fill={lime} />
      <circle className="scene-tap" cx="240" cy="405" r="16" fill="none" stroke="#fff" strokeWidth="3" />
      <g className="scene-float">
        <rect x="38" y="140" width="84" height="54" rx="14" fill={card} />
        <rect className="scene-toggle-track" x="54" y="156" width="52" height="24" rx="12" fill={ink} />
        <circle className="scene-toggle" cx="66" cy="168" r="9" fill={lime} />
      </g>
      <g className="scene-float" style={{ animationDelay: '-2s' }}>
        <rect x="362" y="250" width="86" height="86" rx="18" fill={card} />
        <path d="M385 293l13 13 27-28" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Brand() {
  return (
    <>
      <rect x="55" y="55" width="370" height="270" rx="20" fill={card} />
      <g stroke={ink} strokeOpacity=".14">
        {[100, 145, 190, 235, 280, 325, 370].map((x) => (
          <path key={x} d={`M${x} 55v270`} />
        ))}
        {[100, 145, 190, 235, 280].map((y) => (
          <path key={y} d={`M55 ${y}h370`} />
        ))}
      </g>
      <g fill="none" stroke={ink} strokeWidth="2">
        <circle className="scene-draw" cx="240" cy="190" r="96" />
        <circle className="scene-draw" cx="240" cy="190" r="62" style={{ animationDelay: '.4s' }} />
        <path className="scene-draw" d="M150 280L330 100" style={{ animationDelay: '.8s' }} />
      </g>
      <g className="scene-build" style={{ animationDelay: '1.2s' }}>
        <path d="M240 128l54 31v62l-54 31-54-31v-62z" fill={ink} />
        <path d="M240 128l54 31-54 31-54-31z" fill={lime} />
        <path d="M240 190v62l-54-31v-62z" fill="#0C3823" />
      </g>
      {[ink, lime, sand, sage, '#06170F'].map((color, i) => (
        <rect key={color} className="scene-rise" style={{ animationDelay: `${i * 0.12}s` }} x={55 + i * 76} y="345" width="66" height="80" rx="14" fill={color} stroke={card} strokeWidth="2" />
      ))}
    </>
  );
}

function Graphic() {
  return (
    <>
      <g className="scene-float" style={{ animationDelay: '-1s' }}>
        <rect x="50" y="90" width="190" height="260" rx="18" fill={sand} transform="rotate(-9 145 220)" />
      </g>
      <g className="scene-float">
        <rect x="120" y="55" width="240" height="340" rx="20" fill={card} />
        <circle className="scene-pulse" cx="240" cy="180" r="74" fill={lime} />
        <rect className="scene-spin" x="196" y="136" width="88" height="88" rx="16" fill={ink} />
        <path d="M145 320l48-70 36 48 30-36 72 58z" fill={sage} />
        <rect x="145" y="338" width="150" height="16" rx="8" fill={ink} />
        <rect x="145" y="364" width="96" height="10" rx="5" fill={sage} />
      </g>
      <g className="scene-float" style={{ animationDelay: '-3s' }}>
        <circle cx="388" cy="120" r="40" fill={ink} stroke={card} strokeWidth="4" />
        <path d="M377 101l30 19-30 19z" fill={lime} />
      </g>
      <path className="scene-draw" d="M60 420c60-40 120 30 190-6s110-10 170-34" fill="none" stroke={lime} strokeWidth="7" strokeLinecap="round" />
      <Cursor className="scene-cursor" />
    </>
  );
}

const scenes = [
  { Scene: WebDesign, label: 'A website assembling itself inside a browser window' },
  { Scene: UiUx, label: 'A mobile app interface responding to taps' },
  { Scene: Brand, label: 'A logo being constructed on a grid with its colour palette' },
  { Scene: Graphic, label: 'Poster artwork with moving shapes' },
];

export function ServiceScene({ index }: { index: number }) {
  const { Scene, label } = scenes[index] ?? scenes[0];
  return (
    <svg key={index} viewBox="0 0 480 480" role="img" aria-label={label} className="absolute inset-0 h-full w-full">
      <Scene />
    </svg>
  );
}
