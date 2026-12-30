'use client';
import './QubiAssistant.styles.css';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { QubiFace } from './QubiFace';

/** A scripted site guide. It only points at real pages and makes no AI calls. */
const topics = [
  {
    id: 'services',
    question: 'What do you build?',
    answer: 'Websites, SaaS, mobile apps, AI chatbots, UI/UX design, Shopify, Framer, Wix and WordPress work, plus SEO and marketing.',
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
    let timer: number | undefined;
    if (!sessionStorage.getItem(TEASER_KEY)) {
      timer = window.setTimeout(() => {
        setTeaser(true);
        sessionStorage.setItem(TEASER_KEY, '1');
      }, 7000);
    }
    return () => window.clearTimeout(timer);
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
    <div className="x-qubi-assistant-div-1">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Qubi, the Qubtic site guide"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            className="x-qubi-assistant-div-2"
          >
            <div className="x-qubi-assistant-div-3">
              <QubiFace className="x-qubi-assistant-qubi-face-4" />
              <div className="x-qubi-assistant-div-5">
                <p className="x-qubi-assistant-p-6">Qubi</p>
                <p className="x-qubi-assistant-p-7">Quick guide to Qubtic</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close guide" className="x-qubi-assistant-button-8">
                <X className="x-qubi-assistant-x-9" />
              </button>
            </div>
            <div ref={logRef} aria-live="polite" className="x-qubi-assistant-div-10">
              <p className="x-qubi-assistant-p-11">
                Hi there! What can I help you find?
              </p>
              {asked.map((id) => {
                const topic = topics.find((item) => item.id === id)!;
                return (
                  <React.Fragment key={id}>
                    <p className="x-qubi-assistant-p-12">{topic.question}</p>
                    <div className="x-qubi-assistant-p-11">
                      <p>{topic.answer}</p>
                      <Link href={topic.link.href} onClick={() => setOpen(false)} className="x-qubi-assistant-link-13">
                        {topic.link.label}
                        <ArrowUpRight className="x-qubi-assistant-arrow-up-right-14" />
                      </Link>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
            {remaining.length > 0 && (
              <div className="x-qubi-assistant-div-15">
                {remaining.map((topic) => (
                  <button key={topic.id} type="button" onClick={() => setAsked((current) => [...current, topic.id])} className="x-qubi-assistant-button-16">
                    {topic.question}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {teaser && !open && (
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="x-qubi-assistant-div-17">
          <button type="button" className="x-qubi-assistant-button-18" onClick={() => { setOpen(true); setTeaser(false); }}>
            Planning a project? I can point you to the right place.
          </button>
          <button type="button" aria-label="Dismiss" onClick={() => setTeaser(false)} className="x-qubi-assistant-button-19">
            <X className="x-qubi-assistant-x-20" />
          </button>
        </motion.div>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={() => { setOpen((value) => !value); setTeaser(false); }}
        aria-expanded={open}
        aria-label={open ? 'Close Qubi guide' : 'Open Qubi guide'}
        className="x-qubi-assistant-button-21"
      >
        <QubiFace className="x-qubi-assistant-qubi-face-22" />
      </button>
    </div>
  );
}
