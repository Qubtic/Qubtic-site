'use client';
import { serviceCatalog } from '@/data/serviceCatalog';
import './page.styles.css';

import { useState } from 'react';
import Image from 'next/image';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, MapPin, ArrowUpRight, CheckCircle2, Copy, Check, MessageSquare, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { TechLoader } from '@/components/ui/TechLoader';

const SERVICE_OPTIONS = [
  ...serviceCatalog.map((item) => ({ value: item.title, label: item.title })),
  { value: 'Something else', label: 'Something else' },
];

const BUDGET_OPTIONS = [
  { value: '<$1K', label: 'Under $1,000' },
  { value: '$1K-$5K', label: '$1,000 to $5,000' },
  { value: '$5K-$15K', label: '$5,000 to $15,000' },
  { value: '$15K-$30K', label: '$15,000 to $30,000' },
  { value: '$30K+', label: 'Over $30,000' },
];

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  service: z.string().min(1, 'Please choose a service'),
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
      service: SERVICE_OPTIONS[0].value,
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
              Tell us about <span className="x-contact-page-span-11">your project</span>
            </h1>

            <p className="x-contact-page-p-12">
              Fill in the short form below. Tell us what you need in your own words and we will reply by email with next steps.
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
                <span>Talk to the people who build</span>
              </div>

              {/* Bottom Badge */}
              <div className="x-contact-page-div-21">
                <ShieldCheck className="x-contact-page-shield-check-22" />
                <span>Reply by email</span>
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
                  A few lines about what you need and when is enough.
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
                  Thank you for reaching out to Qubtic. We have received your message and will reply by email.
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
                    About your project *
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder="What do you want to build or improve, and by when?"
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
                    <TechLoader size="inline" text="Sending..." />
                  ) : (
                    <>
                      <span>Send message</span>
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
                  Other ways to reach us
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
                    <MapPin className="x-contact-page-message-square-27" />
                  </div>
                  <div>
                    <span className="x-contact-page-span-52">
                      Where we work
                    </span>
                    <span className="x-contact-page-span-59">
                      We work remotely with clients anywhere
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* SLA Badge */}
            <div className="x-contact-page-div-78">
              <div className="x-contact-page-div-79">
                Next
              </div>
              <div>
                <p className="x-contact-page-p-80">
                  What happens next
                </p>
                <p className="x-contact-page-p-81">
                  We read your message, ask any questions and suggest a plan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
