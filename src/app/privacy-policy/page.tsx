import './page.styles.css';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  Database, 
  FileText, 
  Server, 
  UserCheck, 
  Globe, 
  Trash2, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  HelpCircle,
  KeyRound,
  FileCheck
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Privacy Policy | Qubtic Digital Product Studio',
  description:
    'Comprehensive Privacy Policy outlining Qubtic data protection practices, GDPR & CCPA compliance, source code confidentiality, and user rights.',
  alternates: {
    canonical: 'https://qubtic.tech/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Qubtic Digital Product Studio',
    description:
      'Explore how Qubtic safeguards personal information, proprietary client data, and repository confidentiality with global privacy standards.',
    url: 'https://qubtic.tech/privacy-policy',
    siteName: 'Qubtic',
    locale: 'en_US',
    type: 'website',
  },
};

const sections = [
  { id: 'introduction', title: '1. Introduction & Global Privacy Commitment', icon: ShieldCheck },
  { id: 'regulations-scope', title: '2. Scope & Applicable Data Laws (GDPR & CCPA)', icon: Globe },
  { id: 'data-collection', title: '3. Categories of Information We Collect', icon: Database },
  { id: 'lawful-basis', title: '4. Lawful Basis for Data Processing', icon: FileCheck },
  { id: 'usage-purposes', title: '5. Purpose of Processing & Service Delivery', icon: Eye },
  { id: 'cookies-analytics', title: '6. Cookies, Telemetry & Tracking Policies', icon: Server },
  { id: 'client-confidentiality', title: '7. Client Confidentiality & Code Isolation', icon: KeyRound },
  { id: 'third-party-processors', title: '8. Subprocessors & Cloud Infrastructure', icon: Lock },
  { id: 'data-transfers-security', title: '9. Data Security & Encryption Standards', icon: ShieldCheck },
  { id: 'retention-purging', title: '10. Data Retention & Automatic Purging', icon: Trash2 },
  { id: 'user-rights', title: '11. Your Privacy Rights & Data Portability', icon: UserCheck },
  { id: 'children-privacy', title: '12. Protection of Minors', icon: FileText },
  { id: 'contact-dpo', title: '13. Policy Updates & Privacy Officer Contact', icon: HelpCircle },
];

