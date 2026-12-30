import './page.styles.css';
import { Metadata } from 'next';
import Link from 'next/link';
import { 
  ShieldCheck, 
  FileText, 
  CreditCard, 
  RotateCcw, 
  Clock, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  HelpCircle,
  Briefcase,
  Layers,
  Scale,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | Qubtic Digital Product Studio',
  description:
    'Comprehensive Refund & Cancellation Policy outlining Qubtic terms for milestone billing, pre-kickoff discovery, retainer cancellations, and 30-day bug warranty.',
  alternates: {
    canonical: 'https://qubtic.tech/refund-policy',
  },
  openGraph: {
    title: 'Refund & Cancellation Policy | Qubtic Digital Product Studio',
    description:
      'Clear, transparent refund and cancellation terms for custom software engineering, SaaS development, and sprint retainers at Qubtic.',
    url: 'https://qubtic.tech/refund-policy',
    siteName: 'Qubtic',
    locale: 'en_US',
    type: 'website',
  },
};

const sections = [
  { id: 'objective', title: '1. Policy Objective & Commercial Transparency', icon: ShieldCheck },
  { id: 'service-models', title: '2. Scope of Services & Engagement Models', icon: Briefcase },
  { id: 'pre-kickoff', title: '3. Pre-Kickoff & Initial Discovery Cancellations', icon: RotateCcw },
  { id: 'milestone-sprints', title: '4. Milestone Deliverables & Sprint Billing', icon: Layers },
  { id: 'retainers', title: '5. Subscription & Monthly Retainer Cancellations', icon: RefreshCw },
  { id: 'warranty-sla', title: '6. 30-Day Code Warranty & Defect Remediation SLA', icon: CheckCircle2 },
  { id: 'third-party', title: '7. Third-Party Fees, APIs & Cloud Hosting', icon: CreditCard },
  { id: 'request-procedure', title: '8. Refund Request Procedure & Dispute Resolution', icon: Scale },
  { id: 'processing-timelines', title: '9. Processing Timelines & Reimbursement Methods', icon: Clock },
  { id: 'billing-contact', title: '10. Policy Amendments & Billing Contact Details', icon: HelpCircle },
];

