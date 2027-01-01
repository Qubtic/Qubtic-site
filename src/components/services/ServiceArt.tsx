import './ServiceArt.css';
import * as React from 'react';

const INK = '#0b1f16';
const W = '#fff';

/** Class that sets when a part starts moving; the times are listed in ServiceArt.css. */
const d = (delay: number) => `d${Math.round(delay * 100)}`;
const box = (x: number, y: number, width: number, height: number, fill: string, cls = 'pop', delay = 0, r = 6) => (
  <rect x={x} y={y} width={width} height={height} rx={r} fill={fill} className={`${cls} ${d(delay)}`} />
);
const dot = (cx: number, cy: number, r: number, fill: string, cls = 'pop', delay = 0) => (
  <circle cx={cx} cy={cy} r={r} fill={fill} className={`${cls} ${d(delay)}`} />
);
const line = (path: string, stroke: string, delay = 0, width = 4) => (
  <path d={path} stroke={stroke} strokeWidth={width} className={`draw ${d(delay)}`} pathLength={1} />
);

// One small moving picture per service, in a 320 x 140 frame. var(--group) is the group colour.
const art: Record<string, React.ReactNode> = {
  'cms-websites': (<>
    {box(70, 18, 180, 112, W, 'rise', 0, 10)}{box(82, 30, 156, 38, 'var(--group)', 'slide', 0.25)}
    {box(82, 76, 48, 42, '#ccff00', 'pop', 0.5)}{box(136, 76, 48, 42, '#a9cbb8', 'pop', 0.65)}{box(190, 76, 48, 42, '#e8c48a', 'pop', 0.8)}
  </>),
  'plugins-and-apps': (<>
    {box(82, 38, 78, 70, 'var(--group)', 'rise', 0, 12)}
    <g className="plug">{box(176, 38, 78, 70, INK, 'still', 0, 12)}{dot(176, 73, 14, '#f4efe6', 'still')}</g>
    {dot(160, 73, 12, 'var(--group)', 'rise', 0)}
    {line('M168 22 v-8 M148 26 l-7 -7 M188 26 l7 -7', '#9ccc00', 0.9)}
  </>),
  'web-development': (<>
    {box(62, 20, 196, 104, INK, 'rise', 0, 12)}{line('M104 54 L84 72 L104 90', '#ccff00', 0.3, 6)}{line('M216 54 L236 72 L216 90', '#ccff00', 0.3, 6)}
    {box(122, 52, 76, 8, '#a9cbb8', 'type', 0.6, 4)}{box(134, 68, 52, 8, '#e8c48a', 'type', 0.85, 4)}{box(122, 84, 66, 8, W, 'type', 1.1, 4)}
  </>),
  'web-app-development': (<>
    {box(64, 20, 192, 108, W, 'rise', 0, 10)}{box(74, 30, 38, 88, INK, 'slide', 0.2)}
    {box(126, 78, 20, 40, '#d3e5da', 'grow', 0.4, 4)}{box(154, 62, 20, 56, '#a9cbb8', 'grow', 0.55, 4)}{box(182, 48, 20, 70, 'var(--group)', 'grow', 0.7, 4)}{box(210, 34, 20, 84, '#ccff00', 'grow', 0.85, 4)}
  </>),
  'mobile-app-development': (<>
    {box(100, 10, 60, 120, INK, 'rise', 0, 14)}{box(106, 20, 48, 100, W, 'still', 0, 9)}{box(112, 28, 36, 30, 'var(--group)', 'pop', 0.4)}{box(112, 66, 36, 8, '#dfe9e2', 'slide', 0.55, 4)}{box(112, 80, 26, 8, '#dfe9e2', 'slide', 0.7, 4)}
    {box(176, 16, 60, 120, INK, 'rise', 0.2, 14)}{box(182, 26, 48, 100, W, 'rise', 0.2, 9)}{dot(206, 60, 16, '#ccff00', 'pop', 0.8)}{box(190, 88, 32, 12, '#e8c48a', 'pop', 0.95)}
  </>),
  'custom-software': (<>
    {box(92, 74, 42, 42, INK, 'drop', 0.1)}{box(140, 74, 42, 42, 'var(--group)', 'drop', 0.3)}{box(188, 74, 42, 42, '#ccff00', 'drop', 0.5)}
    {box(116, 28, 42, 42, '#a9cbb8', 'drop', 0.75)}{box(164, 28, 42, 42, '#e8c48a', 'drop', 0.95)}
  </>),
  'ai-integration': (<>
    {box(66, 24, 122, 34, INK, 'pop', 0.1, 17)}{dot(96, 41, 4, W, 'blink', 0)}{dot(112, 41, 4, W, 'blink', 0.2)}{dot(128, 41, 4, W, 'blink', 0.4)}
    {box(132, 74, 124, 44, W, 'pop', 0.7, 20)}{box(150, 86, 88, 7, 'var(--group)', 'type', 1, 4)}{box(150, 99, 62, 7, '#d3e5da', 'type', 1.25, 4)}
    <path d="M238 22 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 z" fill="#9ccc00" className="spin" />
  </>),
  'ai-chatbots': (<>
    {box(58, 18, 74, 104, W, 'rise', 0, 10)}{box(68, 32, 54, 7, '#d3e5da', 'type', 0.3, 4)}{box(68, 46, 44, 7, '#d3e5da', 'type', 0.45, 4)}{box(68, 60, 50, 7, 'var(--group)', 'type', 0.6, 4)}{box(68, 74, 38, 7, '#d3e5da', 'type', 0.75, 4)}
    {line('M136 64 H166', 'var(--group)', 0.8)}
    {box(170, 24, 94, 30, INK, 'pop', 1.1, 15)}{dot(192, 39, 4, '#ccff00', 'blink', 0)}{dot(208, 39, 4, '#ccff00', 'blink', 0.2)}{dot(224, 39, 4, '#ccff00', 'blink', 0.4)}
    {box(166, 68, 104, 50, '#ccff00', 'pop', 1.6, 18)}{box(180, 83, 74, 7, INK, 'type', 1.9, 4)}{box(180, 97, 52, 7, 'var(--group)', 'type', 2.1, 4)}
  </>),
  'ai-agents': (<>
    <circle cx="160" cy="70" r="52" fill="none" stroke="var(--group)" strokeWidth="2" strokeDasharray="4 8" />
    {box(134, 44, 52, 52, INK, 'rise', 0, 16)}{dot(150, 66, 5, '#ccff00', 'blink', 0)}{dot(170, 66, 5, '#ccff00', 'blink', 0.15)}{box(148, 80, 24, 5, '#a9cbb8', 'type', 0.4, 3)}
    {box(68, 18, 40, 34, W, 'pop', 0.6)}{line('M78 35 l7 7 l13 -14', 'var(--group)', 1)}
    {box(212, 18, 40, 34, '#e8c48a', 'pop', 1.1)}{box(68, 90, 40, 34, '#a9cbb8', 'pop', 1.6)}{box(212, 90, 40, 34, '#ccff00', 'pop', 2.1)}
  </>),
  'mcp-integration': (<>
    {line('M104 70 H140', 'var(--group)', 0.4)}{line('M180 70 C208 70 200 28 228 28', 'var(--group)', 0.8)}{line('M180 70 H228', 'var(--group)', 1)}{line('M180 70 C208 70 200 112 228 112', 'var(--group)', 1.2)}
    {box(54, 45, 50, 50, INK, 'pop', 0, 14)}<path d="M79 56 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z" fill="#ccff00" className="spin" />
    {dot(160, 70, 22, '#ccff00', 'pop', 0.3)}{line('M152 70 h16 M160 62 v16', INK, 0.7, 5)}
    {box(228, 14, 42, 28, W, 'slide', 1.2)}{box(228, 56, 42, 28, '#e8c48a', 'slide', 1.4)}{box(228, 98, 42, 28, '#a9cbb8', 'slide', 1.6)}
  </>),
  automation: (<>
    {line('M92 70 H228', 'var(--group)', 0.2)}{line('M160 70 V28 H228', '#a9cbb8', 0.5)}
    {box(60, 52, 36, 36, INK, 'pop', 0)}{dot(160, 70, 20, 'var(--group)', 'spin-pop', 0.35)}{box(224, 52, 36, 36, '#ccff00', 'pop', 0.7)}{box(224, 12, 36, 32, '#a9cbb8', 'pop', 0.9)}
    {dot(0, 0, 6, INK, 'packet')}
  </>),
  'crm-erp': (<>
    {[0, 1, 2].map((i) => <React.Fragment key={i}>{box(66 + i * 66, 20, 56, 108, '#fff', 'rise', i * 0.12, 8)}{box(74 + i * 66, 28, 30, 6, ['#e8c48a', '#ccff00', '#2c7a52'][i], 'still', 0, 3)}</React.Fragment>)}
    {box(72, 72, 44, 22, '#f3e3c2', 'drop', 0.5)}{box(138, 44, 44, 22, '#eaffa6', 'drop', 0.65)}<g className="hop">{box(72, 44, 44, 22, 'var(--group)', 'still')}</g>
  </>),
  seo: (<>
    {box(70, 24, 180, 24, '#fff', 'slide', 0, 12)}<g className="climb">{box(70, 104, 180, 24, '#eaffa6', 'still')}{dot(86, 116, 6, 'var(--group)', 'still')}</g>
    <g className="sink">{box(70, 56, 180, 20, '#fff', 'still')}</g><g className="sink">{box(70, 80, 180, 20, '#fff', 'still')}</g>
    <g className="float">{dot(234, 36, 20, 'none', 'still')}<circle cx="234" cy="36" r="17" fill="none" stroke={INK} strokeWidth="6" /><path d="M246 49 L262 66" stroke={INK} strokeWidth="7" strokeLinecap="round" /></g>
  </>),
  'digital-marketing': (<>
    <g className="shake"><path d="M92 58 L160 30 V110 L92 82 Z" fill="var(--group)" />{box(70, 58, 26, 24, INK, 'still')}{box(100, 84, 14, 34, INK, 'still')}</g>
    {line('M176 52 q14 18 0 36', '#e8c48a', 0.3, 6)}{line('M194 38 q28 32 0 64', '#e8c48a', 0.5, 6)}
    {dot(236, 40, 11, '#a9cbb8', 'float-pop', 0.8)}{dot(252, 78, 9, '#ccff00', 'float-pop', 1)}{dot(228, 108, 12, '#2c7a52', 'float-pop', 1.2)}
  </>),
  'business-development': (<>
    {[0, 1, 2, 3].map((i) => <React.Fragment key={i}>{box(70 + i * 48, 100 - i * 20, 38, 28 + i * 20, i === 3 ? 'var(--group)' : '#fff', 'grow', i * 0.18)}</React.Fragment>)}
    {line('M76 78 L128 60 L176 42 L238 16', INK, 0.8)}{line('M220 14 L240 15 L236 34', INK, 1.6)}
  </>),
  'website-audit': (<>
    {box(92, 12, 136, 118, '#fff', 'rise', 0, 10)}
    {[0, 1, 2].map((i) => <React.Fragment key={i}>{box(134, 32 + i * 32, 76 - i * 12, 8, '#dfe9e2', 'type', 0.3 + i * 0.45, 4)}{line(`M106 ${36 + i * 32} l6 6 l12 -13`, 'var(--group)', 0.55 + i * 0.45, 5)}</React.Fragment>)}
    {box(84, 24, 152, 4, 'var(--group)', 'scan', 0, 2)}
  </>),
  security: (<>
    <path d="M160 10 L212 30 V70 C212 102 190 122 160 132 C130 122 108 102 108 70 V30 Z" fill="var(--group)" className="rise" />
    {line('M138 70 l16 16 l30 -34', '#fff', 0.6, 9)}
    <circle cx="160" cy="70" r="66" fill="none" stroke="var(--group)" strokeWidth="2" className="ripple" /><circle cx="160" cy="70" r="66" fill="none" stroke="var(--group)" strokeWidth="2" className="ripple d100" />
  </>),
};

export function ServiceArt({ slug }: { slug: string }) {
  if (!art[slug]) return null;
  return (
    <svg className="sa" viewBox="0 0 320 140" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{art[slug]}</svg>
  );
}
