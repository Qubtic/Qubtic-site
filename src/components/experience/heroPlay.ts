/** The playful layer of the hero background: service badges and the blocks a click builds. */
export type Build = { x: number; y: number; born: number; service: number };

export const BUILD_LIFE = 3200;

/** What Qubtic makes. Icons are line drawings on a 24 by 24 grid. */
export const SERVICES = [
  { label: 'Websites', color: '#CCFF00', icon: 'M3 5h18v14H3z M3 9h18 M6 7h.01 M9 7h.01' },
  { label: 'Mobile apps', color: '#A9CBB8', icon: 'M7 3h10v18H7z M11 18h2' },
  { label: 'AI assistants', color: '#E8C48A', icon: 'M11 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z M19 3v4 M17 5h4' },
  { label: 'CRM and ERP', color: '#CCFF00', icon: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3.5 20a5.5 5.5 0 0 1 11 0 M16 5.5a3 3 0 0 1 0 5.5 M17 14.5a5.5 5.5 0 0 1 3.5 5.5' },
  { label: 'Automation', color: '#A9CBB8', icon: 'M13 3L5 13h6l-1 8 8-11h-6z' },
  { label: 'SEO and marketing', color: '#E8C48A', icon: 'M4 19l6-6 4 4 6-8 M15 9h5v5' },
];

/** A label with the service icon, centred on x and y and kept inside the canvas. */
export function drawBadge(context: CanvasRenderingContext2D, x: number, y: number, service: number, note: string, alpha: number, width: number) {
  const { label, color, icon } = SERVICES[service];
  const font = getComputedStyle(context.canvas).fontFamily;
  context.save();
  context.globalAlpha = alpha;
  context.font = `700 14px ${font}`;
  const labelWidth = context.measureText(label).width;
  context.font = `500 11px ${font}`;
  const boxWidth = Math.max(labelWidth, context.measureText(note).width) + 58;
  const left = Math.min(Math.max(8, x - boxWidth / 2), width - boxWidth - 8);
  const top = Math.max(8, y - 23);

  context.shadowColor = 'rgba(11,31,22,0.25)';
  context.shadowBlur = 18;
  context.shadowOffsetY = 6;
  context.fillStyle = '#0C3823';
  context.beginPath();
  context.roundRect(left, top, boxWidth, 46, 23);
  context.fill();
  context.shadowColor = 'transparent';

  context.fillStyle = color;
  context.beginPath();
  context.arc(left + 23, top + 23, 16, 0, Math.PI * 2);
  context.fill();

  context.save();
  context.translate(left + 13, top + 13);
  context.scale(20 / 24, 20 / 24);
  context.strokeStyle = '#0C3823';
  context.lineWidth = 2;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.stroke(new Path2D(icon));
  context.restore();

  context.textBaseline = 'alphabetic';
  context.fillStyle = '#F4EFE6';
  context.font = `700 14px ${font}`;
  context.fillText(label, left + 46, top + 21);
  context.fillStyle = '#A9CBB8';
  context.font = `500 11px ${font}`;
  context.fillText(note, left + 46, top + 36);
  context.restore();
}

/** Three blocks drop one by one into a small tower, then the whole thing fades. */
export function drawBuild(context: CanvasRenderingContext2D, build: Build, age: number, width: number, note: string) {
  const fade = Math.min(1, (BUILD_LIFE - age) / 500);
  if (fade <= 0) return;
  const { color } = SERVICES[build.service];
  const size = 22;

  const face = (fill: string, corners: [number, number][]) => {
    context.fillStyle = fill;
    context.beginPath();
    corners.forEach(([x, y], i) => (i ? context.lineTo(x, y) : context.moveTo(x, y)));
    context.closePath();
    context.fill();
  };

  context.save();
  for (let level = 0; level < 3; level++) {
    const t = Math.min(1, Math.max(0, (age - level * 140) / 420));
    if (!t) continue;
    // Falls in from above and overshoots a little before it settles.
    const ease = 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
    const y = build.y - level * size - (1 - ease) * 150;
    context.globalAlpha = fade * Math.min(1, t * 3);
    face('#164E33', [[build.x - size, y - size / 2], [build.x, y], [build.x, y + size], [build.x - size, y + size / 2]]);
    face('#2C7A52', [[build.x + size, y - size / 2], [build.x, y], [build.x, y + size], [build.x + size, y + size / 2]]);
    face(level === 2 ? color : '#6FBF8F', [[build.x, y - size], [build.x + size, y - size / 2], [build.x, y], [build.x - size, y - size / 2]]);
  }
  context.restore();

  // Confetti blocks burst out as the tower lands.
  const burst = (age - 400) / 700;
  if (burst > 0 && burst < 1) {
    context.save();
    context.globalAlpha = 1 - burst;
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const reach = 30 + burst * 70;
      context.fillStyle = i % 2 ? color : '#2C7A52';
      context.fillRect(build.x + Math.cos(angle) * reach - 3, build.y - 30 + Math.sin(angle) * reach * 0.7 + burst * burst * 40, 6, 6);
    }
    context.restore();
  }

  // Near the top the label goes underneath, clear of the menu bar.
  if (age > 450) drawBadge(context, build.x, build.y < 220 ? build.y + 55 : build.y - 100, build.service, note, fade * Math.min(1, (age - 450) / 200), width);
}
