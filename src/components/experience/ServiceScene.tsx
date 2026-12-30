import './ServiceScene.styles.css';
/**
 * Looping illustrations for the home page services, drawn in SVG and animated with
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

function Ai() {
  const bubbles = [
    { x: 60, y: 90, w: 230, fill: card, bar: ink },
    { x: 190, y: 180, w: 230, fill: lime, bar: ink },
    { x: 60, y: 270, w: 270, fill: card, bar: ink },
  ];
  return (
    <>
      {bubbles.map((bubble, i) => (
        <g key={bubble.y} className="scene-build" style={{ animationDelay: `${i * 0.8}s` }}>
          <rect x={bubble.x} y={bubble.y} width={bubble.w} height="70" rx="22" fill={bubble.fill} />
          <rect x={bubble.x + 24} y={bubble.y + 20} width={bubble.w - 70} height="10" rx="5" fill={bubble.bar} />
          <rect x={bubble.x + 24} y={bubble.y + 40} width={bubble.w - 120} height="10" rx="5" fill={bubble.bar} opacity=".45" />
        </g>
      ))}
      <g className="scene-float">
        <rect x="330" y="300" width="100" height="92" rx="28" fill={card} />
        <rect x="346" y="320" width="68" height="50" rx="16" fill="#06170F" />
        <circle className="scene-pulse" cx="367" cy="345" r="7" fill={lime} />
        <circle className="scene-pulse" cx="393" cy="345" r="7" fill={lime} />
        <path d="M380 300v-20" stroke={card} strokeWidth="6" />
        <circle cx="380" cy="274" r="9" fill={lime} />
      </g>
    </>
  );
}

function Mobile() {
  return (
    <>
      {[{ x: 80, y: 90, delay: '-2s' }, { x: 250, y: 50, delay: '0s' }].map((phone) => (
        <g key={phone.x} className="scene-float" style={{ animationDelay: phone.delay }}>
          <rect x={phone.x} y={phone.y} width="150" height="310" rx="28" fill="#06170F" />
          <rect x={phone.x + 9} y={phone.y + 9} width="132" height="292" rx="20" fill={card} />
          <rect x={phone.x + 45} y={phone.y + 18} width="60" height="10" rx="5" fill="#06170F" />
          <rect x={phone.x + 24} y={phone.y + 50} width="102" height="80" rx="14" fill={ink} />
          <circle className="scene-pulse" cx={phone.x + 75} cy={phone.y + 90} r="18" fill={lime} />
          {[150, 190, 230].map((row, i) => (
            <rect key={row} className="scene-slide" style={{ animationDelay: `${i * 0.25}s` }} x={phone.x + 24} y={phone.y + row} width="102" height="28" rx="10" fill={i === 1 ? sand : sage} />
          ))}
        </g>
      ))}
    </>
  );
}

function Seo() {
  return (
    <>
      <rect x="55" y="70" width="370" height="340" rx="20" fill={card} />
      <rect x="80" y="95" width="320" height="42" rx="21" fill="#fff" stroke={ink} strokeOpacity=".2" />
      <rect className="scene-type" x="106" y="111" width="150" height="10" rx="5" fill={ink} />
      {[165, 245, 325].map((y, i) => (
        <g key={y} className="scene-slide" style={{ animationDelay: `${0.6 + i * 0.3}s` }}>
          <rect x="80" y={y} width="320" height="64" rx="14" fill={i === 0 ? lime : '#fff'} />
          <rect x="102" y={y + 16} width={170 - i * 20} height="11" rx="5.5" fill={ink} />
          <rect x="102" y={y + 38} width={250 - i * 30} height="9" rx="4.5" fill={sage} />
        </g>
      ))}
      <g className="scene-float">
        <circle cx="392" cy="150" r="40" fill={ink} stroke={card} strokeWidth="5" />
        <path d="M392 170v-40M376 144l16-16 16 16" fill="none" stroke={lime} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Marketing() {
  return (
    <>
      {[
        { y: 80, w: 340, fill: card },
        { y: 160, w: 260, fill: sand },
        { y: 240, w: 180, fill: sage },
        { y: 320, w: 100, fill: lime },
      ].map((stage, i) => (
        <rect key={stage.y} className="scene-build" style={{ animationDelay: `${i * 0.3}s` }} x={240 - stage.w / 2} y={stage.y} width={stage.w} height="64" rx="16" fill={stage.fill} />
      ))}
      {[150, 240, 330].map((x, i) => (
        <circle key={x} className="scene-drop" style={{ animationDelay: `${i * 0.7}s` }} cx={x} cy="50" r="12" fill={lime} />
      ))}
      <path className="scene-draw" d="M55 420l90-30 70 12 90-50 110-46" fill="none" stroke={lime} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const scenes = [
  { Scene: WebDesign, label: 'A website assembling itself inside a browser window' },
  { Scene: UiUx, label: 'A mobile app interface responding to taps' },
  { Scene: Ai, label: 'A conversation with an AI assistant' },
  { Scene: Mobile, label: 'Two phones running the same app' },
  { Scene: Seo, label: 'A search result climbing to the top' },
  { Scene: Marketing, label: 'Visitors moving through a sales funnel' },
];

export function ServiceScene({ index }: { index: number }) {
  const { Scene, label } = scenes[index] ?? scenes[0];
  return (
    <svg key={index} viewBox="0 0 480 480" role="img" aria-label={label} className="x-service-scene-svg-1">
      <Scene />
    </svg>
  );
}
