'use client';

import * as React from 'react';
import { QubiFace } from './QubiFace';
import type { QubiHandle } from './qubiScene';

export const OPEN_QUBI_EVENT = 'qubi:open';

export function QubiRobot() {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const handleRef = React.useRef<QubiHandle | null>(null);
  const [status, setStatus] = React.useState<'loading' | 'ready' | 'unsupported'>('loading');

  React.useEffect(() => {
    let cancelled = false;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // three.js is loaded after first paint so it never blocks the headline.
    import('./qubiScene')
      .then(({ mountQubi }) => {
        if (cancelled || !hostRef.current) return;
        handleRef.current = mountQubi(hostRef.current, { still });
        setStatus('ready');
      })
      .catch(() => !cancelled && setStatus('unsupported'));
    return () => {
      cancelled = true;
      handleRef.current?.dispose();
      handleRef.current = null;
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />
      {status !== 'ready' && (
        <div className="absolute inset-0 grid place-items-center">
          <QubiFace className={`h-32 w-32 ${status === 'loading' ? 'qubi-float' : ''}`} />
        </div>
      )}
      <button
        type="button"
        className="absolute inset-[14%] cursor-pointer rounded-full"
        aria-label="Say hello to Qubi, the Qubtic guide robot"
        onClick={() => {
          handleRef.current?.cheer();
          window.dispatchEvent(new Event(OPEN_QUBI_EVENT));
        }}
      />
      <div className="qubi-float pointer-events-none absolute right-0 top-2 rounded-2xl rounded-br-sm border border-[#164E33]/15 bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#164E33] shadow-lg backdrop-blur-md sm:top-6">
        Hi, I&apos;m Qubi. Tap me!
      </div>
    </div>
  );
}
