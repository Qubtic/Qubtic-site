'use client';
import * as React from 'react';
import { currentStep, readSteps, type Step } from './qubiScript';
import { sayAloud } from './qubiVoice';

const QUIET_KEY = 'qubtic_qubi_quiet';
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Follows the page: which part is on screen, what Qubi has typed so far, and whether the page is moving. */
export function useQubiGuide(pathname: string, paused: boolean) {
  const [steps, setSteps] = React.useState<Step[]>([]);
  const [index, setIndex] = React.useState(-1);
  const [typed, setTyped] = React.useState(0);
  const [shown, setShown] = React.useState(false);
  const [quiet, setQuiet] = React.useState(false);
  const [flying, setFlying] = React.useState(false);
  const step = steps[index];
  const text = step?.text ?? '';

  React.useEffect(() => {
    let list: Step[] = [];
    let landing: number | undefined;
    const look = () => setIndex(currentStep(list));
    // Pages can finish loading late, so the list of parts is read again now and then.
    const read = () => {
      list = readSteps(pathname);
      setSteps(list);
      look();
    };
    const onScroll = () => {
      setFlying(true);
      window.clearTimeout(landing);
      landing = window.setTimeout(() => setFlying(false), 220);
      look();
    };
    const first = window.setTimeout(() => {
      setQuiet(sessionStorage.getItem(QUIET_KEY) === '1');
      read();
    }, 900);
    const again = window.setInterval(read, 2500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(landing);
      window.clearInterval(again);
      window.removeEventListener('scroll', onScroll);
      setSteps([]);
      setIndex(-1);
    };
  }, [pathname]);

  // Type the new line out, then tuck the bubble away so it does not sit over the page.
  React.useEffect(() => {
    if (!text || quiet || paused) return;
    let count = still() ? text.length : 0;
    let hide: number | undefined;
    const typing = window.setInterval(() => {
      count = Math.min(text.length, count + 2);
      setTyped(count);
      setShown(true);
      if (count < text.length) return;
      window.clearInterval(typing);
      hide = window.setTimeout(() => setShown(false), window.innerWidth < 640 ? 5000 : 9000);
    }, 30);
    return () => {
      window.clearInterval(typing);
      window.clearTimeout(hide);
      window.speechSynthesis?.cancel();
      setShown(false);
    };
  }, [text, quiet, paused]);

  const hush = (value: boolean) => {
    sessionStorage.setItem(QUIET_KEY, value ? '1' : '0');
    setQuiet(value);
  };

  const next = () => {
    const target = steps[(index + 1) % steps.length];
    if (target) window.scrollTo({ top: target.top(), behavior: still() ? 'auto' : 'smooth' });
  };

  // Some browsers load their voices only after the first time they are asked.
  React.useEffect(() => {
    window.speechSynthesis?.getVoices();
  }, []);

  // Only speaks when the visitor asks for it.
  const speak = () => sayAloud(text);

  return {
    text, typed, shown, quiet, flying, index,
    total: steps.length,
    mood: step?.mood ?? 'wave',
    talking: shown && typed < text.length,
    hush, next, speak,
  };
}
