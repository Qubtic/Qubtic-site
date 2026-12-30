'use client';

import * as React from 'react';

/** Drifting network of points behind the hero that leans toward the pointer. */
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
    let points: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    const pointer = { x: -9999, y: -9999 };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < points.length; i++) {
        const point = points[i];
        if (!still) {
          point.x = (point.x + point.vx + width) % width;
          point.y = (point.y + point.vy + height) % height;
        }
        context.fillStyle = 'rgba(22,78,51,0.35)';
        context.fillRect(point.x, point.y, point.size, point.size);
        for (let j = i + 1; j < points.length; j++) {
          const other = points[j];
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance < 120) line(point, other, (1 - distance / 120) * 0.16);
        }
        const reach = Math.hypot(point.x - pointer.x, point.y - pointer.y);
        if (reach < 180) line(point, pointer, (1 - reach / 180) * 0.4);
      }
    };
    const line = (from: { x: number; y: number }, to: { x: number; y: number }, alpha: number) => {
      context.strokeStyle = `rgba(22,78,51,${alpha})`;
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
    };
    const loop = () => {
      draw();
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
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() < 0.2 ? 4 : 2,
      }));
      draw();
    };

    const onPointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-x-0 top-0 h-[760px] w-full [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" aria-hidden="true" />;
}
