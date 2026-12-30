'use client';
import './page.styles.css';

import { useState } from 'react';
import Image from 'next/image';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Phone, MapPin, Clock, ArrowUpRight, CheckCircle2, Copy, Check, Calendar, MessageSquare, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { TechLoader } from '@/components/ui/TechLoader';

const SERVICE_OPTIONS = [
  { value: 'Web Development', label: 'Web App Development' },
  { value: 'SaaS Development', label: 'SaaS Product Engineering' },
  { value: 'Shopify App', label: 'Shopify Apps & Themes' },
  { value: 'Framer Development', label: 'Framer Sites & Plugins' },
  { value: 'AI Solutions', label: 'AI Solutions' },
  { value: 'Mobile App', label: 'Mobile App' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'Wix & WordPress', label: 'Wix & WordPress' },
  { value: 'SEO & Marketing', label: 'SEO & Marketing' },
  { value: 'Other', label: 'Custom IT Solution' },
];

const BUDGET_OPTIONS = [
  { value: '<$1K', label: '< $1,000 (Quick Sprint)' },
  { value: '$1K-$5K', label: '$1,000 – $5,000 (Starter Project)' },
  { value: '$5K-$15K', label: '$5,000 – $15,000 (Growth Platform)' },
  { value: '$15K-$30K', label: '$15,000 – $30,000 (Enterprise SaaS)' },
  { value: '$30K+', label: '$30,000+ (Custom Architecture)' },
];

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  service: z.enum([
    'Web Development',
    'SaaS Development',
    'Shopify App',
    'Framer Development',
    'AI Solutions',
    'Mobile App',
    'UI/UX Design',
    'Wix & WordPress',
    'SEO & Marketing',
    'Other',
  ]),
  budget: z.enum(['<$1K', '$1K-$5K', '$5K-$15K', '$15K-$30K', '$30K+']),
  message: z.string().min(10, 'Message must be at least 10 characters long'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hello@qubtic.tech');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: 'Web Development',
      budget: '$5K-$15K',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      const res = await fetch('/api/contact', {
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
    <div className="x-contact-page-div-1">
      {/* Ambient background glows */}
      <div className="x-contact-page-div-2" />
      <div className="x-contact-page-div-3" />

      <div className="x-contact-page-div-4">
        
        {/* Hero Section Header with 3D Animated GIF Showcase */}
        <div className="x-contact-page-div-5">
          <div className="x-contact-page-div-6">
            <div className="x-contact-page-div-7">
              <span className="x-contact-page-span-8" />
              <span className="x-contact-page-span-9">
                START A CONVERSATION
              </span>
            </div>

            <h1 className="x-contact-page-h1-10">
              Let&apos;s Build Something <span className="x-contact-page-span-11">Exceptional Together</span>
            </h1>

            <p className="x-contact-page-p-12">
              Have a project in mind or need senior engineering guidance? Fill out the brief form below and our leadership team will respond within 24 business hours with a clear scoping roadmap.
            </p>
          </div>

          {/* Animated 3D Contact GIF Showcase */}
          <div className="x-contact-page-div-13">
            <div className="x-contact-page-div-14">
              {/* Soft Ambient Radial Glow behind the GIF */}
              <div className="x-contact-page-div-15" />
              <div className="x-contact-page-div-16" />

              <div className="x-contact-page-div-17">
                <Image
                  src="/images/support-agent-with-headset-on-smartphone-customer-service-assistance.gif"
                  alt="Customer Support & Assistance 3D Animation"
                  fill
                  unoptimized
                  priority
                  className="x-contact-page-image-18"
                  sizes="(max-width: 768px) 100vw, 420px"
                />
              </div>

              {/* Floating Pill Badge */}
              <div className="x-contact-page-div-19">
                <span className="x-contact-page-span-20" />
                <span>Direct Access to Engineers</span>
              </div>

              {/* Bottom Badge */}
              <div className="x-contact-page-div-21">
                <ShieldCheck className="x-contact-page-shield-check-22" />
                <span>24h Response Guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Form + Contact Cards */}
        <div className="x-contact-page-div-23">
          {/* Left Column: Form */}
          <div className="x-contact-page-div-24">
            <div className="x-contact-page-div-25">
              <div className="x-contact-page-div-26">
                <MessageSquare className="x-contact-page-message-square-27" />
              </div>
              <div>
                <h2 className="x-contact-page-h2-28">
                  Send Us a Message
                </h2>
                <p className="x-contact-page-p-29">
                  Tell us about your project scope, targets, and timeline.
                </p>
              </div>
            </div>

            {submitStatus === 'success' ? (
              <div className="x-contact-page-div-30">
                <div className="x-contact-page-div-31">
                  <CheckCircle2 className="x-contact-page-check-circle2-32" />
                </div>
                <h3 className="x-contact-page-h3-33">
                  Message Received!
                </h3>
                <p className="x-contact-page-p-34">
                  Thank you for reaching out to Qubtic. We have received your inquiry and will be in touch within 24 business hours.
                </p>
                <Button onClick={() => setSubmitStatus('idle')} variant="dark">
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="x-contact-page-form-35">
                {submitStatus === 'error' && (
                  <div className="x-contact-page-div-36">
                    Failed to send your request. Please verify your internet connection or email us directly at <a href="mailto:hello@qubtic.tech" className="x-contact-page-a-37">hello@qubtic.tech</a>.
                  </div>
                )}
                <div className="x-contact-page-div-38">
                  <div>
                    <label className="x-contact-page-label-39">
                      Your Name *
                    </label>
                    <input
                      {...register('name')}
                      placeholder="e.g. Alex Morgan"
                      className="x-contact-page-input-40"
                    />
                    {errors.name && (
                      <p className="x-contact-page-p-41">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="x-contact-page-label-39">
                      Work Email *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="alex@company.com"
                      className="x-contact-page-input-40"
                    />
                    {errors.email && (
                      <p className="x-contact-page-p-41">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="x-contact-page-div-38">
                  <div>
                    <label className="x-contact-page-label-39">
                      Company / Organization
                    </label>
                    <input
                      {...register('company')}
                      placeholder="e.g. Acme Corp"
                      className="x-contact-page-input-40"
                    />
                  </div>
                  <div>
                    <Controller
                      name="service"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          label="Service Interest"
                          options={SERVICE_OPTIONS}
                          value={field.value}
                          onChange={field.onChange}
                          error={errors.service?.message}
                        />
                      )}
                    />
                  </div>
                </div>

                <div>
                  <Controller
                    name="budget"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        label="Estimated Budget Range"
                        options={BUDGET_OPTIONS}
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.budget?.message}
                      />
                    )}
                  />
                </div>

                <div>
                  <label className="x-contact-page-label-39">
                    Project Overview &amp; Goals *
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder="Tell us about what you want to build, desired timeline, or key technical goals..."
                    className="x-contact-page-input-40"
                  />
                  {errors.message && (
                    <p className="x-contact-page-p-41">{errors.message.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  variant="forest"
                  size="lg"
                  className="group x-contact-page-button-42"
                >
                  {isSubmitting ? (
                    <TechLoader size="inline" text="Sending Project Inquiry..." />
                  ) : (
                    <>
                      <span>Send Project Inquiry</span>
                      <ArrowUpRight className="x-contact-page-arrow-up-right-43" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details Cards */}
          <div className="x-contact-page-div-44">
            <div className="x-contact-page-div-45">
              <div>
                <span className="x-contact-page-span-46">
                  DIRECT CHANNELS
                </span>
                <h3 className="x-contact-page-h3-47">
                  Let&apos;s Connect Directly
                </h3>
              </div>

              <div className="x-contact-page-div-48">
                <div className="x-contact-page-div-49">
                  <div className="x-contact-page-div-50">
                    <div className="x-contact-page-div-51">
                      <Mail className="x-contact-page-message-square-27" />
                    </div>
                    <div>
                      <span className="x-contact-page-span-52">
                        Email Us
                      </span>
                      <a
                        href="mailto:hello@qubtic.tech"
                        className="x-contact-page-a-53"
                      >
                        hello@qubtic.tech
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="x-contact-page-button-54"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="x-contact-page-check-55" />
                        <span className="x-contact-page-span-56">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="x-contact-page-copy-57" />
                        <span className="x-contact-page-span-58">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="x-contact-page-div-50">
                  <div className="x-contact-page-div-51">
                    <Phone className="x-contact-page-message-square-27" />
                  </div>
                  <div>
                    <span className="x-contact-page-span-52">
                      Call Us
                    </span>
                    <a
                      href="tel:+15551234567"
                      className="x-contact-page-a-53"
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="x-contact-page-div-50">
                  <div className="x-contact-page-div-51">
                    <MapPin className="x-contact-page-message-square-27" />
                  </div>
                  <div>
                    <span className="x-contact-page-span-52">
                      Studio Location
                    </span>
                    <span className="x-contact-page-span-59">
                      Remote-First · Worldwide Delivery
                    </span>
                  </div>
                </div>

                <div className="x-contact-page-div-50">
                  <div className="x-contact-page-div-51">
                    <Clock className="x-contact-page-message-square-27" />
                  </div>
                  <div>
                    <span className="x-contact-page-span-52">
                      Working Hours
                    </span>
                    <span className="x-contact-page-span-59">
                      Mon – Fri, 9:00 AM – 6:00 PM EST
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant Calendar Booking Box - Elevated Premium Card */}
            <div className="group x-contact-page-div-60">
              {/* Subtle Ambient Radial Glow */}
              <div className="x-contact-page-div-61" />

              <div className="x-contact-page-div-62">
                <div className="x-contact-page-div-63">
                  <Calendar className="x-contact-page-calendar-64" />
                </div>
                <div className="x-contact-page-div-65">
                  <div className="x-contact-page-div-66">
                    <span className="x-contact-page-span-67">
                      <span className="x-contact-page-span-68" />
                      <span className="x-contact-page-span-69" />
                    </span>
                    <span>LIVE CALENDAR</span>
                  </div>
                  <h4 className="x-contact-page-h4-70">
                    Prefer an Instant Scoping Call?
                  </h4>
                  <p className="x-contact-page-p-71">
                    Skip the email queue and reserve a slot directly with our Lead Solutions Architect.
                  </p>
                </div>
              </div>

              {/* Quick Pillars */}
              <div className="x-contact-page-div-72">
                <span className="x-contact-page-span-73">
                  <CheckCircle2 className="x-contact-page-check-circle2-74" />
                  <span>20-Min Call</span>
                </span>
                <span className="x-contact-page-span-75">
                  <CheckCircle2 className="x-contact-page-check-circle2-74" />
                  <span>Zero Obligation</span>
                </span>
                <span className="x-contact-page-span-73">
                  <CheckCircle2 className="x-contact-page-check-circle2-74" />
                  <span>Direct Tech Lead</span>
                </span>
              </div>

              {/* Action Button */}
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noreferrer"
                className="group/btn x-contact-page-a-76"
              >
                <span>Schedule a 20-Minute Scoping Call</span>
                <ArrowUpRight className="x-contact-page-arrow-up-right-77" />
              </a>
            </div>

            {/* SLA Badge */}
            <div className="x-contact-page-div-78">
              <div className="x-contact-page-div-79">
                24h
              </div>
              <div>
                <p className="x-contact-page-p-80">
                  Guaranteed Fast Discovery Response
                </p>
                <p className="x-contact-page-p-81">
                  All submitted inquiries receive a comprehensive scoping roadmap within one business day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
