'use client';

import * as React from 'react';

type Point = { x: number; y: number; vx: number; vy: number };
type Cube = { x: number; y: number; size: number; depth: number; spin: number; pushX: number; pushY: number };

// Positions are fractions of the canvas, kept toward the edges so text stays clear.
const CUBES: [x: number, y: number, size: number, depth: number][] = [
  [0.06, 0.2, 22, 1], [0.23, 0.84, 24, 0.6], [0.45, 0.13, 16, 0.4], [0.56, 0.62, 26, 0.8],
  [0.66, 0.2, 30, 0.7], [0.93, 0.3, 40, 1], [0.88, 0.74, 20, 0.5], [0.34, 0.86, 18, 0.9],
];

/**
 * Hero background that follows the mouse: a soft light trails the cursor, the
 * point network reaches for it, and small cubes shift with depth and dodge it.
 */
export function HeroBackdrop() {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let points: Point[] = [];
    const cubes: Cube[] = CUBES.map(([x, y, size, depth], i) => ({ x, y, size, depth, spin: i, pushX: 0, pushY: 0 }));
    const pointer = { x: 0, y: 0, active: false };
    const eased = { x: 0, y: 0, glow: 0 };

    const line = (from: { x: number; y: number }, to: { x: number; y: number }, alpha: number) => {
      context.strokeStyle = `rgba(22,78,51,${alpha})`;
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
    };

    const face = (color: string, corners: [number, number][]) => {
      context.fillStyle = color;
      context.beginPath();
      corners.forEach(([x, y], i) => (i ? context.lineTo(x, y) : context.moveTo(x, y)));
      context.closePath();
      context.fill();
    };

    const drawCube = (cube: Cube, time: number) => {
      // Parallax: nearer cubes travel further against the mouse.
      const shiftX = (eased.x - width / 2) * -0.06 * cube.depth * eased.glow;
      const shiftY = (eased.y - height / 2) * -0.06 * cube.depth * eased.glow;
      let x = cube.x * width + shiftX;
      let y = cube.y * height + shiftY + Math.sin(time / 1100 + cube.spin) * 8;

      const dx = x - eased.x;
      const dy = y - eased.y;
      const distance = Math.hypot(dx, dy) || 1;
      const force = pointer.active ? Math.max(0, 1 - distance / 200) * 70 : 0;
      cube.pushX += ((dx / distance) * force - cube.pushX) * 0.08;
      cube.pushY += ((dy / distance) * force - cube.pushY) * 0.08;
      x += cube.pushX;
      y += cube.pushY;

      const s = cube.size;
      context.save();
      context.translate(x, y);
      context.rotate(Math.sin(time / 2400 + cube.spin) * 0.25 + cube.pushX * 0.012);
      context.globalAlpha = 0.25 + cube.depth * 0.45;
      face('#CCFF00', [[0, -s], [s, -s / 2], [0, 0], [-s, -s / 2]]);
      face('#164E33', [[-s, -s / 2], [0, 0], [0, s], [-s, s / 2]]);
      face('#2C7A52', [[s, -s / 2], [0, 0], [0, s], [s, s / 2]]);
      context.restore();
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      eased.x += (pointer.x - eased.x) * 0.09;
      eased.y += (pointer.y - eased.y) * 0.09;
      eased.glow += ((pointer.active ? 1 : 0) - eased.glow) * 0.05;

      if (eased.glow > 0.01) {
        const light = context.createRadialGradient(eased.x, eased.y, 0, eased.x, eased.y, 320);
        light.addColorStop(0, `rgba(160,220,30,${0.5 * eased.glow})`);
        light.addColorStop(0.45, `rgba(90,170,100,${0.2 * eased.glow})`);
        light.addColorStop(1, 'rgba(204,255,0,0)');
        context.fillStyle = light;
        context.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < points.length; i++) {
        const point = points[i];
        if (!still) {
          point.x = (point.x + point.vx + width) % width;
          point.y = (point.y + point.vy + height) % height;
          const reach = Math.hypot(point.x - eased.x, point.y - eased.y);
          if (pointer.active && reach < 220 && reach > 60) {
            point.x += (eased.x - point.x) * 0.008;
            point.y += (eased.y - point.y) * 0.008;
          }
        }
        context.fillStyle = 'rgba(22,78,51,0.45)';
        context.fillRect(point.x - 1.5, point.y - 1.5, 3, 3);
        for (let j = i + 1; j < points.length; j++) {
          const distance = Math.hypot(point.x - points[j].x, point.y - points[j].y);
          if (distance < 120) line(point, points[j], (1 - distance / 120) * 0.18);
        }
        const reach = Math.hypot(point.x - eased.x, point.y - eased.y);
        if (reach < 220) line(point, eased, (1 - reach / 220) * 0.6 * eased.glow);
      }

      cubes.forEach((cube) => drawCube(cube, time));
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(90, Math.round((width * height) / 16000));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
      draw(0);
    };

    const onPointer = (event: PointerEvent) => {
      if (still) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      // Start the light where the mouse is instead of sweeping in from a corner.
      if (!pointer.active && eased.glow < 0.01) Object.assign(eased, { x: pointer.x, y: pointer.y });
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-x-0 top-0 h-[760px] w-full [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" aria-hidden="true" />;
}
