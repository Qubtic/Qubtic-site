'use client';
import './ArticleTools.css';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Square } from 'lucide-react';
import { pickVoice } from '@/components/experience/qubiVoice';

/** Sent on `window` so the Qubi robot can talk while the article is read. */
export const READING_EVENT = 'qubi:reading';

const PARTS = '.article-answer p, .article-body h2, .article-body h3, .article-body p, .article-body li, .article-body tr, .article-faq h2, .article-faq summary, .article-faq details p';
const SPEEDS = [0.8, 1, 1.25, 1.5];

type Sentence = { el: HTMLElement; start: number; text: string };

/** The article as a list of sentences, in reading order. Short pieces also avoid browsers cutting speech off. */
function collect(): Sentence[] {
  return Array.from(document.querySelectorAll<HTMLElement>(PARTS)).flatMap((el) =>
    Array.from((el.textContent || '').matchAll(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?]|$)/g))
      .filter((match) => /[\p{L}\p{N}]/u.test(match[0]))
      .map((match) => ({ el, start: match.index, text: match[0] })),
  );
}

/** A range over part of an element's text, used to paint the highlight without changing the page. */
function rangeOf(el: HTMLElement, start: number, end: number) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let seen = 0;
  let begun = false;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const length = node.textContent?.length ?? 0;
    if (!begun && seen + length > start) {
      range.setStart(node, start - seen);
      begun = true;
    }
    if (begun && seen + length >= end) {
      range.setEnd(node, end - seen);
      return range;
    }
    seen += length;
  }
  return null;
}

function paint(name: string, range: Range | null) {
  if (typeof Highlight === 'undefined' || !CSS.highlights) return;
  if (range) CSS.highlights.set(name, new Highlight(range));
  else CSS.highlights.delete(name);
}

const clearMarks = () => {
  paint('reading-sentence', null);
  paint('reading-word', null);
  document.querySelectorAll('.is-reading').forEach((el) => el.classList.remove('is-reading'));
};

const announce = (reading: boolean) => window.dispatchEvent(new CustomEvent(READING_EVENT, { detail: reading }));

export function ArticleReader() {
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const list = useRef<Sentence[]>([]);
  const position = useRef(0);
  const rate = useRef(1);
  // Every stop or restart gets a new number, so events from cancelled speech are ignored.
  const run = useRef(0);

  const halt = () => {
    run.current += 1;
    window.speechSynthesis?.cancel();
    announce(false);
  };

  const finish = () => {
    halt();
    clearMarks();
    position.current = 0;
    setProgress(0);
    setState('idle');
  };

  const say = (id: number) => {
    if (id !== run.current) return;
    const sentence = list.current[position.current];
    if (!sentence) return finish();
    const { el, start, text } = sentence;

    clearMarks();
    const details = el.closest('details');
    if (details) details.open = true;
    el.classList.add('is-reading');
    paint('reading-sentence', rangeOf(el, start, start + text.length));
    const box = el.getBoundingClientRect();
    if (box.top < 160 || box.bottom > window.innerHeight - 160) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
    setProgress((position.current + 1) / list.current.length);

    const line = new SpeechSynthesisUtterance(text);
    const voice = pickVoice(window.speechSynthesis.getVoices());
    if (voice) line.voice = voice;
    line.lang = voice?.lang ?? 'en-US';
    line.rate = rate.current;
    // Not every voice reports word positions; the sentence highlight works regardless.
    line.onboundary = (event) => {
      if (id !== run.current || event.name !== 'word') return;
      const length = text.slice(event.charIndex).match(/^\S+/)?.[0].length ?? 0;
      paint('reading-word', rangeOf(el, start + event.charIndex, start + event.charIndex + length));
    };
    line.onend = () => {
      if (id !== run.current) return;
      position.current += 1;
      say(id);
    };
    line.onerror = () => {
      if (id === run.current) finish();
    };
    window.speechSynthesis.speak(line);
  };

  const play = () => {
    if (!window.speechSynthesis) return;
    if (state === 'idle') list.current = collect();
    halt();
    const id = run.current;
    setState('playing');
    announce(true);
    // The robot stops its own speech first, so the article starts a moment later.
    window.setTimeout(() => say(id), 200);
  };

  const pause = () => {
    halt();
    setState('paused');
  };

  const changeSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    rate.current = next;
    setSpeed(next);
    if (state === 'playing') play();
  };

  // Stop speaking when the visitor leaves the article.
  useEffect(
    () => () => {
      run.current += 1;
      window.speechSynthesis?.cancel();
      clearMarks();
      announce(false);
    },
    [],
  );

  return (
    <div className="reader" data-state={state}>
      <button type="button" className="reader-play" onClick={state === 'playing' ? pause : play}>
        {state === 'playing' ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        {state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : 'Listen with Qubi'}
      </button>
      <span className="reader-wave" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </span>
      <progress className="reader-progress" max={1} value={progress} aria-label="Reading progress" />
      <button type="button" className="reader-small" onClick={changeSpeed} aria-label={`Reading speed ${speed} times`}>
        {speed}×
      </button>
      {state !== 'idle' && (
        <button type="button" className="reader-small" onClick={finish} aria-label="Stop reading">
          <Square aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
