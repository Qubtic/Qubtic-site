'use client';
import './PricingFAQ.styles.css';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    question: "What's included in each development plan?",
    answer:
      'Every plan includes development, layouts for phones and computers, browser testing, basic SEO setup and support after launch. Larger plans add custom back ends, integrations and a test environment.',
  },
  {
    question: 'Can you quote for a larger or unusual project?',
    answer:
      'Yes. If you have special security or legal needs, or an old system to move, we write a quote for that scope.',
  },
  {
    question: "How do I pay?",
    answer:
      'Usually half when we start and half when you have tested the work and it goes live.',
  },
  {
    question: 'How long does a typical project take to deliver?',
    answer:
      'As a guide, websites take 2 to 4 weeks, Shopify apps and online stores 3 to 6 weeks, and SaaS products 6 to 12 weeks, depending on the features.',
  },
  {
    question: 'Do you look after the project after launch?',
    answer:
      'Yes. We offer ongoing plans for monitoring, security updates and new features.',
  },
];

export function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="x-pricing-faq-div-1">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="x-pricing-faq-div-2">
            <button
              onClick={() => toggle(idx)}
              className="x-pricing-faq-button-3"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={cn(
                  'x-pricing-faq-chevron-down-4',
                  isOpen && 'x-pricing-faq-chevron-down-5'
                )}
              />
            </button>
            {isOpen && (
              <div className="animate-in fade-in x-pricing-faq-div-6">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
