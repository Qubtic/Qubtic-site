import './page.styles.css';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShieldCheck, 
  FileText, 
  Lock, 
  Code2, 
  CheckCircle2, 
  ArrowUpRight, 
  HelpCircle, 
  Scale, 
  Clock, 
  FileCode, 
  CreditCard, 
  AlertCircle,
  Briefcase,
  Layers,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Terms of Service | Qubtic Digital Product Studio',
  description:
    'Comprehensive Terms of Service governing Qubtic software engineering, web development, SaaS product design, Shopify apps, and digital consultancy agreements.',
  alternates: {
    canonical: 'https://qubtic.tech/terms-of-service',
  },
  openGraph: {
    title: 'Terms of Service | Qubtic Digital Product Studio',
    description:
      'Clear, enterprise-grade terms and conditions governing software development, intellectual property transfer, milestone billing, and warranty periods at Qubtic.',
    url: 'https://qubtic.tech/terms-of-service',
    siteName: 'Qubtic',
    locale: 'en_US',
    type: 'website',
  },
};

const sections = [
  { id: 'acceptance', title: '1. Acceptance & Engagement Scope', icon: ShieldCheck },
  { id: 'services-sow', title: '2. Services & Statements of Work', icon: Briefcase },
  { id: 'sprints-approvals', title: '3. Agile Sprints & Client Approvals', icon: Clock },
  { id: 'intellectual-property', title: '4. Intellectual Property & 100% IP Transfer', icon: Code2 },
  { id: 'confidentiality-nda', title: '5. Confidentiality, NDA & Trade Secrets', icon: Lock },
  { id: 'billing-milestones', title: '6. Payment Schedules & Milestone Billing', icon: CreditCard },
  { id: 'client-responsibilities', title: '7. Client Obligations & Asset Handover', icon: Layers },
  { id: 'warranties-slas', title: '8. Code Warranties & Post-Launch Bug SLA', icon: CheckCircle2 },
  { id: 'third-party', title: '9. Third-Party Integrations & Cloud APIs', icon: FileCode },
  { id: 'liability', title: '10. Limitation of Liability & Indemnity', icon: Scale },
  { id: 'termination', title: '11. Term, Termination & Source Code Handover', icon: AlertCircle },
  { id: 'governing-law', title: '12. Governing Law & Dispute Resolution', icon: Scale },
  { id: 'contact', title: '13. Amendments & Legal Contact', icon: HelpCircle },
];

