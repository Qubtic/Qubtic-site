'use client';
import './WorkProcessSection.styles.css';

import { motion } from 'framer-motion';
import { Compass, Code2, ShieldCheck, Rocket, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const steps = [
  {
    number: '01',
    title: 'Understand and plan',
    description: 'We turn your needs into a clear plan with features, steps and dates.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Build in steps',
    description: 'We write maintainable code and show you progress regularly.',
    icon: Code2,
  },
  {
    number: '03',
    title: 'Test carefully',
    description: 'We check that it works, loads quickly and is easy to use for everyone.',
    icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'Launch and support',
    description: 'We put it online, watch how it runs and help you after launch.',
    icon: Rocket,
  },
];

export default function WorkProcessSection() {
  return (
    <section className="x-work-process-section-section-1">
      {/* Background Gradients */}
      <div className="x-work-process-section-div-2" />
      <div className="x-work-process-section-div-3" />

      <div className="x-work-process-section-div-4">
        {/* Section Header */}
        <div className="x-work-process-section-div-5">
          <span className="x-work-process-section-span-6">
            HOW WE WORK
          </span>
          <h2 className="x-work-process-section-h2-7">
            How we work with you
          </h2>
          <p className="x-work-process-section-p-8">
            From the first idea to launch, you know what is happening and what comes next.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="x-work-process-section-div-9">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="x-work-process-section-div-10"
              >
                <div>
                  <div className="x-work-process-section-div-11">
                    <span className="x-work-process-section-span-12">
                      {step.number}
                    </span>
                    <div className="x-work-process-section-div-13">
                      <Icon className="x-work-process-section-icon-14" />
                    </div>
                  </div>

                  <h3 className="x-work-process-section-h3-15">
                    {step.title}
                  </h3>

                  <p className="x-work-process-section-p-16">
                    {step.description}
                  </p>
                </div>

                <div className="x-work-process-section-div-17">
                  <span>Phase {step.number}</span>
                  <ArrowRight className="x-work-process-section-arrow-right-18" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to action bar */}
        <div className="x-work-process-section-div-19">
          <Link
            href="/contact"
            className="x-work-process-section-link-20"
          >
            <span>Ready to start?</span>
            <ArrowRight className="x-work-process-section-arrow-right-21" />
          </Link>
        </div>
      </div>
    </section>
  );
}
