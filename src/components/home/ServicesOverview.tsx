'use client';
import './ServicesOverview.styles.css';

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
    <section className="x-services-overview-section-1">
      <div className="x-services-overview-div-2">
        {/* Ambient Wave Graphic Texture Background */}
        <div className="x-services-overview-div-3">
          <Image
            src="/images/footer-bg.jpg"
            alt="Services Ambient Texture"
            fill
            priority
            className="x-services-overview-image-4"
            sizes="100vw"
          />
          <div className="x-services-overview-div-5" />
        </div>

        <div className="x-services-overview-div-6">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="x-services-overview-div-7"
          >
            <div className="x-services-overview-div-8">
              <div className="x-services-overview-div-9">
                <span className="x-services-overview-span-10" />
                <span className="x-services-overview-span-11">What We Do</span>
              </div>
              <h2 className="x-services-overview-h2-12">
                Ideas, shaped into digital experiences.
              </h2>
            </div>
            <Link href="/services" className="group x-services-overview-link-13">
              <span>Explore all services</span>
              <ArrowUpRight className="x-services-overview-arrow-up-right-14" />
            </Link>
          </motion.div>

          <div className="x-services-overview-div-15">
            <motion.div
              ref={stageRef}
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              className="x-services-overview-div-16"
            >
              <div className="x-services-overview-div-17">
                <ServiceScene index={activeService} />
              </div>
              <div className="x-services-overview-div-18" />
              <div className="x-services-overview-div-19">
                <div className="x-services-overview-div-20">
                  <span>Selected service</span><span className="x-services-overview-span-21" /><span>{services[activeService].number}</span>
                </div>
                <p className="x-services-overview-p-22">{services[activeService].title}</p>
              </div>
            </motion.div>

            <div className="x-services-overview-div-23">
              {services.map((service, index) => {
                const isActive = activeService === index;
                return (
                  <motion.div key={`${service.number}-${service.title}`} initial={false} animate={{ opacity: 1, x: 0 }}>
                    <Link href={`/services/${service.slug}`} onMouseEnter={() => pick(index)} onFocus={() => pick(index)} className={`group x-services-overview-link-24 ${isActive ? 'x-services-overview-link-25' : 'x-services-overview-link-26'}`}>
                      <span className="x-services-overview-span-27">{service.number}</span>
                      <div>
                        <h3 className="x-services-overview-h3-28">{service.title}</h3>
                        <p className={`x-services-overview-p-29 ${isActive ? 'x-services-overview-p-30' : 'x-services-overview-p-31'}`}>{service.description}</p>
                      </div>
                      <span className={`x-services-overview-span-32 ${isActive ? 'x-services-overview-span-33' : 'x-services-overview-span-34'}`}>
                        <ArrowUpRight className="x-services-overview-arrow-up-right-35" />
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
