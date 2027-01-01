'use client';
import './QubiAssistant.styles.css';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Volume2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { QubiContactForm, type SendState } from './QubiContactForm';
import './QubiContact.css';
import { QubiRobot3D } from './QubiRobot3D';
import { useQubiGuide } from './useQubiGuide';
import './QubiGuide.css';
import { Love, useFlight } from './LiveQubi';
import { giggle } from './qubiVoice';
import { READING_EVENT } from '@/components/blog/ArticleReader';

/** A scripted site guide. It only points at real pages and makes no AI calls. */
const topics = [
  {
    id: 'services',
    question: 'What do you build?',
    answer: 'Websites, web and mobile apps, custom software, CRM and ERP, AI and automation, SEO, marketing, audits and security.',
    link: { href: '/services', label: 'See services' },
  },
  {
    id: 'pricing',
    question: 'What does it cost?',
    answer: 'It depends on scope. Tell us what you need and we will send you a price.',
    form: 'Ask for a quote',
  },
  {
    id: 'work',
    question: 'Show me your work',
    answer: 'Here are some of the products we have built.',
    link: { href: '/portfolio', label: 'View work' },
  },
  {
    id: 'start',
    question: 'I want to start a project',
    answer: 'Great! Tell us about it and the team will get back to you.',
    form: 'Get in touch',
  },
];

const HIDDEN_ON = ['/admin', '/auth', '/billing', '/framer/auth', '/portfolio/admin'];

export function QubiAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [contact, setContact] = React.useState(false);
  const [sendState, setSendState] = React.useState<SendState>('idle');
  const [asked, setAsked] = React.useState<string[]>([]);
  const [hover, setHover] = React.useState(false);
  const [joy, setJoy] = React.useState(0);
  const logRef = React.useRef<HTMLDivElement>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const hidden = HIDDEN_ON.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  const [reading, setReading] = React.useState(false);
  const guide = useQubiGuide(pathname, open || hidden || reading);
  // No swooping while Qubi is busy reading an article aloud.
  const flight = useFlight(reading ? -1 : guide.index);

  React.useEffect(() => {
    const onReading = (event: Event) => setReading((event as CustomEvent<boolean>).detail);
    window.addEventListener(READING_EVENT, onReading);
    return () => window.removeEventListener(READING_EVENT, onReading);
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
              <span className="qc-portrait">
                <QubiRobot3D portrait mood={sendState === 'sending' ? 'think' : sendState === 'sent' ? 'cheer' : 'wave'} talking={false} flying={false} part={-1} />
              </span>
              <div className="x-qubi-assistant-div-5">
                <p className="x-qubi-assistant-p-6">Qubi</p>
                <p className="x-qubi-assistant-p-7">Quick guide to Qubtic</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close guide" className="x-qubi-assistant-button-8">
                <X className="x-qubi-assistant-x-9" />
              </button>
            </div>
            {contact ? (
              <QubiContactForm onState={setSendState} onBack={() => { setContact(false); setSendState('idle'); }} />
            ) : (
            <>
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
                      {topic.link ? (
                        <Link href={topic.link.href} onClick={() => setOpen(false)} className="x-qubi-assistant-link-13">
                          {topic.link.label}
                          <ArrowUpRight className="x-qubi-assistant-arrow-up-right-14" />
                        </Link>
                      ) : (
                        <button type="button" onClick={() => setContact(true)} className="x-qubi-assistant-link-13">
                          {topic.form}
                          <ArrowRight className="x-qubi-assistant-arrow-up-right-14" />
                        </button>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
            <div className="x-qubi-assistant-div-15">
                <button type="button" onClick={() => setContact(true)} className="qc-cta">Contact us</button>
                {guide.quiet && (
                  <button type="button" onClick={() => { guide.hush(false); setOpen(false); }} className="x-qubi-assistant-button-16">Start the tour again</button>
                )}
                {remaining.map((topic) => (
                  <button key={topic.id} type="button" onClick={() => setAsked((current) => [...current, topic.id])} className="x-qubi-assistant-button-16">
                    {topic.question}
                  </button>
                ))}
            </div>
            </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {guide.shown && !open && !reading && (
          <motion.div
            key={guide.text}
            initial={{ opacity: 0, y: 14, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="qg-bubble"
          >
            <button type="button" className="qg-close" aria-label="Stop the tour" onClick={() => guide.hush(true)}>
              <X size={14} />
            </button>
            <p className="qg-text" aria-hidden="true">{guide.text.slice(0, guide.typed)}</p>
            <p className="qg-sr" role="status">{guide.text}</p>
            <div className="qg-actions">
              {guide.total > 1 && (
                <button type="button" className="qg-next" onClick={guide.next}>
                  {guide.index === guide.total - 1 ? 'Back to top' : 'Next'} <ArrowRight size={13} />
                </button>
              )}
              <button type="button" onClick={guide.speak} aria-label="Read this aloud">
                <Volume2 size={14} />
              </button>
              {guide.total > 1 && <span className="qg-count">{guide.index + 1} of {guide.total}</span>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={toggleRef}
        type="button"
        onClick={() => { giggle(); setJoy((count) => count + 1); setOpen((value) => !value); }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        aria-expanded={open}
        aria-label={open ? 'Close Qubi guide' : 'Open Qubi guide'}
        className={`qg-button ${flight.className}`}
        data-flying={guide.flying}
      >
        <QubiRobot3D mood={guide.mood} talking={guide.talking || reading} flying={guide.flying || flight.flying} part={guide.index} hover={hover} joy={joy} />
        <Love burst={joy} />
      </button>
    </div>
  );
}
