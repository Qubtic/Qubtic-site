import './ProductStory.css';

import Link from 'next/link';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import type { ProductPage } from '@/data/productPages';

/** What the product is, what it does and how it works. */
export function ProductStory({ page }: { page: ProductPage }) {
  return (
    <div className="product-story" id="details">
      <section>
        <p className="product-eyebrow">Who it helps</p>
        <h2>Made for people like you</h2>
        <ul className="product-grid">
          {page.audience.map(([title, text]) => (
            <li key={title} className="product-card product-card--soft">
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <p className="product-eyebrow">Features</p>
        <h2>What you get</h2>
        <ul className="product-grid">
          {page.features.map(([title, text]) => (
            <li key={title} className="product-card">
              <span className="product-icon">
                <Check aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={page.example ? 'product-band product-band--split' : 'product-band'}>
        <div>
          <p className="product-eyebrow">How it works</p>
          <h2>From start to first result</h2>
          <ol className="product-steps">
            {page.steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
        {page.example && (
          <figure className="product-chat">
            <figcaption>Example conversation</figcaption>
            {page.example.map(([who, text]) => (
              <p key={text} className={`product-bubble product-bubble--${who}`}>
                {text}
              </p>
            ))}
          </figure>
        )}
      </section>
    </div>
  );
}

/** Options, questions and the invitation to get in touch. */
export function ProductClose({ page }: { page: ProductPage }) {
  return (
    <div className="product-story">
      <section>
        <p className="product-eyebrow">Made to fit</p>
        <h2>What we can add for you</h2>
        <ul className="product-chips">
          {page.tailor.map((item) => (
            <li key={item}>
              <Plus aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <p className="product-eyebrow">Questions</p>
        <h2>Before you ask</h2>
        <div className="product-faq">
          {page.faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="product-cta">
        <h2>{page.cta.title}</h2>
        <p>{page.cta.text}</p>
        <Link href="/contact" className="product-button">
          {page.cta.button}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
