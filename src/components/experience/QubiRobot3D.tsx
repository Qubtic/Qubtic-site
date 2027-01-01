'use client';
import * as React from 'react';
import { QubiFace } from './QubiFace';
import { QubiRobot } from './QubiRobot';
import type { QubiHandle, QubiState } from './qubiScene';
import type { Mood } from './qubiScript';

/**
 * The 3D robot. The 3D library loads after the page and the space stays empty until
 * then. The flat drawing only appears on a device that cannot show 3D.
 */
export function QubiRobot3D({ mood, talking, flying, part, hover, joy, portrait = false }: QubiState & { mood: Mood; portrait?: boolean }) {
  const host = React.useRef<HTMLSpanElement>(null);
  const handle = React.useRef<QubiHandle | null>(null);
  const latest = React.useRef<QubiState>({ mood, talking, flying, part, hover, joy });
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    let gone = false;
    import('./qubiScene')
      .then(({ mountQubi }) => {
        if (gone || !host.current) return;
        handle.current = mountQubi(host.current, { still: window.matchMedia('(prefers-reduced-motion: reduce)').matches, portrait });
        handle.current.set(latest.current);
      })
      .catch(() => setFailed(true));
    return () => {
      gone = true;
      handle.current?.dispose();
      handle.current = null;
    };
  }, [portrait]);

  React.useEffect(() => {
    latest.current = { mood, talking, flying, part, hover, joy };
    handle.current?.set(latest.current);
  }, [mood, talking, flying, part, hover, joy]);

  return (
    <span ref={host} className="q3" aria-hidden="true">
      {failed && (portrait ? <QubiFace /> : <QubiRobot mood={mood} talking={talking} flying={flying} />)}
    </span>
  );
}
