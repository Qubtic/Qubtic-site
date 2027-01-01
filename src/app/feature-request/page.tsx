'use client';
import './page.styles.css';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  Sparkles, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Mail, 
  Copy, 
  Check, 
  ArrowUpRight, 
  CheckCircle2, 
  Rocket, 
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { TechLoader } from '@/components/ui/TechLoader';

const CATEGORY_OPTIONS = [
  { value: 'Section Component', label: 'Section Component (Hero, Bento, Header, Pricing, Footer)' },
  { value: 'Interactive Canvas Element', label: 'Interactive Element (3D Spline, Shaders, Tabs, Carousel)' },
  { value: 'Design Tokens & Themes', label: 'Design Tokens & Themes (Liquid Glass, Obsidian, Crystal Light)' },
  { value: 'CMS & Dynamic Collections', label: 'CMS & Dynamic Collection Integrations' },
  { value: 'Accessibility (WCAG AA)', label: 'Accessibility (WCAG AA Preflight & Color Audits)' },
  { value: 'Workflow & Plugin Usability', label: 'Workflow & Canvas Productivity Tooling' },
  { value: 'Other Custom Idea', label: 'Other Custom Feature / Enhancement' },
];

const USE_CASE_OPTIONS = [
  { value: 'SaaS & AI Tech Landing Pages', label: 'SaaS & AI Tech Landing Pages' },
  { value: 'Agency & Client Portfolios', label: 'Agency & Client Portfolios' },
  { value: 'E-Commerce & DTC Storefronts', label: 'E-Commerce & DTC Storefronts' },
  { value: 'Personal Brand & Creator Hubs', label: 'Personal Brand & Creator Hubs' },
  { value: 'Web3 & Fintech Platforms', label: 'Web3 & Fintech Platforms' },
  { value: 'Multi-Page Enterprise Portals', label: 'Multi-Page Enterprise Portals' },
];

const PRIORITY_OPTIONS = [
  { value: 'Nice to Have', label: 'Nice to Have (Inspiration for future releases)' },
  { value: 'Important', label: 'Important (Planned for an upcoming client project)' },
  { value: 'Urgent / Blocker', label: 'Urgent / Blocker (Need this for an active build)' },
];

const featureRequestSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  category: z.string().min(1, 'Please select a feature category'),
  useCase: z.string().min(1, 'Please select a use case'),
  title: z.string().min(3, 'Feature title must be at least 3 characters'),
  description: z.string().min(10, 'Please describe your request in at least 10 characters'),
  referenceUrl: z.string().optional(),
  priority: z.string().min(1, 'Please select a priority'),
});

type FeatureRequestFormData = z.infer<typeof featureRequestSchema>;

