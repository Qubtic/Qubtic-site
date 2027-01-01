'use client';
import './ServiceDetail.styles.css';
import './ServiceDetailHero.css';

import { useState } from 'react';
import { CheckCircle2, ChevronDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ServiceScene } from '@/components/home/ServiceShowcase';
import { serviceGroups } from '@/data/serviceCatalog';
import ServiceJourney from './ServiceJourney';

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
  group?: string;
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

  const art = Math.max(0, (serviceGroups as readonly string[]).indexOf(service.group ?? ''));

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
        <div className="sd-hero">
          <div>
            <span className="sd-group">{service.group || 'Service'}</span>
            <h1 className="sd-title">{service.title}</h1>
            <p className="sd-sub">{service.subtitle}</p>
            <div className="sd-actions">
              <Button href="/contact" variant="forest" size="md">
                <span>Talk to us</span>
                <ArrowUpRight className="x-service-detail-arrow-up-right-11" />
              </Button>
              <a href="#journey" className="sd-more">See how it goes</a>
            </div>
          </div>
          <div className="sd-art">
            <ServiceScene index={art} />
          </div>
        </div>

        {/* Long Description Overview */}
        <div className="x-service-detail-div-12">
          <h2 className="x-service-detail-h2-13">
            Overview
          </h2>
          <div className="x-service-detail-div-14">
            {service.longDescription.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {/* Process Timeline Section */}
        {service.process.length > 0 && <ServiceJourney title={service.title} steps={service.process} />}

        {/* Features Grid */}
        <div className="x-service-detail-div-15">
          <div className="x-service-detail-div-16">
            <span className="x-service-detail-span-17">
              WHAT YOU RECEIVE
            </span>
            <h2 className="x-service-detail-h2-18">
              What is included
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
            TOOLS
          </span>
          <h2 className="x-service-detail-h2-29">
            What we work with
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
              Common questions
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
            Shall we start with {service.title}?
          </h3>
          <p className="x-service-detail-p-41">
            Tell us what you need in your own words and we will suggest a plan.
          </p>
          <Button href="/contact" variant="forest" size="lg">
            <span>Contact us</span>
            <ArrowUpRight className="x-service-detail-arrow-up-right-11" />
          </Button>
        </div>
      </div>
    </div>
  );
}