export default function TermsOfServicePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Terms of Service - Qubtic',
    description: 'Terms and conditions for custom software development, SaaS engineering, and digital solutions by Qubtic.',
    url: 'https://qubtic.tech/terms-of-service',
    publisher: {
      '@type': 'Organization',
      name: 'Qubtic Digital Product Studio',
      url: 'https://qubtic.tech',
      logo: 'https://qubtic.tech/images/brand/qubtic-green.png',
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'hello@qubtic.tech',
        contactType: 'customer service',
      },
    },
  };

  return (
    <div className="x-terms-of-service-page-div-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header Section with 3D Animated Illustration */}
      <section className="x-terms-of-service-page-section-2">
        {/* Background Glows */}
        <div className="x-terms-of-service-page-div-3" />
        <div className="x-terms-of-service-page-div-4" />

        <div className="x-terms-of-service-page-div-5">
          <div className="x-terms-of-service-page-div-6">
            {/* Left Column: Text & CTAs */}
            <div className="x-terms-of-service-page-div-7">
              {/* Watermark Tag */}
              <div className="x-terms-of-service-page-div-8">
                <span className="x-terms-of-service-page-span-9" />
                <span className="x-terms-of-service-page-span-10">
                  LEGAL FRAMEWORK &amp; AGREEMENT
                </span>
              </div>

              <h1 className="x-terms-of-service-page-h1-11">
                Terms of <span className="x-terms-of-service-page-span-12">Service</span>
              </h1>

              <p className="x-terms-of-service-page-p-13">
                Transparent, founder-friendly contractual terms designed to safeguard intellectual property, clarify milestone deliveries, and ensure seamless software development execution.
              </p>

              <div className="x-terms-of-service-page-div-14">
                <a
                  href="#acceptance"
                  className="group x-terms-of-service-page-a-15"
                >
                  <span>Explore Terms</span>
                  <ArrowUpRight className="x-terms-of-service-page-arrow-up-right-16" />
                </a>
                <Link
                  href="/contact"
                  className="group x-terms-of-service-page-link-17"
                >
                  <span>Request Custom MSA</span>
                  <ArrowUpRight className="x-terms-of-service-page-arrow-up-right-16" />
                </Link>
              </div>

              {/* Quick Metrics & Compliance Pills */}
              <div className="x-terms-of-service-page-div-18">
                <div className="x-terms-of-service-page-div-19">
                  <div className="x-terms-of-service-page-div-20">
                    <Code2 className="x-terms-of-service-page-code2-21" />
                  </div>
                  <div>
                    <p className="x-terms-of-service-page-p-22">100% IP</p>
                    <p className="x-terms-of-service-page-p-23">Transfer</p>
                  </div>
                </div>
                <div className="x-terms-of-service-page-div-19">
                  <div className="x-terms-of-service-page-div-20">
                    <CheckCircle2 className="x-terms-of-service-page-code2-21" />
                  </div>
                  <div>
                    <p className="x-terms-of-service-page-p-22">30-Day</p>
                    <p className="x-terms-of-service-page-p-23">Bug Warranty</p>
                  </div>
                </div>
                <div className="x-terms-of-service-page-div-24">
                  <div className="x-terms-of-service-page-div-20">
                    <ShieldCheck className="x-terms-of-service-page-code2-21" />
                  </div>
                  <div>
                    <p className="x-terms-of-service-page-p-22">Mutual NDA</p>
                    <p className="x-terms-of-service-page-p-23">Protected</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Animated Illustration with glowing effects and badges */}
            <div className="x-terms-of-service-page-div-25">
              <div className="x-terms-of-service-page-div-26">
                {/* Ambient Radial Glows behind the 3D Graphic */}
                <div className="x-terms-of-service-page-div-27" />
                <div className="x-terms-of-service-page-div-28" />

                {/* 3D Animated Illustration */}
                <div className="x-terms-of-service-page-div-29">
                  <Image
                    src="/images/contact.gif"
                    alt="Qubtic Transparent Contract & Terms 3D Animation"
                    width={520}
                    height={520}
                    unoptimized
                    priority
                    className="x-terms-of-service-page-image-30"
                  />
                </div>

                {/* Glassmorphism Badge 1 - Top Right */}
                <div className="x-terms-of-service-page-div-31">
                  <span className="x-terms-of-service-page-span-32" />
                  100% IP Transfer Guaranteed
                </div>

                {/* Glassmorphism Badge 2 - Bottom Left */}
                <div className="x-terms-of-service-page-div-33">
                  <ShieldCheck className="x-terms-of-service-page-shield-check-34" />
                  Founder-Friendly Commercial Terms
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="x-terms-of-service-page-div-35">
        <div className="x-terms-of-service-page-div-36">
          
          {/* Sticky Table of Contents & Quick Summary Sidebar */}
          <aside className="x-terms-of-service-page-aside-37">
            {/* Quick Navigation Card */}
            <div className="x-terms-of-service-page-div-38">
              <div className="x-terms-of-service-page-div-39">
                <FileText className="x-terms-of-service-page-file-text-40" />
                <h2 className="x-terms-of-service-page-h2-41">
                  Table of Contents
                </h2>
              </div>

              <nav className="no-scrollbar x-terms-of-service-page-nav-42">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="x-terms-of-service-page-a-43"
                  >
                    <section.icon className="x-terms-of-service-page-section-icon-44" />
                    <span className="x-terms-of-service-page-span-45">{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Key Commitments Summary Box */}
            <div className="x-terms-of-service-page-div-46">
              <div className="x-terms-of-service-page-div-47">
                <Sparkles className="x-terms-of-service-page-sparkles-48" />
                <h3 className="x-terms-of-service-page-h3-49">
                  Core Guarantees
                </h3>
              </div>
              <ul className="x-terms-of-service-page-ul-50">
                <li className="x-terms-of-service-page-li-51">
                  <CheckCircle2 className="x-terms-of-service-page-check-circle2-52" />
                  <span><strong>100% IP Transfer:</strong> Full repository, design, and trademark asset rights upon milestone payment.</span>
                </li>
                <li className="x-terms-of-service-page-li-51">
                  <CheckCircle2 className="x-terms-of-service-page-check-circle2-52" />
                  <span><strong>Mutual NDA:</strong> Rigorous trade secret and proprietary codebase protection.</span>
                </li>
                <li className="x-terms-of-service-page-li-51">
                  <CheckCircle2 className="x-terms-of-service-page-check-circle2-52" />
                  <span><strong>30-Day Warranty:</strong> Guaranteed complimentary bug remediation post-deployment.</span>
                </li>
              </ul>
            </div>

            {/* Custom Agreement Contact */}
            <div className="x-terms-of-service-page-div-53">
              <h3 className="x-terms-of-service-page-h3-54">Need a Custom MSA or Enterprise NDA?</h3>
              <p className="x-terms-of-service-page-p-55">We accommodate tailored master service agreements for enterprise partners and institutional procurement teams.</p>
              <Button href="/contact" variant="primary" size="sm" className="x-terms-of-service-page-button-56">
                <span>Request Custom MSA</span>
                <ArrowUpRight className="x-terms-of-service-page-arrow-up-right-57" />
              </Button>
            </div>
          </aside>

          {/* Legal Sections Document Body */}
          <main className="x-terms-of-service-page-main-58">
            
            {/* Notice Callout */}
            <div className="x-terms-of-service-page-div-59">
              <p className="x-terms-of-service-page-p-60">Important Overview:</p>
              Please review these Terms of Service thoroughly. By commissioning Qubtic for digital engineering, UI/UX architecture, SaaS development, or technical consulting services, you enter into a legally binding agreement governing deliverables, intellectual property, timelines, and payment structures.
            </div>

            {/* Section 1 */}
            <section id="acceptance" className="x-terms-of-service-page-section-61">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  01
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Acceptance of Terms &amp; Engagement Scope
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                These Terms of Service (&ldquo;Terms&rdquo;, &ldquo;Agreement&rdquo;) constitute a legally enforceable contract between <strong>Qubtic Digital Product Studio</strong> (&ldquo;Qubtic&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) and the client entity or individual (&ldquo;Client&rdquo;, &ldquo;you&rdquo;) executing a Statement of Work, quotation, or project agreement.
              </p>
              <p className="x-terms-of-service-page-p-65">
                Engaging Qubtic for software engineering, custom web applications, SaaS platform development, Shopify app/store engineering, Framer digital products, or dedicated developer sprints confirms your unconditional acceptance of these terms.
              </p>
            </section>

            {/* Section 2 */}
            <section id="services-sow" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  02
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Services &amp; Statements of Work (SOW)
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                All client engagements are formally defined through a Statement of Work (&ldquo;SOW&rdquo;), Project Proposal, or Subscription Service Order. Each document specifies:
              </p>
              <ul className="x-terms-of-service-page-ul-67">
                <li>Specific deliverables, feature specifications, and architectural constraints.</li>
                <li>Agile sprint schedule, delivery phases, and milestone targets.</li>
                <li>Fixed fee or time-and-materials payment structures.</li>
                <li>Designated communication channels, repository access, and staging environments.</li>
              </ul>
              <p className="x-terms-of-service-page-p-65">
                Any modifications to the documented scope of work (&ldquo;Scope Creep&rdquo;) must be mutually agreed upon in writing via a Change Order prior to development execution.
              </p>
            </section>

            {/* Section 3 */}
            <section id="sprints-approvals" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  03
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Agile Sprints &amp; Client Milestone Approvals
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                Qubtic follows a structured, milestone-driven development process. Deliverables are deployed to protected staging environments for client validation.
              </p>
              <p className="x-terms-of-service-page-p-65">
                The Client shall have <strong>seven (7) business days</strong> following milestone notification to review deliverables and provide written acceptance or detailed, actionable bug feedback. In the absence of written rejection within this window, the milestone is deemed formally accepted.
              </p>
            </section>

            {/* Section 4 */}
            <section id="intellectual-property" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  04
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Intellectual Property Rights &amp; 100% IP Transfer
                </h2>
              </div>
              <div className="x-terms-of-service-page-div-68">
                <p className="x-terms-of-service-page-p-69">
                  <ShieldCheck className="x-terms-of-service-page-shield-check-70" />
                  Total Ownership Guarantee:
                </p>
                <p className="x-terms-of-service-page-p-71">
                  Upon final payment of all contractual fees for a specific project, <strong>all custom source code, databases, design tokens, UI components, Figma schemas, and digital deliverables created specifically for the Client become the exclusive, unencumbered proprietary property of the Client.</strong>
                </p>
              </div>
              <p className="x-terms-of-service-page-p-65">
                <strong>Pre-Existing Tools &amp; Open Source:</strong> Qubtic retains ownership of its internal boilerplate libraries, standard DevOps configurations, and general utility functions (&ldquo;Background IP&rdquo;). Qubtic grants Client an irrevocable, worldwide, perpetual, royalty-free license to use, modify, and distribute any Background IP integrated into the custom deliverables.
              </p>
              <p className="x-terms-of-service-page-p-65">
                <strong>Portfolio Rights:</strong> Unless restricted by an active Non-Disclosure Agreement (NDA), Qubtic reserves the right to display project outcomes, screenshots, and aggregate metrics in marketing case studies and technical portfolios.
              </p>
            </section>

            {/* Section 5 */}
            <section id="confidentiality-nda" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  05
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Confidentiality, NDA &amp; Trade Secrets
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                Both parties agree to treat all business plans, financial records, customer databases, technical architectures, and unpublished source code as strictly confidential. Neither party shall disclose Confidential Information to third parties without prior written consent, except to necessary subcontractors bound by equal non-disclosure covenants.
              </p>
            </section>

            {/* Section 6 */}
            <section id="billing-milestones" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  06
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Payment Schedules, Milestone Billing &amp; Invoicing
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                Standard project structures require an initial deposit prior to kickoff, with subsequent payments linked to milestone completions or monthly sprint cycles.
              </p>
              <ul className="x-terms-of-service-page-ul-67">
                <li>Invoices are due within <strong>seven (7) calendar days</strong> of issuance unless otherwise stipulated.</li>
                <li>Late payments exceeding 14 calendar days may incur a 1.5% monthly financing charge or temporary suspension of active sprint development.</li>
                <li>Deposits and milestone payments for completed, approved sprint work are non-refundable.</li>
              </ul>
            </section>

            {/* Section 7 */}
            <section id="client-responsibilities" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  07
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Client Obligations &amp; Asset Handover
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                Timely project delivery requires prompt client collaboration. Client agrees to provide necessary third-party API credentials, domain access, brand assets, and feedback in a timely manner. Project timeline delays stemming from overdue client assets shall automatically extend targeted delivery milestones.
              </p>
            </section>

            {/* Section 8 */}
            <section id="warranties-slas" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  08
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Code Warranties &amp; 30-Day Post-Launch Bug SLA
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                Qubtic warrants that all delivered software will perform in substantial accordance with the written technical specifications for a period of <strong>thirty (30) calendar days</strong> following production deployment (&ldquo;Warranty Period&rdquo;).
              </p>
              <p className="x-terms-of-service-page-p-65">
                During the Warranty Period, Qubtic shall promptly remediate any verifiable defects or bugs at zero additional charge. This warranty does not cover issues resulting from third-party modifications, unauthorized server changes, or subsequent browser API deprecations.
              </p>
            </section>

            {/* Section 9 */}
            <section id="third-party" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  09
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Third-Party Integrations, APIs &amp; Cloud Hosting
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                Software engineered by Qubtic frequently interfaces with external vendors (e.g. Supabase, Vercel, Stripe, Cloudinary, Mailgun, AWS, Shopify APIs). Qubtic is not liable for service outages, rate limits, breaking API revisions, or billing policies imposed by external providers.
              </p>
            </section>

            {/* Section 10 */}
            <section id="liability" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  10
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Limitation of Liability &amp; Indemnification
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                To the maximum extent permitted by applicable law, neither party shall be liable for indirect, incidental, punitive, or consequential damages (including loss of profits, data, or business goodwill).
              </p>
              <p className="x-terms-of-service-page-p-65">
                Qubtic&apos;s cumulative financial liability arising from any claim related to this Agreement shall be strictly capped at the total amount paid by Client to Qubtic under the applicable SOW in the three (3) months preceding the claim.
              </p>
            </section>

            {/* Section 11 */}
            <section id="termination" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  11
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Term, Termination &amp; Handover Protocol
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                Either party may terminate an ongoing engagement with fourteen (14) days written notice. Upon termination, Client shall pay for all work satisfactorily completed up to the date of notice. Following settlement, Qubtic shall transfer all code repositories, database snapshots, and documentation in its possession.
              </p>
            </section>

            {/* Section 12 */}
            <section id="governing-law" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  12
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Governing Law &amp; Dispute Resolution
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                This Agreement shall be governed by and construed in accordance with international commercial law principles. In the event of a dispute, both parties commit to an initial 30-day amicable mediation period prior to initiating formal arbitration proceedings.
              </p>
            </section>

            {/* Section 13 */}
            <section id="contact" className="x-terms-of-service-page-section-66">
              <div className="x-terms-of-service-page-div-62">
                <span className="x-terms-of-service-page-span-63">
                  13
                </span>
                <h2 className="x-terms-of-service-page-h2-64">
                  Amendments &amp; Legal Contact
                </h2>
              </div>
              <p className="x-terms-of-service-page-p-65">
                Qubtic may periodically update these Terms to reflect legislative changes or expanded capabilities. Significant modifications will be announced on our website with updated revision timestamps.
              </p>
              <div className="x-terms-of-service-page-div-72">
                <p className="x-terms-of-service-page-p-73">Legal Inquiries &amp; Contract Notices:</p>
                <p className="x-terms-of-service-page-p-74">Email: <a href="mailto:hello@qubtic.tech" className="x-terms-of-service-page-a-75">hello@qubtic.tech</a></p>
                <p className="x-terms-of-service-page-p-74">Direct Portal: <Link href="/contact" className="x-terms-of-service-page-a-75">qubtic.tech/contact</Link></p>
              </div>
            </section>

          </main>
        </div>

        {/* Bottom CTA Block */}
        <div className="x-terms-of-service-page-div-76">
          <h2 className="x-terms-of-service-page-h2-77">
            Ready to Partner With a World-Class Engineering Team?
          </h2>
          <p className="x-terms-of-service-page-p-78">
            Let&apos;s discuss your technical architecture, sprint timeline, and deliverables under a protected NDA.
          </p>
          <div className="x-terms-of-service-page-div-79">
            <Button href="/contact" variant="primary" size="lg" className="x-terms-of-service-page-button-80">
              <span>Initiate Project Discovery</span>
              <ArrowUpRight className="x-terms-of-service-page-arrow-up-right-57" />
            </Button>
            <Button href="/pricing" variant="outline" size="lg" className="x-terms-of-service-page-button-81">
              <span>View Pricing Models</span>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
