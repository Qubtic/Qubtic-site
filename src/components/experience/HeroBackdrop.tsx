'use client';
import './HeroBackdrop.styles.css';

import * as React from 'react';
import { BUILD_LIFE, SERVICES, drawBadge, drawBuild, type Build } from './heroPlay';

type Ripple = { x: number; y: number; born: number };
type Cube = { x: number; y: number; size: number; depth: number; spin: number; pushX: number; pushY: number };

// Positions are fractions of the canvas, kept toward the edges so text stays clear.
const CUBES: [x: number, y: number, size: number, depth: number][] = [
  [0.06, 0.2, 22, 1], [0.23, 0.84, 24, 0.6], [0.45, 0.13, 16, 0.4], [0.56, 0.62, 26, 0.8],
  [0.66, 0.2, 30, 0.7], [0.93, 0.3, 40, 1], [0.88, 0.74, 20, 0.5], [0.34, 0.86, 18, 0.9],
];

/**
 * Hero background that follows the mouse: a soft light trails the cursor, small
 * blocks rise from the floor under it and leave a short trail, and floating cubes
 * shift with depth and dodge it. A label names one of our services as the mouse
 * explores, and a click builds it as a little tower. All of it only shows while
 * the visitor is moving or clicking there.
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
    const ripples: Ripple[] = [];
    const trail: Ripple[] = [];
    const builds: Build[] = [];
    const found = new Set<number>();
    // Which service the label shows, and how far the mouse has gone since it changed.
    let service = 0;
    let travelled = 0;
    // The label hides over text and buttons so it never sits behind them.
    let overContent = false;
    const cubes: Cube[] = CUBES.map(([x, y, size, depth], i) => ({ x, y, size, depth, spin: i, pushX: 0, pushY: 0 }));
    const pointer = { x: 0, y: 0, active: false };
    const eased = { x: 0, y: 0, glow: 0 };

    const face = (color: string, corners: [number, number][]) => {
      context.fillStyle = color;
      context.beginPath();
      corners.forEach(([x, y], i) => (i ? context.lineTo(x, y) : context.moveTo(x, y)));
      context.closePath();
      context.fill();
    };

    const drawCube = (cube: Cube, time: number) => {
      // Each cube takes one of the brand accent colours.
      const tint = [['#CCFF00', '#164E33', '#2C7A52'], ['#A9CBB8', '#0C3823', '#164E33'], ['#F3E3C2', '#B98F52', '#E8C48A'], ['#6FBF8F', '#164E33', '#2C7A52']][Math.round(cube.spin) % 4];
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
      face(tint[0], [[0, -s], [s, -s / 2], [0, 0], [-s, -s / 2]]);
      face(tint[1], [[-s, -s / 2], [0, 0], [0, s], [-s, s / 2]]);
      face(tint[2], [[s, -s / 2], [0, 0], [0, s], [s, s / 2]]);
      context.restore();
    };

    // Isometric blocks that only appear under the mouse and around each click.
    const drawFloor = (time: number) => {
      if (eased.glow < 0.01 && !ripples.length && !trail.length) return;
      const tileW = width < 700 ? 44 : 58;
      const tileH = tileW / 2;

      for (let row = 0, y = 0; y < height + tileH * 2; row++, y = row * (tileH / 2)) {
        for (let x = (row % 2) * (tileW / 2); x < width + tileW; x += tileW) {
          const ring = (distance: number, radius: number) => Math.exp(-(((distance - radius) / 56) ** 2));
          let lift = 0;
          const near = Math.hypot(x - eased.x, (y - eased.y) * 1.4);
          lift += Math.exp(-((near / 110) ** 2)) * 30 * eased.glow;
          for (const mark of trail) {
            const dx = x - mark.x;
            const dy = (y - mark.y) * 1.4;
            if (Math.abs(dx) > 120 || Math.abs(dy) > 120) continue;
            const left = 1 - (time - mark.born) / 900;
            lift = Math.max(lift, Math.exp(-((dx * dx + dy * dy) / 3600)) * 22 * left);
          }
          for (const ripple of ripples) {
            const age = time - ripple.born;
            lift += ring(Math.hypot(x - ripple.x, (y - ripple.y) * 1.6), age * 0.45) * 26 * Math.max(0, 1 - age / 1400);
          }

          const rise = Math.min(1, lift / 30);
          if (rise < 0.04) continue;
          // Quieter behind the headline.
          const quiet = width < 900 ? 0.6 : x < width * 0.46 && y > height * 0.1 && y < height * 0.86 ? 0.35 : 1;

          const w = tileW * 0.42;
          const h = tileH * 0.42;
          const top = y - lift;
          context.globalAlpha = Math.min(0.85, rise * 0.85) * quiet;
          if (lift > 1.5) {
            face('#164E33', [[x - w, top], [x, top + h], [x, y + h], [x - w, y]]);
            face('#2C7A52', [[x + w, top], [x, top + h], [x, y + h], [x + w, y]]);
          }
          // The top turns from brand green to lime as the block rises.
          const mix = (from: number, to: number) => Math.round(from + (to - from) * rise);
          face(`rgb(${mix(44, 204)},${mix(122, 255)},${mix(82, 0)})`, [[x, top - h], [x + w, top], [x, top + h], [x - w, top]]);
        }
      }
      context.globalAlpha = 1;
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      eased.x += (pointer.x - eased.x) * 0.09;
      eased.y += (pointer.y - eased.y) * 0.09;
      eased.glow += ((pointer.active ? 1 : 0) - eased.glow) * 0.05;

      if (eased.glow > 0.01) {
        const light = context.createRadialGradient(eased.x, eased.y, 0, eased.x, eased.y, 320);
        light.addColorStop(0, `rgba(160,220,30,${0.32 * eased.glow})`);
        light.addColorStop(0.45, `rgba(90,170,100,${0.14 * eased.glow})`);
        light.addColorStop(1, 'rgba(204,255,0,0)');
        context.fillStyle = light;
        context.fillRect(0, 0, width, height);
      }

      while (ripples.length && time - ripples[0].born > 1400) ripples.shift();
      while (trail.length && time - trail[0].born > 900) trail.shift();
      while (builds.length && time - builds[0].born > BUILD_LIFE) builds.shift();
      drawFloor(time);
      cubes.forEach((cube) => drawCube(cube, time));
      builds.forEach((build) => {
        const note = found.size === SERVICES.length ? 'All 6 found. Tell us your idea!' : `Built! ${found.size} of ${SERVICES.length} found`;
        drawBuild(context, build, time - build.born, width, note);
      });
      if (eased.glow > 0.05 && !overContent && !builds.length) {
        drawBadge(context, eased.x, eased.y < 190 ? eased.y + 60 : eased.y - 78, service, 'Click to build it', Math.min(1, eased.glow * 2), width);
      }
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
      draw(0);
    };

    const onPointer = (event: PointerEvent) => {
      if (still) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      overContent = !!(event.target as Element).closest?.('a, button, h1, p, nav, header, [role="dialog"]');
      if (y < 0 || y > box.height) {
        onLeave();
        return;
      }
      if (pointer.active) {
        travelled += Math.hypot(x - pointer.x, y - pointer.y);
        if (travelled > 420) {
          travelled = 0;
          service = (service + 1) % SERVICES.length;
        }
        const last = trail[trail.length - 1];
        if (!last || Math.hypot(x - last.x, y - last.y) > 34) trail.push({ x, y, born: performance.now() });
      }
      pointer.x = x;
      pointer.y = y;
      // Start the light where the mouse is instead of sweeping in from a corner.
      if (!pointer.active && eased.glow < 0.01) Object.assign(eased, { x: pointer.x, y: pointer.y });
      pointer.active = true;
    };
    // Clicking empty space builds the service on show. Links and buttons keep their own job.
    const onPress = (event: MouseEvent) => {
      if (still || (event.target as Element).closest?.('a, button, input, textarea, select, label, nav, header, [role="dialog"]')) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (y < 0 || y > box.height) return;
      const born = performance.now();
      ripples.push({ x, y, born });
      found.add(service);
      builds.push({ x, y, born, service });
      if (builds.length > 3) builds.shift();
      service = (service + 1) % SERVICES.length;
      travelled = 0;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onRelease = (event: PointerEvent) => {
      if (event.pointerType === 'touch') onLeave();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('click', onPress);
    window.addEventListener('pointerup', onRelease);
    window.addEventListener('pointercancel', onRelease);
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('click', onPress);
      window.removeEventListener('pointerup', onRelease);
      window.removeEventListener('pointercancel', onRelease);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} className="x-hero-backdrop-canvas-1" aria-hidden="true" />;
}
