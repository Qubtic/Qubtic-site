'use client';
import './ServiceDetail.styles.css';

import { useState } from 'react';
import { CheckCircle2, ChevronDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface Step {
  title: string;
  description: string;
}

interface Faq {
  question: string;
  answer: string;
}

interface ServiceData {
  title: string;
  subtitle: string;
  longDescription: string[];
  process: Step[];
  features: string[];
  techStack: string[];
  faq: Faq[];
}

interface ServiceDetailProps {
  service: ServiceData;
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="x-service-detail-div-1">
      <div className="x-service-detail-div-2">
        {/* Breadcrumb */}
        <div className="x-service-detail-div-3">
          <Link href="/" className="x-service-detail-link-4">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="x-service-detail-link-4">
            Services
          </Link>
          <span>/</span>
          <span className="x-service-detail-span-5">{service.title}</span>
        </div>

        {/* Hero Section */}
        <div className="x-service-detail-div-6">
          <span className="x-service-detail-span-7">
            CAPABILITY DEEP DIVE
          </span>
          <h1 className="x-service-detail-h1-8">
            {service.title}
          </h1>
          <p className="x-service-detail-p-9">
            {service.subtitle}
          </p>
          <div className="x-service-detail-div-10">
            <Button href="/contact" variant="forest" size="md">
              <span>Request Scoping Call</span>
              <ArrowUpRight className="x-service-detail-arrow-up-right-11" />
            </Button>
            <Button href="/pricing" variant="outline" size="md">
              <span>View Pricing Plans</span>
            </Button>
          </div>
        </div>

        {/* Long Description Overview */}
        <div className="x-service-detail-div-12">
          <h2 className="x-service-detail-h2-13">
            Overview &amp; Architecture
          </h2>
          <div className="x-service-detail-div-14">
            {service.longDescription.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {/* Process Timeline Section */}
        <div className="x-service-detail-div-15">
          <div className="x-service-detail-div-16">
            <span className="x-service-detail-span-17">
              OUR STEP-BY-STEP WORKFLOW
            </span>
            <h2 className="x-service-detail-h2-18">
              Delivery Process
            </h2>
          </div>

          <div className="x-service-detail-div-19">
            {service.process.map((step, idx) => (
              <div
                key={idx}
                className="x-service-detail-div-20"
              >
                <div>
                  <span className="x-service-detail-span-21">
                    STAGE 0{idx + 1}
                  </span>
                  <h3 className="x-service-detail-h3-22">
                    {step.title}
                  </h3>
                  <p className="x-service-detail-p-23">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="x-service-detail-div-15">
          <div className="x-service-detail-div-16">
            <span className="x-service-detail-span-17">
              WHAT YOU RECEIVE
            </span>
            <h2 className="x-service-detail-h2-18">
              Core Deliverables
            </h2>
          </div>

          <div className="x-service-detail-div-24">
            {service.features.map((feature, idx) => (
              <div
                key={idx}
                className="x-service-detail-div-25"
              >
                <CheckCircle2 className="x-service-detail-check-circle2-26" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="x-service-detail-div-27">
          <span className="x-service-detail-span-28">
            TECHNICAL FOUNDATION
          </span>
          <h2 className="x-service-detail-h2-29">
            Technologies &amp; Frameworks
          </h2>
          <div className="x-service-detail-div-30">
            {service.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="x-service-detail-span-31"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="x-service-detail-div-15">
          <div className="x-service-detail-div-32">
            <span className="x-service-detail-span-17">
              QUESTIONS &amp; ANSWERS
            </span>
            <h2 className="x-service-detail-h2-18">
              Service FAQ
            </h2>
          </div>

          <div className="x-service-detail-div-33">
            {service.faq.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="x-service-detail-div-34">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="x-service-detail-button-35"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={cn(
                        'x-service-detail-chevron-down-36',
                        isOpen && 'x-service-detail-chevron-down-37'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-in fade-in x-service-detail-div-38">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="x-service-detail-div-39">
          <h3 className="x-service-detail-h3-40">
            Ready to Build Your {service.title}?
          </h3>
          <p className="x-service-detail-p-41">
            Let&apos;s evaluate your project requirements and prepare a milestone-driven plan.
          </p>
          <Button href="/contact" variant="forest" size="lg">
            <span>Start Your Project Today</span>
            <ArrowUpRight className="x-service-detail-arrow-up-right-11" />
          </Button>
        </div>
      </div>
    </div>
  );
}