export default function RefundPolicyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Refund and Cancellation Policy - Qubtic',
    description: 'Official refund, cancellation, and dispute policies for software development services by Qubtic Digital Product Studio.',
    url: 'https://qubtic.tech/refund-policy',
    publisher: {
      '@type': 'Organization',
      name: 'Qubtic Digital Product Studio',
      url: 'https://qubtic.tech',
      logo: 'https://qubtic.tech/images/brand/qubtic-green.png',
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'hello@qubtic.tech',
        contactType: 'billing and refund inquiries',
      },
    },
  };

  return (
    <div className="x-refund-policy-page-div-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header Section */}
      <section className="x-refund-policy-page-section-2">
        {/* Background Glows */}
        <div className="x-refund-policy-page-div-3" />
        <div className="x-refund-policy-page-div-4" />

        <div className="x-refund-policy-page-div-5">
          <div className="x-refund-policy-page-div-6">
            {/* Tag */}
            <div className="x-refund-policy-page-div-7">
              <RotateCcw className="x-refund-policy-page-rotate-ccw-8" />
              <span>COMMERCIAL TERMS &amp; CANCELLATION</span>
            </div>

            <h1 className="x-refund-policy-page-h1-9">
              Refund &amp; Cancellation <span className="x-refund-policy-page-span-10">Policy</span>
            </h1>

            <p className="x-refund-policy-page-p-11">
              Transparent terms explaining how deposits, milestone payments, monthly developer retainers, and quality warranties are managed across all Qubtic engineering agreements.
            </p>

            <div className="x-refund-policy-page-div-12">
              <span className="x-refund-policy-page-span-13">
                <Clock className="x-refund-policy-page-clock-14" />
                Last Updated: August 2026
              </span>
              <span className="x-refund-policy-page-span-13">
                <ShieldCheck className="x-refund-policy-page-shield-check-15" />
                Direct Merchant Compliance
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="x-refund-policy-page-div-16">
        <div className="x-refund-policy-page-div-17">
          
          {/* Sticky Table of Contents & Quick Summary Sidebar */}
          <aside className="x-refund-policy-page-aside-18">
            {/* Quick Navigation Card */}
            <div className="x-refund-policy-page-div-19">
              <div className="x-refund-policy-page-div-20">
                <FileText className="x-refund-policy-page-file-text-21" />
                <h2 className="x-refund-policy-page-h2-22">
                  Policy Table of Contents
                </h2>
              </div>

              <nav className="no-scrollbar x-refund-policy-page-nav-23">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="x-refund-policy-page-a-24"
                  >
                    <section.icon className="x-refund-policy-page-section-icon-25" />
                    <span className="x-refund-policy-page-span-26">{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Key Guarantees Summary Box */}
            <div className="x-refund-policy-page-div-27">
              <div className="x-refund-policy-page-div-28">
                <Sparkles className="x-refund-policy-page-sparkles-29" />
                <h3 className="x-refund-policy-page-h3-30">
                  Core Refund Principles
                </h3>
              </div>
              <ul className="x-refund-policy-page-ul-31">
                <li className="x-refund-policy-page-li-32">
                  <CheckCircle2 className="x-refund-policy-page-check-circle2-33" />
                  <span><strong>100% Pre-Kickoff Refund:</strong> Cancel before sprint commencement for a full deposit refund (minus gateway fees).</span>
                </li>
                <li className="x-refund-policy-page-li-32">
                  <CheckCircle2 className="x-refund-policy-page-check-circle2-33" />
                  <span><strong>Milestone Review Period:</strong> 7 days to review deliverables and request revisions before milestone sign-off.</span>
                </li>
                <li className="x-refund-policy-page-li-32">
                  <CheckCircle2 className="x-refund-policy-page-check-circle2-33" />
                  <span><strong>30-Day Defect Warranty:</strong> Free remediation of bugs and discrepancies post-deployment.</span>
                </li>
              </ul>
            </div>

            {/* Billing Support Card */}
            <div className="x-refund-policy-page-div-34">
              <h3 className="x-refund-policy-page-h3-35">Billing &amp; Invoice Support</h3>
              <p className="x-refund-policy-page-p-36">Have questions about milestone invoices, payment gateways, or cancellation terms?</p>
              <a 
                href="mailto:hello@qubtic.tech?subject=Billing%20Support%20Request"
                className="x-refund-policy-page-a-37"
              >
                <span>Contact Billing Team</span>
                <ArrowUpRight className="x-refund-policy-page-rotate-ccw-8" />
              </a>
            </div>
          </aside>

          {/* Policy Sections Document Body */}
          <main className="x-refund-policy-page-main-38">
            
            {/* Notice Callout */}
            <div className="x-refund-policy-page-div-39">
              <p className="x-refund-policy-page-p-40">Commercial Summary:</p>
              Qubtic operates on transparent, milestone-driven software delivery schedules. This Refund &amp; Cancellation Policy governs how upfront deposits, progress billing, retainer plans, and post-delivery code warranties are handled.
            </div>

            {/* Section 1 */}
            <section id="objective" className="x-refund-policy-page-section-41">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  01
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Policy Objective &amp; Commercial Transparency
                </h2>
              </div>
              <p className="x-refund-policy-page-p-45">
                At <strong>Qubtic Digital Product Studio</strong> (&ldquo;Qubtic&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;), we are committed to providing world-class software engineering, SaaS product development, Shopify ecosystem apps, and Framer digital experiences.
              </p>
              <p className="x-refund-policy-page-p-45">
                Because bespoke digital product engineering involves dedicated engineering talent, architecture planning, and custom source code creation, this policy outlines the conditions under which refunds, milestone adjustments, and contract cancellations are processed.
              </p>
            </section>

            {/* Section 2 */}
            <section id="service-models" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  02
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Scope of Services &amp; Engagement Models
                </h2>
              </div>
              <p className="x-refund-policy-page-p-45">
                Refund considerations vary based on the commercial structure of your engagement:
              </p>
              <div className="x-refund-policy-page-div-47">
                <div className="x-refund-policy-page-div-48">
                  <h4 className="x-refund-policy-page-h4-49">Fixed-Scope Milestone Contracts:</h4>
                  <p className="x-refund-policy-page-p-50">
                    Projects partitioned into distinct sprint milestones (e.g. Design, Architecture, Development, QA, Deployment) with milestone-specific deliverables and sign-off criteria.
                  </p>
                </div>
                <div className="x-refund-policy-page-div-48">
                  <h4 className="x-refund-policy-page-h4-49">Monthly Retainers &amp; Dedicated Sprints:</h4>
                  <p className="x-refund-policy-page-p-50">
                    Ongoing engineering retainers or subscription packages providing dedicated senior engineering hours, continuous maintenance, and roadmap feature execution.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="pre-kickoff" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  03
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Pre-Kickoff &amp; Initial Discovery Cancellations
                </h2>
              </div>
              <div className="x-refund-policy-page-div-51">
                <p className="x-refund-policy-page-p-52">
                  <RotateCcw className="x-refund-policy-page-rotate-ccw-53" />
                  100% Pre-Kickoff Deposit Refund:
                </p>
                <p className="x-refund-policy-page-p-54">
                  If a Client decides to cancel a project in writing prior to the formal project kickoff meeting or before custom architectural sprint work commences (within <strong>48 hours of initial deposit payment</strong>), Qubtic will issue a <strong>100% full refund</strong> of the deposit, less any non-recoverable third-party payment gateway transaction processing fees.
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section id="milestone-sprints" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  04
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Milestone Deliverables &amp; Sprint Billing
                </h2>
              </div>
              <p className="x-refund-policy-page-p-45">
                For active projects operating under a Statement of Work (SOW):
              </p>
              <ul className="x-refund-policy-page-ul-55">
                <li><strong>Completed &amp; Approved Milestones:</strong> Once a milestone deliverable is reviewed, deployed to staging, and approved by the Client, payments allocated to that milestone become final and non-refundable, as dedicated hours and IP have been transferred.</li>
                <li><strong>In-Progress Milestones:</strong> If an engagement is terminated mid-sprint, the Client is only billed for the proportional hours or completed feature modules delivered up to the termination date. Any unearned surplus deposit for future unstarted milestones is refunded.</li>
                <li><strong>Review &amp; Revision Period:</strong> Clients have <strong>seven (7) business days</strong> upon milestone delivery to test functionality and request adjustments in alignment with the SOW specifications.</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section id="retainers" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  05
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Subscription &amp; Monthly Retainer Cancellations
                </h2>
              </div>
              <p className="x-refund-policy-page-p-45">
                For monthly engineering plans and maintenance retainers:
              </p>
              <ul className="x-refund-policy-page-ul-55">
                <li>Clients may cancel ongoing monthly subscriptions at any time by providing at least <strong>fourteen (14) calendar days written notice</strong> prior to the subsequent monthly billing renewal date.</li>
                <li>Retainer fees for the currently active billing month are non-refundable once the cycle has commenced and engineering resources have been reserved.</li>
                <li>No long-term lock-in or cancellation penalties are imposed for month-to-month retainers.</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section id="warranty-sla" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  06
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  30-Day Code Warranty &amp; Defect Remediation SLA
                </h2>
              </div>
              <div className="x-refund-policy-page-div-51">
                <p className="x-refund-policy-page-p-52">
                  <ShieldCheck className="x-refund-policy-page-rotate-ccw-53" />
                  Quality Assurance Commitment:
                </p>
                <p className="x-refund-policy-page-p-54">
                  Every custom software release is backed by a <strong>30-day post-launch warranty period</strong>. In the unlikely event that a deliverable contains bugs or fails to meet the approved SOW specifications, Qubtic will remediate the defect promptly at zero additional cost.
                </p>
              </div>
              <p className="x-refund-policy-page-p-45">
                If Qubtic is unable to resolve a critical verified defect that prevents the core agreed functionality within a reasonable timeframe, the Client may be eligible for a partial or proportional refund corresponding to that specific module.
              </p>
            </section>

            {/* Section 7 */}
            <section id="third-party" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  07
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Third-Party Fees, APIs &amp; Cloud Hosting
                </h2>
              </div>
              <p className="x-refund-policy-page-p-45">
                Fees paid to external third-party service providers (including but not limited to domain registrars, Vercel hosting, Supabase infrastructure, Cloudinary media storage, Mailgun email services, Shopify app store fees, or Stripe transaction fees) are paid directly to those respective vendors and are entirely non-refundable by Qubtic.
              </p>
            </section>

            {/* Section 8 */}
            <section id="request-procedure" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  08
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Refund Request Procedure &amp; Dispute Resolution
                </h2>
              </div>
              <p className="x-refund-policy-page-p-45">
                To submit a formal refund or billing adjustment request:
              </p>
              <ol className="x-refund-policy-page-ol-56">
                <li>Submit an email to <a href="mailto:hello@qubtic.tech" className="x-refund-policy-page-a-57">hello@qubtic.tech</a> with the subject line: <strong>&ldquo;Billing Dispute / Refund Request - [Project Name]&rdquo;</strong>.</li>
                <li>Include invoice numbers, milestone details, and a clear explanation of the discrepancy or cancellation rationale.</li>
                <li>Our executive leadership and technical leads will review the request within <strong>three (3) business days</strong> to initiate an amicable resolution.</li>
              </ol>
            </section>

            {/* Section 9 */}
            <section id="processing-timelines" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  09
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Processing Timelines &amp; Reimbursement Methods
                </h2>
              </div>
              <p className="x-refund-policy-page-p-45">
                Once a refund is approved in writing:
              </p>
              <ul className="x-refund-policy-page-ul-55">
                <li>Refunds are initiated within <strong>forty-eight (48) hours</strong> of approval.</li>
                <li>Funds are returned directly to the original payment method (Stripe Credit/Debit Card, Wire Transfer, ACH, or Wise).</li>
                <li>Depending on your banking institution, funds typically reflect in your account within <strong>5 to 10 business days</strong>.</li>
              </ul>
            </section>

            {/* Section 10 */}
            <section id="billing-contact" className="x-refund-policy-page-section-46">
              <div className="x-refund-policy-page-div-42">
                <span className="x-refund-policy-page-span-43">
                  10
                </span>
                <h2 className="x-refund-policy-page-h2-44">
                  Policy Amendments &amp; Billing Contact
                </h2>
              </div>
              <p className="x-refund-policy-page-p-45">
                Qubtic reserves the right to amend this Refund &amp; Cancellation Policy. Any modifications apply prospectively to new Statements of Work and renewal periods.
              </p>
              <div className="x-refund-policy-page-div-58">
                <p className="x-refund-policy-page-p-59">Billing &amp; Commercial Accounts Department:</p>
                <p className="x-refund-policy-page-p-60">Email: <a href="mailto:hello@qubtic.tech" className="x-refund-policy-page-a-57">hello@qubtic.tech</a></p>
                <p className="x-refund-policy-page-p-60">Direct Portal: <Link href="/contact" className="x-refund-policy-page-a-57">qubtic.tech/contact</Link></p>
              </div>
            </section>

          </main>
        </div>

        {/* Bottom CTA Block */}
        <div className="x-refund-policy-page-div-61">
          <h2 className="x-refund-policy-page-h2-62">
            Partner With a Transparent, Reliable Engineering Studio
          </h2>
          <p className="x-refund-policy-page-p-63">
            Have a project in mind? Let&apos;s architect a clear scope, timeline, and milestone structure tailored to your goals.
          </p>
          <div className="x-refund-policy-page-div-64">
            <Button href="/contact" variant="primary" size="lg" className="x-refund-policy-page-button-65">
              <span>Start a Project</span>
              <ArrowUpRight className="x-refund-policy-page-arrow-up-right-66" />
            </Button>
            <Button href="/pricing" variant="outline" size="lg" className="x-refund-policy-page-button-67">
              <span>View Transparent Pricing</span>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
