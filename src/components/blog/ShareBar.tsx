'use client';
import './ArticleTools.css';

import { useState } from 'react';
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { Check, Link2 } from 'lucide-react';

export function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const networks = [
    { name: 'Facebook', key: 'facebook', Icon: FaFacebookF, href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: 'X', key: 'x', Icon: FaXTwitter, href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { name: 'LinkedIn', key: 'linkedin', Icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: 'WhatsApp', key: 'whatsapp', Icon: FaWhatsapp, href: `https://wa.me/?text=${t}%20${u}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link', url);
    }
  };

  return (
    <div className="share-bar" role="group" aria-label="Share this article">
      <span>Share</span>
      {networks.map(({ name, key, Icon, href }) => (
        <a key={key} className={`share-button share-button--${key}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`} title={name}>
          <Icon aria-hidden="true" />
        </a>
      ))}
      <button type="button" className="share-button share-button--copy" onClick={copy} aria-label="Copy link" title="Copy link">
        {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
      </button>
      <span className="share-note" aria-live="polite">{copied ? 'Link copied' : ''}</span>
    </div>
  );
}
