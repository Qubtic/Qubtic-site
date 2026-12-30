'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { QubiFace } from './QubiFace';
import { OPEN_QUBI_EVENT } from './QubiRobot';

/** A scripted site guide. It only points at real pages and makes no AI calls. */
const topics = [
  {
    id: 'services',
    question: 'What do you build?',
    answer: 'Websites and web apps, SaaS platforms, Shopify apps, and Framer experiences.',
    link: { href: '/services', label: 'See services' },
  },
  {
    id: 'pricing',
    question: 'What does it cost?',
    answer: 'It depends on scope. The pricing page has our packages and an estimator.',
    link: { href: '/pricing', label: 'Open pricing' },
  },
  {
    id: 'work',
    question: 'Show me your work',
    answer: 'Here are some of the products we have designed and built.',
    link: { href: '/portfolio', label: 'View work' },
  },
  {
    id: 'start',
    question: 'I want to start a project',
    answer: 'Great! Tell us about it and the team will get back to you.',
    link: { href: '/contact', label: 'Contact us' },
  },
];

const HIDDEN_ON = ['/admin', '/auth', '/billing', '/framer/auth', '/portfolio/admin'];
const TEASER_KEY = 'qubtic_qubi_teaser';

export function QubiAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [teaser, setTeaser] = React.useState(false);
  const [asked, setAsked] = React.useState<string[]>([]);
  const logRef = React.useRef<HTMLDivElement>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const hidden = HIDDEN_ON.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  React.useEffect(() => {
    const show = () => {
      setOpen(true);
      setTeaser(false);
    };
    window.addEventListener(OPEN_QUBI_EVENT, show);
    let timer: number | undefined;
    if (!sessionStorage.getItem(TEASER_KEY)) {
      timer = window.setTimeout(() => {
        setTeaser(true);
        sessionStorage.setItem(TEASER_KEY, '1');
      }, 7000);
    }
    return () => {
      window.removeEventListener(OPEN_QUBI_EVENT, show);
      window.clearTimeout(timer);
    };
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  React.useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [asked]);

  if (hidden) return null;

  const remaining = topics.filter((topic) => !asked.includes(topic.id));

  return (
    <div className="fixed bottom-4 right-4 z-[900] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Qubi, the Qubtic site guide"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            className="w-[min(340px,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-[#164E33]/15 bg-[#F7F4ED] shadow-[0_24px_60px_rgba(8,36,23,0.25)]"
          >
            <div className="flex items-center gap-3 bg-[#0E3825] px-4 py-3 text-white">
              <QubiFace className="h-10 w-10" />
              <div className="flex-1">
                <p className="text-sm font-semibold">Qubi</p>
                <p className="text-[11px] text-white/60">Quick guide to Qubtic</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close guide" className="rounded-full p-1.5 hover:bg-white/10">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div ref={logRef} aria-live="polite" className="max-h-[45vh] space-y-3 overflow-y-auto p-4 text-sm">
              <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[#141915] shadow-xs">
                Hi there! What can I help you find?
              </p>
              {asked.map((id) => {
                const topic = topics.find((item) => item.id === id)!;
                return (
                  <React.Fragment key={id}>
                    <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-[#164E33] px-3.5 py-2.5 text-white">{topic.question}</p>
                    <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[#141915] shadow-xs">
                      <p>{topic.answer}</p>
                      <Link href={topic.link.href} onClick={() => setOpen(false)} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#164E33] underline">
                        {topic.link.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
            {remaining.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-[#164E33]/10 p-3">
                {remaining.map((topic) => (
                  <button key={topic.id} type="button" onClick={() => setAsked((current) => [...current, topic.id])} className="rounded-full border border-[#164E33]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#164E33] transition-colors hover:bg-[#164E33] hover:text-white">
                    {topic.question}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {teaser && !open && (
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="flex max-w-[250px] items-start gap-2 rounded-2xl rounded-br-sm border border-[#164E33]/15 bg-white px-4 py-3 text-xs text-[#141915] shadow-xl">
          <button type="button" className="text-left" onClick={() => { setOpen(true); setTeaser(false); }}>
            Planning a project? I can point you to the right place.
          </button>
          <button type="button" aria-label="Dismiss" onClick={() => setTeaser(false)} className="text-[#164E33]/50">
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={() => { setOpen((value) => !value); setTeaser(false); }}
        aria-expanded={open}
        aria-label={open ? 'Close Qubi guide' : 'Open Qubi guide'}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#CCFF00] shadow-[0_12px_30px_rgba(8,36,23,0.3)] transition-transform hover:scale-110 sm:h-16 sm:w-16"
      >
        <QubiFace className="h-10 w-10 sm:h-12 sm:w-12" />
      </button>
    </div>
  );
}
