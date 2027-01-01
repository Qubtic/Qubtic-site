import './HomeFaq.css';
import Link from 'next/link';

const questions: [string, string][] = [
  ['What does Qubtic build?', 'Websites and online stores, web and mobile apps, SaaS products, CRM and ERP systems, and AI solutions. We also offer SEO, marketing, website audits and security checks.'],
  ['Which website platforms do you work with?', 'WordPress, Shopify, Wix, Webflow and Framer, plus custom websites in React, Next.js and JavaScript.'],
  ['Can you improve a website I already have?', 'Yes. We can audit it first, then fix what matters, redesign it or move it to another platform.'],
  ['How do we start?', 'Send us a short message about your business and what you need. We reply by email with questions and a suggested next step.'],
  ['Do I own what you build?', 'Yes. The code is yours once the project is paid for.'],
];

export function HomeFaq() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  };

  return (
    <section className="hf" aria-labelledby="hf-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div>
        <h2 id="hf-title">Questions people ask before they start</h2>
        <p>Have a different one? <Link href="/contact">Ask us</Link>.</p>
      </div>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question} name="home-faq">
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
