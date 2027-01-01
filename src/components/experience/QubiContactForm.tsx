'use client';

import * as React from 'react';
import { ArrowLeft, CheckCircle2, Send } from 'lucide-react';

export type SendState = 'idle' | 'sending' | 'sent';

/** The short contact form inside Qubi. The server checks everything again before sending. */
export function QubiContactForm({ onBack, onState }: { onBack: () => void; onState: (state: SendState) => void }) {
  const [state, setState] = React.useState<SendState>('idle');
  const [error, setError] = React.useState('');
  const first = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => first.current?.focus(), []);

  const change = (next: SendState) => {
    setState(next);
    onState(next);
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setError('');
    change('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (response.ok && result.success) return change('sent');
      setError(result.message);
    } catch {
      setError('Your message did not send. Check your connection or email hello@qubtic.tech.');
    }
    change('idle');
  };

  if (state === 'sent') {
    return (
      <div className="qc-done" role="status">
        <CheckCircle2 size={34} aria-hidden="true" />
        <p className="qc-done-title">Message sent</p>
        <p>Thank you. We will reply to your email.</p>
        <button type="button" onClick={onBack} className="qc-back">
          <ArrowLeft size={14} /> Back to Qubi
        </button>
      </div>
    );
  }

  return (
    <form className="qc-form" onSubmit={submit}>
      <button type="button" onClick={onBack} className="qc-back">
        <ArrowLeft size={14} /> Back
      </button>
      <label>
        Your name
        <input ref={first} name="name" required minLength={2} maxLength={80} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required maxLength={254} autoComplete="email" />
      </label>
      <label>
        How can we help?
        <textarea name="message" required minLength={10} maxLength={4000} rows={3} />
      </label>
      {/* Left empty by people; automated form fillers tend to complete it. */}
      <input name="website" className="qc-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && <p className="qc-error" role="alert">{error}</p>}
      <button type="submit" className="qc-send" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send message'} <Send size={14} />
      </button>
      <p className="qc-note">We use your details only to reply to you.</p>
    </form>
  );
}
