import './page.styles.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { estateLinks } from '@/data/estate';

export const metadata: Metadata = {
  title: 'Qubtic Estate | Real Estate CRM',
  description:
    'Qubtic Estate is a real estate CRM for customers, properties, site visits, sales, commissions, money and your team. Try the live demo without signing up.',
  alternates: {
    canonical: 'https://qubtic.tech/estate',
  },
};

const features = [
  {
    title: 'Sales pipeline',
    text: 'Every customer sits at a clear stage, from new lead to closed deal. Move them forward and call, message or email from the same row.',
    points: ['Overdue follow-ups marked in red', 'Budget totals for each stage', 'Export to CSV'],
    image: '/images/estate/pipeline.webp',
    alt: 'Qubtic Estate pipeline with customer counts and budgets for each stage',
  },
  {
    title: 'Money',
    text: 'Record booking money, instalments and expenses, and see what each buyer still has to pay.',
    points: ['Money in and money out', 'Still to collect, buyer by buyer', 'Cash balance at a glance'],
    image: '/images/estate/money.webp',
    alt: 'Qubtic Estate money page listing buyer payments and expenses',
  },
  {
    title: 'Team',
    text: 'Set a monthly target for each agent and see who is ahead, who has overdue calls and who needs help.',
    points: ['Monthly sales targets', 'Open and overdue follow-ups', 'Site visits for each agent'],
    image: '/images/estate/team.webp',
    alt: 'Qubtic Estate team page with sales targets for each agent',
  },
  {
    title: 'Commissions',
    text: 'Each sale shows the company commission and the agent share, so payouts are never a guess.',
    points: ['Commission on every sale', 'Paid and unpaid payouts', 'Closed deals with no sale are flagged'],
    image: '/images/estate/commissions.webp',
    alt: 'Qubtic Estate commissions table with sale price, commission and agent payout',
  },
];

const extras = [
  { title: 'Properties', text: 'Keep every listing with its size, price, area and status.' },
  { title: 'Site visits', text: 'Log each visit and see visits for today, this month and in total.' },
  { title: 'Tasks', text: 'Assign work to agents and tick it off from the dashboard.' },
  { title: 'Daily reports', text: 'Agents report their day and managers read it in one place.' },
  { title: 'Alerts', text: 'Follow-ups and tasks that are due sit on top of the dashboard.' },
  { title: 'User access', text: 'Super admin, admin and agent accounts each see their own menu.' },
];

const roles = [
  { title: 'Super Admin', text: 'The whole business: team, reports and every lead.', href: estateLinks.superAdminDemo },
  { title: 'Admin', text: 'Run sales: customers, tasks and site visits.', href: estateLinks.adminDemo },
  { title: 'Agent', text: 'My leads, my follow-ups and my day.', href: estateLinks.agentDemo },
];

export default function EstatePage() {
  return (
    <div className="estate">
      <section className="estate__hero">
        <p className="estate__eyebrow">Qubtic Estate · Real estate CRM</p>
        <h1 className="estate__title">Never lose a property lead to a missed follow-up.</h1>
        <p className="estate__lead">
          Customers, properties, site visits, sales, commissions and your whole team, in one place.
        </p>
        <div className="estate__actions">
          <a href={estateLinks.demo} target="_blank" rel="noopener noreferrer" className="estate__btn estate__btn--solid">
            Try the live demo
            <ArrowUpRight aria-hidden="true" className="estate__btn-icon" />
          </a>
          <Link href="/contact" className="estate__btn estate__btn--line">
            Talk to us
          </Link>
        </div>
        <p className="estate__note">
          No sign-up or password for the demo. Already a customer?{' '}
          <a href={estateLinks.app} target="_blank" rel="noopener noreferrer" className="estate__link">
            Sign in
          </a>
        </p>
      </section>

      <div className="estate__features">
        {features.map((feature) => (
          <section key={feature.title} className="estate__feature">
            <div className="estate__feature-copy">
              <h2 className="estate__heading">{feature.title}</h2>
              <p className="estate__text">{feature.text}</p>
              <ul className="estate__points">
                {feature.points.map((point) => (
                  <li key={point} className="estate__point">
                    <Check aria-hidden="true" className="estate__point-icon" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <Image
              src={feature.image}
              alt={feature.alt}
              width={1515}
              height={947}
              sizes="(max-width: 960px) 100vw, 720px"
              className="estate__shot"
            />
          </section>
        ))}
      </div>

      <section className="estate__extras">
        <h2 className="estate__heading">Also included</h2>
        <ul className="estate__grid">
          {extras.map((extra) => (
            <li key={extra.title} className="estate__card">
              <h3 className="estate__card-title">{extra.title}</h3>
              <p className="estate__card-text">{extra.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="estate__demo">
        <h2 className="estate__demo-title">Try it as your own role</h2>
        <p className="estate__demo-lead">The demo runs on sample data. Pick a role and look around.</p>
        <div className="estate__roles">
          {roles.map((role) => (
            <a key={role.title} href={role.href} target="_blank" rel="noopener noreferrer" className="estate__role">
              <span className="estate__role-title">
                Demo as {role.title}
                <ArrowUpRight aria-hidden="true" className="estate__btn-icon" />
              </span>
              <span className="estate__role-text">{role.text}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