export default function FeatureRequestPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('framedrop@qubtic.tech');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FeatureRequestFormData>({
    resolver: zodResolver(featureRequestSchema),
    defaultValues: {
      category: 'Section Component',
      useCase: 'SaaS & AI Tech Landing Pages',
      priority: 'Important',
    },
  });

  const onSubmit = async (data: FeatureRequestFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      const res = await fetch('/api/feature-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok && result.success) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="x-feature-request-page-div-1">
      {/* Ambient background glows */}
      <div className="x-feature-request-page-div-2" />
      <div className="x-feature-request-page-div-3" />

      <div className="x-feature-request-page-div-4">
        
        {/* Breadcrumb Navigation */}
        <div className="x-feature-request-page-div-5">
          <div className="x-feature-request-page-div-6">
            <Link href="/" className="x-feature-request-page-link-7">
              Home
            </Link>
            <span>/</span>
            <Link href="https://app.qubtic.tech/products/framer/plugins/frame-drop" className="x-feature-request-page-link-7">
              Framer
            </Link>
            <span>/</span>
            <Link href="https://app.qubtic.tech/products/framer/plugins/frame-drop" className="x-feature-request-page-link-8">
              <Image
                src="/images/brand/frame-drop-icon-transparent.png"
                alt="Frame Drop"
                width={14}
                height={14}
                className="x-feature-request-page-image-9"
              />
              <span>Frame Drop</span>
            </Link>
            <span>/</span>
            <span className="x-feature-request-page-span-10">Feature Request</span>
          </div>

          <div className="x-feature-request-page-div-11">
            <span className="x-feature-request-page-span-12">
              <span className="x-feature-request-page-span-13" />
              v0.3.0 Sprint Backlog Open
            </span>
            <Link
              href="https://app.qubtic.tech/docs/frame-drop"
              className="x-feature-request-page-link-14"
            >
              <span>Explore 34+ Drops</span>
              <ChevronRight className="x-feature-request-page-chevron-right-15" />
            </Link>
          </div>
        </div>

        {/* Hero Section Header with Showcase Card */}
        <div className="x-feature-request-page-div-16">
          <div className="x-feature-request-page-div-17">
            <div className="x-feature-request-page-div-18">
              <span className="x-feature-request-page-span-19" />
              <span className="x-feature-request-page-span-20">
                FRAME DROP &bull; COMMUNITY ROADMAP &amp; WISHLIST
              </span>
            </div>

            <h1 className="x-feature-request-page-h1-21">
              Request A Feature for <span className="x-feature-request-page-span-22">Frame Drop</span>
            </h1>

            <p className="x-feature-request-page-p-23">
              Have an idea for a high-converting landing section, liquid glass token, or workflow automation for our native Framer plugin? Submit your wishlist below. Our core engineering team reviews every request and prioritizes high-demand drops in our bi-weekly release cycle.
            </p>

            {/* Quick Feature Badges */}
            <div className="x-feature-request-page-div-24">
              <span className="x-feature-request-page-span-25">
                <Sparkles className="x-feature-request-page-sparkles-26" />
                100% Native Framer Canvas
              </span>
              <span className="x-feature-request-page-span-25">
                <Zap className="x-feature-request-page-sparkles-26" />
                Bi-Weekly Release Cadence
              </span>
              <span className="x-feature-request-page-span-25">
                <ShieldCheck className="x-feature-request-page-sparkles-26" />
                WCAG AA Compliant
              </span>
            </div>
          </div>

          {/* Hero Visual Showcase */}
          <div className="x-feature-request-page-div-27">
            <div className="x-feature-request-page-div-28">
              {/* Soft Ambient Radial Glow behind showcase */}
              <div className="x-feature-request-page-div-29" />
              <div className="x-feature-request-page-div-30" />

              {/* Showcase Container */}
              <div className="x-feature-request-page-div-31">
                {/* Window header */}
                <div className="x-feature-request-page-div-32">
                  <div className="x-feature-request-page-div-33">
                    <div className="x-feature-request-page-div-34" />
                    <div className="x-feature-request-page-div-35" />
                    <div className="x-feature-request-page-div-36" />
                  </div>
                  <div className="x-feature-request-page-div-37">
                    <Image
                      src="/images/brand/frame-drop-icon-transparent.png"
                      alt="Frame Drop"
                      width={14}
                      height={14}
                      className="x-feature-request-page-image-9"
                    />
                    <span>Frame Drop Studio</span>
                  </div>
                  <span className="x-feature-request-page-span-38">
                    v0.2.1
                  </span>
                </div>

                {/* Banner Image */}
                <div className="x-feature-request-page-div-39">
                  <Image
                    src="/images/framedrop-banner.png"
                    alt="Frame Drop Framer Plugin by Qubtic"
                    fill
                    priority
                    className="x-feature-request-page-image-40"
                    sizes="(max-width: 768px) 100vw, 480px"
                  />
                </div>

                {/* Bottom Bar */}
                <div className="x-feature-request-page-div-41">
                  <span>34+ Native Framer Sections</span>
                  <Link href="https://app.qubtic.tech/products/framer/plugins/frame-drop" className="x-feature-request-page-link-42">
                    Explore Studio &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Form + Feature Details Cards */}
        <div className="x-feature-request-page-div-43">
          
          {/* Left Column: Feature Request Form */}
          <div className="x-feature-request-page-div-44">
            <div className="x-feature-request-page-div-45">
              <div className="x-feature-request-page-div-46">
                <Sparkles className="x-feature-request-page-sparkles-47" />
              </div>
              <div>
                <h2 className="x-feature-request-page-h2-48">
                  Submit a Component or Feature Wish
                </h2>
                <p className="x-feature-request-page-p-49">
                  Tell our Framer plugin architects what section layout or tool you need next.
                </p>
              </div>
            </div>

            {submitStatus === 'success' ? (
              <div className="x-feature-request-page-div-50">
                <div className="x-feature-request-page-div-51">
                  <CheckCircle2 className="x-feature-request-page-check-circle2-52" />
                </div>
                <h3 className="x-feature-request-page-h3-53">
                  Feature Request Logged!
                </h3>
                <p className="x-feature-request-page-p-54">
                  Thank you for contributing to Frame Drop. Your idea has been submitted to the product triage queue. We&apos;ll notify you via email when it enters active development or ships in a release!
                </p>
                <Button onClick={() => setSubmitStatus('idle')} variant="dark">
                  Submit Another Feature Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="x-feature-request-page-form-55">
                {submitStatus === 'error' && (
                  <div className="x-feature-request-page-div-56">
                    Failed to submit your request. Please verify your internet connection or email us directly at <a href="mailto:framedrop@qubtic.tech" className="x-feature-request-page-a-57">framedrop@qubtic.tech</a>.
                  </div>
                )}

                {/* Row 1: Name and Email */}
                <div className="x-feature-request-page-div-58">
                  <div>
                    <label className="x-feature-request-page-label-59">
                      Your Name *
                    </label>
                    <input
                      {...register('name')}
                      placeholder="e.g. Alex Morgan"
                      className="x-feature-request-page-input-60"
                    />
                    {errors.name && (
                      <p className="x-feature-request-page-p-61">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="x-feature-request-page-label-59">
                      Framer / Work Email *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="alex@studio.design"
                      className="x-feature-request-page-input-60"
                    />
                    {errors.email && (
                      <p className="x-feature-request-page-p-61">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Studio Name & Feature Category */}
                <div className="x-feature-request-page-div-58">
                  <div>
                    <label className="x-feature-request-page-label-59">
                      Studio / Framer Handle (Optional)
                    </label>
                    <input
                      {...register('company')}
                      placeholder="e.g. Acme Agency or @alexdesign"
                      className="x-feature-request-page-input-60"
                    />
                  </div>
                  <div>
                    <Controller
                      name="category"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          label="Request Category *"
                          options={CATEGORY_OPTIONS}
                          value={field.value}
                          onChange={field.onChange}
                          error={errors.category?.message}
                        />
                      )}
                    />
                  </div>
                </div>

                {/* Row 3: Target Use Case & Priority Level */}
                <div className="x-feature-request-page-div-58">
                  <div>
                    <Controller
                      name="useCase"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          label="Target Framer Use Case *"
                          options={USE_CASE_OPTIONS}
                          value={field.value}
                          onChange={field.onChange}
                          error={errors.useCase?.message}
                        />
                      )}
                    />
                  </div>
                  <div>
                    <Controller
                      name="priority"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          label="Priority for Your Workflow *"
                          options={PRIORITY_OPTIONS}
                          value={field.value}
                          onChange={field.onChange}
                          error={errors.priority?.message}
                        />
                      )}
                    />
                  </div>
                </div>

                {/* Row 4: Feature Title */}
                <div>
                  <label className="x-feature-request-page-label-59">
                    Feature / Component Title *
                  </label>
                  <input
                    {...register('title')}
                    placeholder="e.g. Liquid Glass Interactive Pricing Matrix with Yearly Toggle"
                    className="x-feature-request-page-input-62"
                  />
                  {errors.title && (
                    <p className="x-feature-request-page-p-61">{errors.title.message}</p>
                  )}
                </div>

                {/* Row 5: Detailed Description */}
                <div>
                  <label className="x-feature-request-page-label-59">
                    Detailed Requirements &amp; Behavior *
                  </label>
                  <textarea
                    {...register('description')}
                    rows={4}
                    placeholder="Describe how you envision this component behaving on the Framer canvas. What layout options or props should be editable? What responsive breakpoints are important?"
                    className="x-feature-request-page-input-60"
                  />
                  {errors.description && (
                    <p className="x-feature-request-page-p-61">{errors.description.message}</p>
                  )}
                </div>

                {/* Row 6: Reference Link */}
                <div>
                  <label className="x-feature-request-page-label-59">
                    Reference URL / Figma Link / Live Preview (Optional)
                  </label>
                  <input
                    {...register('referenceUrl')}
                    placeholder="https://figma.com/... or https://example.com"
                    className="x-feature-request-page-input-60"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  variant="forest"
                  size="lg"
                  className="group x-feature-request-page-button-63"
                >
                  {isSubmitting ? (
                    <TechLoader size="inline" text="Submitting Feature Request..." />
                  ) : (
                    <>
                      <span>Submit Feature Request</span>
                      <ArrowUpRight className="x-feature-request-page-arrow-up-right-64" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Contact & Roadmap Details Cards */}
          <div className="x-feature-request-page-div-65">
            
            {/* Dark Forest Card */}
            <div className="x-feature-request-page-div-66">
              <div>
                <span className="x-feature-request-page-span-67">
                  DIRECT ENGINEERING LABS
                </span>
                <h3 className="x-feature-request-page-h3-68">
                  How Feature Requests Work
                </h3>
              </div>

              <div className="x-feature-request-page-div-69">
                <div className="x-feature-request-page-div-70">
                  <div className="x-feature-request-page-div-71">
                    <Layers className="x-feature-request-page-sparkles-47" />
                  </div>
                  <div>
                    <span className="x-feature-request-page-span-72">
                      1. Weekly Triage
                    </span>
                    <p className="x-feature-request-page-p-73">
                      Our lead Framer architects inspect every submission for canvas safety, responsive fluidity, and reusability.
                    </p>
                  </div>
                </div>

                <div className="x-feature-request-page-div-70">
                  <div className="x-feature-request-page-div-71">
                    <Zap className="x-feature-request-page-sparkles-47" />
                  </div>
                  <div>
                    <span className="x-feature-request-page-span-72">
                      2. Bi-Weekly Release Cadence
                    </span>
                    <p className="x-feature-request-page-p-73">
                      Top-requested components enter rapid prototyping, WCAG AA contrast audits, and deploy directly into the plugin library.
                    </p>
                  </div>
                </div>

                <div className="x-feature-request-page-div-70">
                  <div className="x-feature-request-page-div-71">
                    <ShieldCheck className="x-feature-request-page-sparkles-47" />
                  </div>
                  <div>
                    <span className="x-feature-request-page-span-72">
                      3. Zero Code Lock-in
                    </span>
                    <p className="x-feature-request-page-p-73">
                      Every dropped section generates clean, native Framer frames with full layer hierarchy and zero external runtime code.
                    </p>
                  </div>
                </div>

                <div className="x-feature-request-page-div-74">
                  <div className="x-feature-request-page-div-70">
                    <div className="x-feature-request-page-div-71">
                      <Mail className="x-feature-request-page-sparkles-47" />
                    </div>
                    <div>
                      <span className="x-feature-request-page-span-72">
                        Plugin Team Direct Line
                      </span>
                      <a
                        href="mailto:framedrop@qubtic.tech"
                        className="x-feature-request-page-a-75"
                      >
                        framedrop@qubtic.tech
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="x-feature-request-page-button-76"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="x-feature-request-page-check-77" />
                        <span className="x-feature-request-page-span-78">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="x-feature-request-page-copy-79" />
                        <span className="x-feature-request-page-span-80">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Live Roadmap Box - Matching the Instant Calendar card on Contact page */}
            <div className="group x-feature-request-page-div-81">
              {/* Subtle Ambient Radial Glow */}
              <div className="x-feature-request-page-div-82" />

              <div className="x-feature-request-page-div-83">
                <div className="x-feature-request-page-div-84">
                  <Rocket className="x-feature-request-page-rocket-85" />
                </div>
                <div className="x-feature-request-page-div-86">
                  <div className="x-feature-request-page-div-87">
                    <span className="x-feature-request-page-span-88">
                      <span className="x-feature-request-page-span-89" />
                      <span className="x-feature-request-page-span-90" />
                    </span>
                    <span>LIVE SPRINT &bull; v0.3.0</span>
                  </div>
                  <h4 className="x-feature-request-page-h4-91">
                    What We&apos;re Building Right Now
                  </h4>
                  <p className="x-feature-request-page-p-92">
                    Features currently undergoing QA testing for our next major Frame Drop plugin release:
                  </p>
                </div>
              </div>

              {/* Quick Status Pillars */}
              <div className="x-feature-request-page-div-93">
                <div className="x-feature-request-page-div-94">
                  <span className="x-feature-request-page-span-95">3D Shaders</span>
                  <span className="x-feature-request-page-span-96">In Testing</span>
                </div>
                <div className="x-feature-request-page-div-97">
                  <span className="x-feature-request-page-span-95">CMS Bento</span>
                  <span className="x-feature-request-page-span-98">In Progress</span>
                </div>
                <div className="x-feature-request-page-div-94">
                  <span className="x-feature-request-page-span-95">Crystal Light</span>
                  <span className="x-feature-request-page-span-99">Queued</span>
                </div>
              </div>

              {/* Action Button */}
              <Link
                href="https://app.qubtic.tech/docs/frame-drop"
                className="group/btn x-feature-request-page-link-100"
              >
                <span>Explore Current Component Catalog</span>
                <ArrowUpRight className="x-feature-request-page-arrow-up-right-101" />
              </Link>
            </div>

            {/* SLA Badge */}
            <div className="x-feature-request-page-div-102">
              <div className="x-feature-request-page-div-103">
                48h
              </div>
              <div>
                <p className="x-feature-request-page-p-104">
                  Guaranteed Triage Notification
                </p>
                <p className="x-feature-request-page-p-105">
                  All submitted feature requests receive a status review and email update within 48 business hours.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
