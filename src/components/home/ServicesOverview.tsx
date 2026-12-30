'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ServiceScene } from '@/components/experience/ServiceScene';

const services = [
  { number: '01', title: 'Web & SaaS Development', slug: 'web-development', description: 'Fast websites and scalable products, built to turn attention into action.' },
  { number: '02', title: 'UI/UX Design', slug: 'ui-ux-design', description: 'Clear product experiences that feel intuitive from the very first interaction.' },
  { number: '03', title: 'AI Solutions', slug: 'ai-solutions', description: 'Support chatbots, LLM features and MCP servers that do real work.' },
  { number: '04', title: 'Mobile Apps', slug: 'mobile-app-development', description: 'iOS and Android apps from one React Native codebase.' },
  { number: '05', title: 'SEO', slug: 'seo', description: 'Technical and on-page work that helps people find you in search.' },
  { number: '06', title: 'Marketing & Growth', slug: 'marketing-growth', description: 'Tracking, email and CRM automation that show what brings customers in.' },
];

export default function ServicesOverview() {
  const [activeService, setActiveService] = React.useState(0);
  const [picked, setPicked] = React.useState(false);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();

  // Cycle through the illustrations until the visitor chooses one.
  React.useEffect(() => {
    if (picked || !inView || reduceMotion) return;
    const timer = window.setInterval(() => setActiveService((current) => (current + 1) % services.length), 6000);
    return () => window.clearInterval(timer);
  }, [picked, inView, reduceMotion]);

  const pick = (index: number) => {
    setPicked(true);
    setActiveService(index);
  };

  return (
    <section className="px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative overflow-clip rounded-[28px] bg-[#0E3825] text-white sm:rounded-[40px]">
        {/* Ambient Wave Graphic Texture Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/footer-bg.jpg"
            alt="Services Ambient Texture"
            fill
            priority
            className="object-cover object-center opacity-55 mix-blend-screen"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0E3825]/90 via-[#0C3823]/70 to-[#082417]/90" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 flex flex-col gap-6 border-b border-white/20 pb-8 md:mb-16 md:flex-row md:items-end md:justify-between"
          >
            <div className="flex flex-col items-start gap-3.5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#CCFF00]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">What We Do</span>
              </div>
              <h2 className="max-w-2xl font-heading text-4xl font-semibold tracking-[-0.05em] sm:text-5xl md:text-6xl">
                Ideas, shaped into digital experiences.
              </h2>
            </div>
            <Link href="/services" className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-[#164E33]">
              <span>Explore all services</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <motion.div
              ref={stageRef}
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              className="relative min-h-[420px] overflow-hidden rounded-[24px] bg-gradient-to-br from-[#1D6343] to-[#0A2A1B] lg:sticky lg:top-28 lg:h-[560px] lg:self-start"
            >
              <div className="absolute inset-x-0 bottom-20 top-2">
                <ServiceScene index={activeService} />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#082417]/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/60">
                  <span>Selected service</span><span className="h-px w-8 bg-white/35" /><span>{services[activeService].number}</span>
                </div>
                <p className="font-heading text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">{services[activeService].title}</p>
              </div>
            </motion.div>

            <div className="divide-y divide-white/20 border-y border-white/20">
              {services.map((service, index) => {
                const isActive = activeService === index;
                return (
                  <motion.div key={`${service.number}-${service.title}`} initial={false} animate={{ opacity: 1, x: 0 }}>
                    <Link href={`/services/${service.slug}`} onMouseEnter={() => pick(index)} onFocus={() => pick(index)} className={`group grid gap-5 px-1 py-7 transition-all duration-300 sm:grid-cols-[52px_1fr_auto] sm:items-start sm:py-9 ${isActive ? 'text-white' : 'text-white/55 hover:text-white'}`}>
                      <span className="pt-1 font-mono text-xs text-white/45">{service.number}</span>
                      <div>
                        <h3 className="mb-3 font-heading text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">{service.title}</h3>
                        <p className={`max-w-lg text-sm leading-6 transition-colors ${isActive ? 'text-white/70' : 'text-white/40'}`}>{service.description}</p>
                      </div>
                      <span className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 ${isActive ? 'rotate-0 bg-white text-[#164E33]' : 'rotate-45 border border-white/25 text-white group-hover:rotate-0'}`}>
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
