'use client';
import './QubeAuthDocsLayout.styles.css';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Search, 
  Sparkles, 
  ArrowUpRight, 
  Check, 
  Copy, 
  Menu, 
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { QubeAuthInstallModal } from './QubeAuthInstallModal';

const docNavigation = [
  {
    group: 'Getting Started',
    items: [
      { title: 'Overview & Architecture', href: '#overview' },
      { title: 'Quick Start (3-Minute Setup)', href: '#quickstart' },
      { title: 'Zero-Trust Security & RLS', href: '#security' },
    ],
  },
  {
    group: 'Database & Supabase',
    items: [
      { title: 'Supabase Project Setup', href: '#supabase-setup' },
      { title: 'Subscriptions SQL Schema', href: '#sql-subscriptions' },
      { title: 'Member Profiles SQL Schema', href: '#sql-profiles' },
      { title: 'Row Level Security Policies', href: '#rls-policies' },
    ],
  },
  {
    group: 'Monetization & Webhooks',
    items: [
      { title: 'Stripe Configuration', href: '#stripe-setup' },
      { title: 'Polar.sh Configuration', href: '#polar-setup' },
      { title: 'PaywallGuard Integration', href: '#paywall-guard' },
      { title: 'Customer Billing Portals', href: '#billing-portals' },
    ],
  },
  {
    group: 'Authentication Flows',
    items: [
      { title: 'Passwordless Magic Links', href: '#magic-links' },
      { title: '6-Digit Email & SMS OTP', href: '#otp-flows' },
      { title: 'WebAuthn Biometric Passkeys', href: '#passkeys' },
      { title: 'Enterprise SAML 2.0 / SSO', href: '#enterprise-sso' },
    ],
  },
  {
    group: 'Component Reference',
    items: [
      { title: 'All 30+ Framer Components', href: '#components' },
      { title: 'Design Presets & Tokens', href: '#presets' },
      { title: 'Client Environment Variables', href: '#env-vars' },
    ],
  },
];