export default function PrivacyPolicyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy - Qubtic',
    description: 'Privacy policy and data governance practices of Qubtic Digital Product Studio.',
    url: 'https://qubtic.tech/privacy-policy',
    publisher: {
      '@type': 'Organization',
      name: 'Qubtic Digital Product Studio',
      url: 'https://qubtic.tech',
      logo: 'https://qubtic.tech/images/brand/qubtic-green.png',
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'hello@qubtic.tech',
        contactType: 'privacy inquiries',
      },
    },
  };

  return (
    <div className="x-privacy-policy-page-div-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header Section with 3D Animated Shield */}
      <section className="x-privacy-policy-page-section-2">
        {/* Background Glows */}
        <div className="x-privacy-policy-page-div-3" />
        <div className="x-privacy-policy-page-div-4" />

        <div className="x-privacy-policy-page-div-5">
          <div className="x-privacy-policy-page-div-6">
            {/* Left Column: Text & CTAs */}
            <div className="x-privacy-policy-page-div-7">
              {/* Watermark Tag */}
              <div className="x-privacy-policy-page-div-8">
                <span className="x-privacy-policy-page-span-9" />
                <span className="x-privacy-policy-page-span-10">
                  DATA GOVERNANCE &amp; PRIVACY
                </span>
              </div>

              <h1 className="x-privacy-policy-page-h1-11">
                Privacy &amp; Data <span className="x-privacy-policy-page-span-12">Protection</span>
              </h1>

              <p className="x-privacy-policy-page-p-13">
                We are strictly committed to safeguarding your personal data, client project specifications, and proprietary intellectual assets with zero data monetization, strict code isolation, and military-grade AES-256 encryption.
              </p>

              <div className="x-privacy-policy-page-div-14">
                <a
                  href="#introduction"
                  className="group x-privacy-policy-page-a-15"
                >
                  <span>Read Privacy Policy</span>
                  <ArrowUpRight className="x-privacy-policy-page-arrow-up-right-16" />
                </a>
                <a
                  href="mailto:hello@qubtic.tech?subject=Privacy%20Inquiry"
                  className="group x-privacy-policy-page-a-17"
                >
                  <span>Contact Privacy Officer</span>
                  <ArrowUpRight className="x-privacy-policy-page-arrow-up-right-16" />
                </a>
              </div>

              {/* Quick Metrics & Compliance Pills */}
              <div className="x-privacy-policy-page-div-18">
                <div className="x-privacy-policy-page-div-19">
                  <div className="x-privacy-policy-page-div-20">
                    <ShieldCheck className="x-privacy-policy-page-shield-check-21" />
                  </div>
                  <div>
                    <p className="x-privacy-policy-page-p-22">GDPR / CCPA</p>
                    <p className="x-privacy-policy-page-p-23">Compliant</p>
                  </div>
                </div>
                <div className="x-privacy-policy-page-div-19">
                  <div className="x-privacy-policy-page-div-20">
                    <Lock className="x-privacy-policy-page-shield-check-21" />
                  </div>
                  <div>
                    <p className="x-privacy-policy-page-p-22">AES-256</p>
                    <p className="x-privacy-policy-page-p-23">Data Encryption</p>
                  </div>
                </div>
                <div className="x-privacy-policy-page-div-24">
                  <div className="x-privacy-policy-page-div-20">
                    <CheckCircle2 className="x-privacy-policy-page-shield-check-21" />
                  </div>
                  <div>
                    <p className="x-privacy-policy-page-p-22">100%</p>
                    <p className="x-privacy-policy-page-p-23">Code Isolation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Animated Shield Graphic with glowing effects and badges */}
            <div className="x-privacy-policy-page-div-25">
              <div className="x-privacy-policy-page-div-26">
                {/* Ambient Radial Glows behind Shield */}
                <div className="x-privacy-policy-page-div-27" />
                <div className="x-privacy-policy-page-div-28" />

                {/* 3D Animated Shield Graphic */}
                <div className="x-privacy-policy-page-div-29">
                  <Image
                    src="/images/3d-casual-life-shield-with-lock.gif"
                    alt="Qubtic Privacy and Security Shield"
                    width={500}
                    height={500}
                    unoptimized
                    priority
                    className="x-privacy-policy-page-image-30"
                  />
                </div>

                {/* Glassmorphism Badge 1 - Top Right */}
                <div className="x-privacy-policy-page-div-31">
                  <span className="x-privacy-policy-page-span-32" />
                  AES-256 Vault Encryption
                </div>

                {/* Glassmorphism Badge 2 - Bottom Left */}
                <div className="x-privacy-policy-page-div-33">
                  <KeyRound className="x-privacy-policy-page-key-round-34" />
                  Zero Data Selling Guaranteed
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="x-privacy-policy-page-div-35">
        <div className="x-privacy-policy-page-div-36">
          
          {/* Sticky Table of Contents & Quick Summary Sidebar */}
          <aside className="x-privacy-policy-page-aside-37">
            {/* Quick Navigation Card */}
            <div className="x-privacy-policy-page-div-38">
              <div className="x-privacy-policy-page-div-39">
                <FileText className="x-privacy-policy-page-file-text-40" />
                <h2 className="x-privacy-policy-page-h2-41">
                  Policy Table of Contents
                </h2>
              </div>

              <nav className="no-scrollbar x-privacy-policy-page-nav-42">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="x-privacy-policy-page-a-43"
                  >
                    <section.icon className="x-privacy-policy-page-section-icon-44" />
                    <span className="x-privacy-policy-page-span-45">{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Privacy Pillars Summary Box */}
            <div className="x-privacy-policy-page-div-46">
              <div className="x-privacy-policy-page-div-47">
                <Sparkles className="x-privacy-policy-page-sparkles-48" />
                <h3 className="x-privacy-policy-page-h3-49">
                  Our Privacy Creed
                </h3>
              </div>
              <ul className="x-privacy-policy-page-ul-50">
                <li className="x-privacy-policy-page-li-51">
                  <CheckCircle2 className="x-privacy-policy-page-check-circle2-52" />
                  <span><strong>Zero Data Monetization:</strong> We never sell, rent, or trade client information or leads.</span>
                </li>
                <li className="x-privacy-policy-page-li-51">
                  <CheckCircle2 className="x-privacy-policy-page-check-circle2-52" />
                  <span><strong>Encrypted In-Transit &amp; At-Rest:</strong> AES-256 and TLS 1.3 encryption across all database records.</span>
                </li>
                <li className="x-privacy-policy-page-li-51">
                  <CheckCircle2 className="x-privacy-policy-page-check-circle2-52" />
                  <span><strong>Instant Deletion on Demand:</strong> Full GDPR Right to be Forgotten within 48 hours of request.</span>
                </li>
              </ul>
            </div>

            {/* Privacy Officer Contact */}
            <div className="x-privacy-policy-page-div-53">
              <h3 className="x-privacy-policy-page-h3-54">Have Data Inquiries?</h3>
              <p className="x-privacy-policy-page-p-55">Contact our designated Data Protection Officer directly regarding data access, rectification, or NDA compliance.</p>
              <a 
                href="mailto:hello@qubtic.tech?subject=Privacy%20Data%20Request"
                className="x-privacy-policy-page-a-56"
              >
                <span>Email Privacy Officer</span>
                <ArrowUpRight className="x-privacy-policy-page-arrow-up-right-57" />
              </a>
            </div>
          </aside>

          {/* Policy Sections Document Body */}
          <main className="x-privacy-policy-page-main-58">
            
            {/* Notice Callout */}
            <div className="x-privacy-policy-page-div-59">
              <p className="x-privacy-policy-page-p-60">Executive Summary:</p>
              Qubtic values transparency and respect for user privacy. This policy articulates exactly what data we collect, how it is secured, and how you can exercise full control over your personal records under international data protection laws.
            </div>

            {/* Section 1 */}
            <section id="introduction" className="x-privacy-policy-page-section-61">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  01
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Introduction &amp; Global Privacy Commitment
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                Welcome to <strong>Qubtic Digital Product Studio</strong> (&ldquo;Qubtic&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;). We specialize in custom web development, SaaS product engineering, Shopify ecosystem engineering, and Framer development.
              </p>
              <p className="x-privacy-policy-page-p-65">
                We operate with the highest ethical data standards, implementing Privacy by Design across our website (<a href="https://qubtic.tech" className="x-privacy-policy-page-a-66">qubtic.tech</a>), custom software client portals, inquiry forms, and server infrastructures.
              </p>
            </section>

            {/* Section 2 */}
            <section id="regulations-scope" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  02
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Scope &amp; Applicable Data Regulations
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                This Privacy Policy applies to all interactions with Qubtic, including our public website, client onboarding workflows, and inquiry submissions. Our operations strictly comply with:
              </p>
              <ul className="x-privacy-policy-page-ul-68">
                <li><strong>General Data Protection Regulation (EU/UK GDPR):</strong> European and British data subject protection.</li>
                <li><strong>California Consumer Privacy Act &amp; CPRA:</strong> Privacy rights for California residents.</li>
                <li><strong>Personal Data Protection Acts (PDPA):</strong> Asia-Pacific and Commonwealth standards.</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="data-collection" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  03
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Categories of Information We Collect
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                We only collect data strictly necessary to scope, engineer, and deliver high-performance software systems.
              </p>
              <div className="x-privacy-policy-page-div-69">
                <div className="x-privacy-policy-page-div-70">
                  <h4 className="x-privacy-policy-page-h4-71">Directly Provided Information:</h4>
                  <ul className="x-privacy-policy-page-ul-72">
                    <li>Full Name &amp; Work Email Address</li>
                    <li>Company / Organization Name</li>
                    <li>Project Scope, Target Timeline &amp; Budget Range</li>
                    <li>Technical Specs &amp; RFP Documentation</li>
                  </ul>
                </div>
                <div className="x-privacy-policy-page-div-70">
                  <h4 className="x-privacy-policy-page-h4-71">Automated Technical Telemetry:</h4>
                  <ul className="x-privacy-policy-page-ul-72">
                    <li>IP Address &amp; Approximate Geographic Region</li>
                    <li>Browser Engine, Device Type &amp; OS Version</li>
                    <li>Page Load Times &amp; Interaction Telemetry</li>
                    <li>Referral URLs and Navigation Journeys</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="lawful-basis" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  04
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Lawful Basis for Data Processing
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                Under GDPR Article 6, we process personal information pursuant to the following legal grounds:
              </p>
              <ul className="x-privacy-policy-page-ul-68">
                <li><strong>Contractual Performance:</strong> Processing required to prepare estimates, execute Statements of Work, and deliver engineered code.</li>
                <li><strong>Explicit Consent:</strong> Provided when you submit an inquiry form or subscribe to architectural updates.</li>
                <li><strong>Legitimate Interests:</strong> Protecting our infrastructure against malicious attacks and maintaining site speed.</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section id="usage-purposes" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  05
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Purpose of Data Processing
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                We use collected information exclusively to:
              </p>
              <ul className="x-privacy-policy-page-ul-68">
                <li>Conduct architectural discovery sessions and deliver commercial proposals.</li>
                <li>Fulfill agreed milestones, code releases, and software deployments.</li>
                <li>Send automated project confirmations via Mailgun SMTP.</li>
                <li>Optimize website performance and prevent automated spam submissions.</li>
              </ul>
              <p className="x-privacy-policy-page-p-73">
                We do not sell, rent, monetize, or disclose your personal data to third-party advertisers.
              </p>
            </section>

            {/* Section 6 */}
            <section id="cookies-analytics" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  06
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Cookies, Telemetry &amp; Tracking Policies
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                Our site uses strictly necessary session tokens (such as encrypted admin session cookies) and anonymous performance telemetry. We do not employ intrusive behavioral tracking or third-party ad retargeting pixels. You can configure your browser to reject cookies without losing access to our public portfolio.
              </p>
            </section>

            {/* Section 7 */}
            <section id="client-confidentiality" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  07
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Client Confidentiality &amp; Source Code Isolation
                </h2>
              </div>
              <div className="x-privacy-policy-page-div-74">
                <p className="x-privacy-policy-page-p-75">
                  <KeyRound className="x-privacy-policy-page-key-round-76" />
                  Code Isolation Guarantee:
                </p>
                <p className="x-privacy-policy-page-p-77">
                  All client codebases, database models, credentials, and API tokens are strictly isolated in dedicated private environments. We never cross-train models or share code logic across client boundaries.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section id="third-party-processors" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  08
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Subprocessors &amp; Cloud Infrastructure
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                We partner only with industry-leading, SOC2 Type II and ISO 27001 certified cloud infrastructure providers:
              </p>
              <ul className="x-privacy-policy-page-ul-68">
                <li><strong>Supabase:</strong> Managed PostgreSQL storage with encryption at rest and Row-Level Security.</li>
                <li><strong>Vercel Inc.:</strong> Global edge hosting with automated DDoS mitigation and SSL termination.</li>
                <li><strong>Cloudinary:</strong> Secure cloud media asset storage with CDN delivery.</li>
                <li><strong>Mailgun Technologies:</strong> Transactional SMTP messaging under strict privacy controls.</li>
              </ul>
            </section>

            {/* Section 9 */}
            <section id="data-transfers-security" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  09
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Data Security &amp; Encryption Standards
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                We enforce multi-tiered defense protocols, including 256-bit AES database encryption, TLS 1.3 cryptographic protocols for data in transit, strict RBAC permissions, and continuous automated vulnerability monitoring.
              </p>
            </section>

            {/* Section 10 */}
            <section id="retention-purging" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  10
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Data Retention &amp; Automatic Purging
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                We retain client project records only for the duration of the engagement plus statutory tax and accounting retention requirements (typically 3 years). Inquiries that do not materialize into projects are automatically purged after twelve (12) months.
              </p>
            </section>

            {/* Section 11 */}
            <section id="user-rights" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  11
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Your Privacy Rights &amp; Data Portability
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                Regardless of your geographic location, you enjoy full sovereignty over your personal data:
              </p>
              <ul className="x-privacy-policy-page-ul-68">
                <li><strong>Right of Access:</strong> Request a complete machine-readable copy of your personal data.</li>
                <li><strong>Right to Rectification:</strong> Correct any inaccurate or incomplete records.</li>
                <li><strong>Right to Erasure (&ldquo;Right to be Forgotten&rdquo;):</strong> Request permanent deletion of all records.</li>
                <li><strong>Right to Restrict Processing:</strong> Limit how we process your information.</li>
              </ul>
              <p className="x-privacy-policy-page-p-65">
                To exercise any of these rights, email our Data Protection Lead at <a href="mailto:hello@qubtic.tech" className="x-privacy-policy-page-a-66">hello@qubtic.tech</a>. We respond to all verified requests within forty-eight (48) hours without fee.
              </p>
            </section>

            {/* Section 12 */}
            <section id="children-privacy" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  12
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Protection of Minors
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                Our services and commercial products are strictly aimed at businesses, founders, and professionals aged 18 and older. We do not knowingly solicit or collect data from individuals under 16 years of age.
              </p>
            </section>

            {/* Section 13 */}
            <section id="contact-dpo" className="x-privacy-policy-page-section-67">
              <div className="x-privacy-policy-page-div-62">
                <span className="x-privacy-policy-page-span-63">
                  13
                </span>
                <h2 className="x-privacy-policy-page-h2-64">
                  Policy Updates &amp; Privacy Officer Contact
                </h2>
              </div>
              <p className="x-privacy-policy-page-p-65">
                We may revise this Privacy Policy periodically to reflect evolving privacy regulations or technological enhancements. Updated versions will be published with a revised timestamp.
              </p>
              <div className="x-privacy-policy-page-div-78">
                <p className="x-privacy-policy-page-p-79">Data Protection Officer &amp; Privacy Team:</p>
                <p className="x-privacy-policy-page-p-80">Email: <a href="mailto:hello@qubtic.tech" className="x-privacy-policy-page-a-66">hello@qubtic.tech</a></p>
                <p className="x-privacy-policy-page-p-80">Direct Contact Portal: <Link href="/contact" className="x-privacy-policy-page-a-66">qubtic.tech/contact</Link></p>
              </div>
            </section>

          </main>
        </div>

        {/* Bottom CTA Block */}
        <div className="x-privacy-policy-page-div-81">
          <h2 className="x-privacy-policy-page-h2-82">
            Security &amp; Confidentiality are at Our Core
          </h2>
          <p className="x-privacy-policy-page-p-83">
            Ready to engineer scalable, high-performance software under world-class confidentiality standards?
          </p>
          <div className="x-privacy-policy-page-div-84">
            <Button href="/contact" variant="primary" size="lg" className="x-privacy-policy-page-button-85">
              <span>Start a Project</span>
              <ArrowUpRight className="x-privacy-policy-page-arrow-up-right-86" />
            </Button>
            <Button href="/services" variant="outline" size="lg" className="x-privacy-policy-page-button-87">
              <span>Explore Engineering Services</span>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
