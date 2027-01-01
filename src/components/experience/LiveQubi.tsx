'use client';
import './LiveQubi.css';
import * as React from 'react';
import Image from 'next/image';
import type { Pose, QubiHandle, QubiState } from './qubiScene';
import { giggle } from './qubiVoice';

/** Hearts and sparks that float up after a click. */
export function Love({ burst }: { burst: number }) {
  if (!burst) return null;
  return (
    <span key={burst} className="lq-love" aria-hidden="true">
      <i>♥</i><i>✦</i><i>♥</i><i>✦</i><i>♥</i>
    </span>
  );
}

/**
 * Notices when a robot is sent somewhere new, and says which way it is heading.
 * `at` is the current spot and `across` lists how far right each spot is.
 */
export function useFlight(at: number, across?: readonly number[]) {
  const previous = React.useRef(at);
  const [flight, setFlight] = React.useState({ trips: 0, east: true, on: false });

  React.useEffect(() => {
    const from = previous.current;
    if (from === at || from < 0 || at < 0) {
      previous.current = at;
      return;
    }
    previous.current = at;
    setFlight((last) => ({ trips: last.trips + 1, east: !across || across[at] >= across[from], on: true }));
  }, [at, across]);

  React.useEffect(() => {
    if (!flight.on) return;
    const landing = window.setTimeout(() => setFlight((last) => ({ ...last, on: false })), 1500);
    return () => window.clearTimeout(landing);
  }, [flight.trips, flight.on]);

  // Two identical animations take turns, so a new trip always starts from the beginning.
  const className = flight.on ? `is-flying fly-${flight.east ? 'east' : 'west'}-${flight.trips % 2}` : '';
  return { flying: flight.on, className };
}

/**
 * A helper robot you can play with: its eyes follow the mouse and it giggles when
 * clicked. A still picture stands in until the 3D robot has loaded.
 */
export function LiveQubi({ pose, at = 0, across, className = '', skipTab = false, children }: { pose: Pose; at?: number; across?: readonly number[]; className?: string; skipTab?: boolean; children?: React.ReactNode }) {
  const flight = useFlight(at, across);
  const host = React.useRef<HTMLSpanElement>(null);
  const handle = React.useRef<QubiHandle | null>(null);
  const [live, setLive] = React.useState(false);
  const [hover, setHover] = React.useState(false);
  const [joy, setJoy] = React.useState(0);
  const latest = React.useRef<QubiState>({ mood: pose, talking: false, flying: false, part: 0 });

  React.useEffect(() => {
    let gone = false;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      import('./qubiScene')
        .then(({ mountQubi }) => {
          if (gone || !host.current) return;
          handle.current = mountQubi(host.current, { still: window.matchMedia('(prefers-reduced-motion: reduce)').matches });
          handle.current.set(latest.current);
          setLive(true);
        })
        // Without 3D the still picture simply stays.
        .catch(() => {});
    }, { rootMargin: '200px' });
    watch.observe(host.current!);
    return () => {
      gone = true;
      watch.disconnect();
      handle.current?.dispose();
      handle.current = null;
    };
  }, []);

  React.useEffect(() => {
    latest.current = { mood: pose, talking: false, flying: flight.flying, part: 0, hover, joy };
    handle.current?.set(latest.current);
  }, [pose, hover, joy, flight.flying]);

  return (
    <button
      type="button"
      className={`lq ${className} ${flight.className}`}
      aria-label="Say hi to Qubi"
      tabIndex={skipTab ? -1 : undefined}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onClick={() => { giggle(); setJoy((count) => count + 1); }}
    >
      <span ref={host} className="lq-stage">
        {!live && <Image src={`/images/qubi/qubi-${pose}.webp`} alt="" width={400} height={400} />}
      </span>
      {children}
      <Love burst={joy} />
    </button>
  );
}