export function QubeAuthDocsLayout() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = React.useState(false);
  const [copiedCodeSnippet, setCopiedCodeSnippet] = React.useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeSnippet(id);
    setTimeout(() => setCopiedCodeSnippet(null), 2000);
  };

  return (
    <div className="x-qube-auth-docs-layout-div-1">
      
      {/* Top Docs Banner */}
      <div className="x-qube-auth-docs-layout-div-2">
        <div className="x-qube-auth-docs-layout-div-3">
          <div className="x-qube-auth-docs-layout-div-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="x-qube-auth-docs-layout-button-5"
              aria-label="Toggle navigation"
            >
              {isMobileMenuOpen ? <X className="x-qube-auth-docs-layout-x-6" /> : <Menu className="x-qube-auth-docs-layout-x-6" />}
            </button>
            <Link
              href="/framer/qube-auth"
              className="x-qube-auth-docs-layout-link-7"
            >
              <div className="x-qube-auth-docs-layout-div-8">
                <Image
                  src="/images/qube-auth/qube-auth-logo.png"
                  alt="Qube Auth"
                  width={20}
                  height={20}
                  className="x-qube-auth-docs-layout-image-9"
                />
              </div>
              <span>Qube Auth Docs</span>
              <span className="x-qube-auth-docs-layout-span-10">
                v1.0.0
              </span>
            </Link>
          </div>

          <div className="x-qube-auth-docs-layout-div-4">
            <button
              type="button"
              onClick={() => setIsInstallModalOpen(true)}
              className="x-qube-auth-docs-layout-button-11"
            >
              <span>Install Plugin</span>
              <ArrowUpRight className="x-qube-auth-docs-layout-arrow-up-right-12" />
            </button>
          </div>
        </div>
      </div>

      <div className="x-qube-auth-docs-layout-div-13">
        
        {/* Desktop Sidebar Navigation */}
        <aside
          className={cn(
            'no-scrollbar x-qube-auth-docs-layout-aside-14',
            isMobileMenuOpen ? 'x-qube-auth-docs-layout-aside-15' : 'x-qube-auth-docs-layout-aside-16'
          )}
        >
          <div className="x-qube-auth-docs-layout-div-17">
            <span className="x-qube-auth-docs-layout-span-18">Documentation</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="x-qube-auth-docs-layout-button-19">
              <X className="x-qube-auth-docs-layout-x-6" />
            </button>
          </div>

          <div className="x-qube-auth-docs-layout-div-20">
            <Search className="x-qube-auth-docs-layout-search-21" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="x-qube-auth-docs-layout-input-22"
            />
          </div>

          <nav className="x-qube-auth-docs-layout-nav-23">
            {docNavigation.map((group) => (
              <div key={group.group}>
                <span className="x-qube-auth-docs-layout-span-24">
                  {group.group}
                </span>
                <ul className="x-qube-auth-docs-layout-ul-25">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <a
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="x-qube-auth-docs-layout-a-26"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Documentation Article Content */}
        <main className="x-qube-auth-docs-layout-main-27">
          
          {/* Overview */}
          <section id="overview" className="x-qube-auth-docs-layout-section-28">
            <span className="x-qube-auth-docs-layout-span-29">
              GETTING STARTED
            </span>
            <h1 className="x-qube-auth-docs-layout-h1-30">
              Qube Auth Documentation
            </h1>
            <p className="x-qube-auth-docs-layout-p-31">
              Qube Auth is the complete authentication, member management, and subscription monetization suite for Framer. Unlike generic auth widgets, Qube Auth connects directly to your own Supabase project, ensuring you retain 100% control and ownership over customer data and PostgreSQL tables.
            </p>

            <div className="x-qube-auth-docs-layout-div-32">
              <div>
                <span className="x-qube-auth-docs-layout-span-33">Database Target</span>
                <strong className="x-qube-auth-docs-layout-strong-34">Your Supabase Project</strong>
              </div>
              <div>
                <span className="x-qube-auth-docs-layout-span-33">Payment Engines</span>
                <strong className="x-qube-auth-docs-layout-strong-34">Stripe &amp; Polar.sh</strong>
              </div>
              <div>
                <span className="x-qube-auth-docs-layout-span-33">Bundle Payload</span>
                <strong className="x-qube-auth-docs-layout-strong-35">Zero External Dependencies</strong>
              </div>
            </div>
          </section>

          {/* Quick Start */}
          <section id="quickstart" className="x-qube-auth-docs-layout-section-36">
            <h2 className="x-qube-auth-docs-layout-h2-37">
              Quick Start in 3 Minutes
            </h2>
            <p className="x-qube-auth-docs-layout-p-38">
              Follow these three steps to deploy full authentication and paid member gating in your Framer project:
            </p>

            <ol className="x-qube-auth-docs-layout-ol-39">
              <li className="x-qube-auth-docs-layout-li-40">
                <span className="x-qube-auth-docs-layout-span-41">
                  1
                </span>
                <div>
                  <h3 className="x-qube-auth-docs-layout-h3-42">Install from Framer Marketplace</h3>
                  <p className="x-qube-auth-docs-layout-p-43">
                    Inside your Framer editor, press <kbd className="x-qube-auth-docs-layout-kbd-44">Cmd + K</kbd> or <kbd className="x-qube-auth-docs-layout-kbd-44">Ctrl + K</kbd>, search for <strong>&ldquo;Qube Auth&rdquo;</strong>, and launch the plugin.
                  </p>
                </div>
              </li>

              <li className="x-qube-auth-docs-layout-li-40">
                <span className="x-qube-auth-docs-layout-span-41">
                  2
                </span>
                <div>
                  <h3 className="x-qube-auth-docs-layout-h3-42">Enter Your Supabase Credentials</h3>
                  <p className="x-qube-auth-docs-layout-p-43">
                    Paste your HTTPS Supabase Project URL and your client-safe Publishable Key (or anon key). Click <strong>Test Connection</strong> to verify.
                  </p>
                </div>
              </li>

              <li className="x-qube-auth-docs-layout-li-40">
                <span className="x-qube-auth-docs-layout-span-41">
                  3
                </span>
                <div>
                  <h3 className="x-qube-auth-docs-layout-h3-42">Click Install Library &amp; Drag to Canvas</h3>
                  <p className="x-qube-auth-docs-layout-p-43">
                    The plugin generates <code className="x-qube-auth-docs-layout-code-45">Qube-Auth.tsx</code> into your <strong>Assets &rarr; Code</strong> panel. Drag any auth card or paywall guard onto your canvas and publish!
                  </p>
                </div>
              </li>
            </ol>
          </section>

          {/* Subscriptions SQL Schema */}
          <section id="sql-subscriptions" className="x-qube-auth-docs-layout-section-36">
            <div className="x-qube-auth-docs-layout-div-46">
              <div>
                <span className="x-qube-auth-docs-layout-span-47">
                  SUPABASE POSTGRESQL SCHEMA
                </span>
                <h2 className="x-qube-auth-docs-layout-h2-48">
                  Subscriptions Table &amp; RLS
                </h2>
              </div>

              <button
                type="button"
                onClick={() => handleCopy('sub', `-- Subscriptions SQL
create table if not exists public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  status text not null check (status in ('active', 'trialing', 'past_due', 'canceled', 'unpaid', 'incomplete')),
  tier text not null default 'starter',
  provider text not null default 'stripe',
  customer_id text,
  subscription_id text unique,
  current_period_end timestamptz,
  cancel_at_period_end boolean default false,
  created_at timestamptz default now() not null
);

alter table public.subscriptions enable row level security;

create policy "Users can view own subscription" 
  on public.subscriptions for select using (auth.uid() = user_id);`)}
                className="x-qube-auth-docs-layout-button-49"
              >
                {copiedCodeSnippet === 'sub' ? <Check className="x-qube-auth-docs-layout-arrow-up-right-12" /> : <Copy className="x-qube-auth-docs-layout-arrow-up-right-12" />}
                <span>{copiedCodeSnippet === 'sub' ? 'Copied' : 'Copy SQL'}</span>
              </button>
            </div>

            <p className="x-qube-auth-docs-layout-p-50">
              Execute this SQL in your Supabase project&apos;s SQL Editor. It creates the table queried by <code className="x-qube-auth-docs-layout-code-45">PaywallGuard</code> and locks mutations down with Row Level Security.
            </p>

            <pre className="x-qube-auth-docs-layout-pre-51">
{`create table if not exists public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  status text not null check (status in ('active', 'trialing', 'past_due', 'canceled', 'unpaid', 'incomplete')),
  tier text not null default 'starter',
  provider text not null default 'stripe', -- 'stripe' or 'polar'
  customer_id text,
  subscription_id text unique,
  current_period_end timestamptz,
  cancel_at_period_end boolean default false,
  created_at timestamptz default now() not null
);

-- Enable Row Level Security (Mandatory)
alter table public.subscriptions enable row level security;

-- Members can only view their own record
create policy "Users can view own subscription" 
  on public.subscriptions 
  for select 
  using (auth.uid() = user_id);`}
            </pre>
          </section>

          {/* PaywallGuard */}
          <section id="paywall-guard" className="x-qube-auth-docs-layout-section-36">
            <h2 className="x-qube-auth-docs-layout-h2-37">
              Using PaywallGuard on Framer Canvas
            </h2>
            <p className="x-qube-auth-docs-layout-p-50">
              Wrap any canvas layer or component with <code className="x-qube-auth-docs-layout-code-45">StripePaywallGuard</code> or <code className="x-qube-auth-docs-layout-code-45">PolarPaywallGuard</code>. When a visitor is signed out or their subscription status is not <code className="x-qube-auth-docs-layout-code-45">active</code> or <code className="x-qube-auth-docs-layout-code-45">trialing</code>, the paywall card replaces the content.
            </p>

            <pre className="x-qube-auth-docs-layout-pre-52">
{`import { StripePaywallGuard } from "./qube-auth";

export default function PremiumCourseSection() {
  return (
    <StripePaywallGuard
      requiredTier="pro" // "starter" | "pro" | "enterprise"
      fallbackTitle="Pro Membership Required"
      checkoutUrl="https://buy.stripe.com/..."
    >
      {/* Drop any video, download links, or private UI here */}
      <PrivateMemberContent />
    </StripePaywallGuard>
  );
}`}
            </pre>

            <div className="x-qube-auth-docs-layout-div-53">
              <Sparkles className="x-qube-auth-docs-layout-sparkles-54" />
              <div>
                <strong className="x-qube-auth-docs-layout-strong-55">Automatic Access Re-check:</strong>
                <span>After completing checkout, users can click the built-in &ldquo;Check access again&rdquo; button to verify subscription status immediately without refreshing the page.</span>
              </div>
            </div>
          </section>

        </main>

      </div>

      {/* Install Modal */}
      <QubeAuthInstallModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
      />

    </div>
  );
}
