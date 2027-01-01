import './page.styles.css';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Gem, Handshake, Plus, Target } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { serviceCatalog, serviceGroups } from '@/data/serviceCatalog';

const groupNotes: Record<(typeof serviceGroups)[number], string> = {
  'Websites and CMS': 'A site people can read quickly and your team can edit.',
  'Apps and custom software': 'Products and internal tools built around how you work.',
  'AI and business systems': 'Less repeated work, and one place for your records.',
  Growth: 'Help the right people find you and get in touch.',
  'Audit and security': 'Find what is wrong and what to fix first.',
};

const steps = [
  { name: 'Discovery', text: 'We learn what your business does, who your customers are and what the work needs to achieve.' },
  { name: 'Plan', text: 'We agree what is included, the timeline and the price before anything is built.' },
  { name: 'Build', text: 'We build in small steps and share progress, so you can correct us early.' },
  { name: 'Launch', text: 'We test it, put it online and show your team how to manage it.' },
];

const products = [
  { slug: 'qubtic-estate', title: 'Qubtic Estate', image: '/images/estate/pipeline.webp', text: 'A CRM for property businesses: customers, site visits, sales, commissions and teams.' },
  { slug: 'ai-help-desk', title: 'AI Help Desk', image: '/images/projects/ai-help-desk.svg', text: 'An assistant that answers questions from your own documents.' },
  { slug: 'mail-marketing-saas', title: 'Mail Marketing SaaS', image: '/images/projects/mail-marketing.svg', text: 'Software for sending email campaigns and following up with contacts.' },
  { slug: 'bookify', title: 'Bookify', image: '/images/projects/bookify-full.png', text: 'Intercity bus tickets: search trips, pick seats, pay online and keep an e-ticket.' },
];

const values = [
  { icon: Gem, title: 'Quality work', text: 'We write tidy code and test on phones and computers before we hand anything over.' },
  { icon: Handshake, title: 'Honest advice', text: 'We tell you what you need and what you do not, and we do not promise results no one can guarantee.' },
  { icon: Target, title: 'Your goals first', text: 'Every feature should help you win customers, save time or serve people better.' },
  { icon: BookOpen, title: 'Plain language', text: 'We explain our work without jargon, so you can make decisions with confidence.' },
];

const faq = [
  { question: 'What does Qubtic do?', answer: 'Qubtic is a software studio. We build websites, web and mobile apps, CRM and ERP systems, AI features and automations, and we help businesses get found through SEO and marketing. We also make our own products.' },
  { question: 'Who do you work with?', answer: 'Businesses that need a website, an online product or a system to run their daily work. You do not need a technical team. Tell us the problem in your own words and we will suggest where to start.' },
  { question: 'How does a project start?', answer: 'Send us a message through the contact page. We ask a few questions, then agree what is included, the timeline and the price before building.' },
  { question: 'Who owns the code?', answer: 'You do, once the project is paid in full.' },
  { question: 'Do you help after launch?', answer: 'Yes. We offer maintenance, updates and support after the work goes live.' },
  { question: 'Can you improve something we already have?', answer: 'Yes. We can audit, fix, rebuild or extend an existing website or app. We keep what works.' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function AboutPage() {
  return (
    <div className="about">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />

      <header className="about-wrap about-hero">
        <div>
          <h1>Software that helps <span>businesses grow</span></h1>
          <p className="about-lead">
            Qubtic builds websites, web and mobile apps, CRM and ERP systems and automations. We also help businesses get found through SEO and marketing. We make our own products too, so we know what it takes to run one.
          </p>
          <div className="about-actions">
            <Button href="/contact" variant="forest" size="lg">
              <span>Talk to us</span>
              <ArrowUpRight size={18} />
            </Button>
            <Link href="/portfolio" className="about-link">See our work</Link>
          </div>
        </div>
        <div className="about-art">
          <Image src="/images/about.gif" alt="Animated illustration of Qubtic at work" fill unoptimized priority sizes="(max-width: 900px) 100vw, 460px" />
        </div>
      </header>

      <section className="about-wrap about-story">
        <h2>Why we build our own products</h2>
        <div>
          <p>
            Building for a client is one thing. Running a product is another: people sign in, forget passwords, ask for changes and expect it to work every day.
          </p>
          <p>
            We make our own software so that we meet those problems ourselves. We have published Framer plugins and a template on the Framer Marketplace, a Wix app, and Qubtic Estate, our CRM for property businesses.
          </p>
          <p className="about-quote">Good software should be easy to use, work reliably and earn its place in your business.</p>
        </div>
      </section>

      <section className="about-wrap">
        <h2>What we can do for you</h2>
        <div className="about-groups">
          {serviceGroups.map((group) => (
            <div key={group} className="about-group">
              <div>
                <h3>{group}</h3>
                <p>{groupNotes[group]}</p>
              </div>
              <ul>
                {serviceCatalog.filter((item) => item.group === group).map((item) => (
                  <li key={item.slug}>
                    <Link href={`/services/${item.slug}`}>
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.shortDescription}</small>
                      </span>
                      <ArrowUpRight size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="about-process">
        <div className="about-wrap">
          <h2>How a project goes</h2>
          <ol>
            {steps.map((step) => (
              <li key={step.name}>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-wrap">
        <h2>What we have built</h2>
        <div className="about-products">
          {products.map((product) => (
            <Link key={product.slug} href={`/portfolio/${product.slug}`} className="about-product">
              <div className="about-shot">
                <Image src={product.image} alt={`${product.title} preview`} fill unoptimized={product.image.endsWith('.svg')} sizes="(max-width: 700px) 100vw, 620px" />
              </div>
              <h3>{product.title}</h3>
              <p>{product.text}</p>
            </Link>
          ))}
        </div>
        <Link href="/portfolio" className="about-link">See all our work</Link>
      </section>

      <section className="about-wrap">
        <h2>What you can expect</h2>
        <ul className="about-values">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon size={24} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-wrap about-faq">
        <h2>Common questions</h2>
        <div>
          {faq.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <Plus size={18} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="about-wrap">
        <div className="about-cta">
          <h2>Have something in mind?</h2>
          <p>Tell us what you want to build or improve, and we will reply by email.</p>
          <Button href="/contact" variant="forest" size="lg">
            <span>Contact us</span>
            <ArrowUpRight size={18} />
          </Button>
        </div>
      </section>
    </div>
  );
}
