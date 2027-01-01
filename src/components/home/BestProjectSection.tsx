'use client';
import './BestProjectSection.styles.css';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const projects = [
  {
    title: 'Qubtic Estate',
    platform: 'Our own software',
    href: '/estate',
    image: '/images/estate/pipeline.webp',
    category: 'Real estate CRM',
    status: 'Live',
    summary: 'Customers, site visits, sales, instalments, commissions and your whole team in one place.',
  },
  {
    title: 'Mail Marketing SaaS',
    platform: 'Email, CRM and automation',
    href: '/portfolio/mail-marketing-saas',
    image: '/images/projects/mail-marketing.svg',
    screenshot: true,
    category: 'SaaS product',
    status: 'Live',
  },
  {
    title: 'Bookify',
    platform: 'Bus tickets for Bangladesh',
    href: 'https://bookify-six-phi.vercel.app/',
    image: '/images/projects/bookify-home.png',
    screenshot: true,
    category: 'Web app',
    status: 'Live',
  },
  {
    title: 'Frame Drop',
    platform: 'Framer Marketplace',
    href: 'https://app.qubtic.tech/products/framer/plugins/frame-drop',
    image: '/images/brand/frame-drop-icon-transparent.png',
    category: 'Framer plugin',
    status: 'Live',
  },
  {
    title: 'Spin Qube',
    platform: 'Wix App Market',
    href: 'https://www.wix.com/app-market/qubtic-spin-qube-1',
    image: '/images/brand/spin-qube-logo.png',
    category: 'Wix app',
    status: 'Live',
  },
];

export default function BestProjectSection() {
  const [featured, ...secondaryProjects] = projects;

  return (
    <section className="x-best-project-section-section-1">
      <div className="x-best-project-section-div-2">
        <motion.header
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="x-best-project-section-header-3"
        >
          <div className="x-best-project-section-div-4">
            <h2 className="x-best-project-section-h2-5">
              Projects with purpose.
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="group x-best-project-section-link-6"
          >
            <span>View all work</span>
            <ArrowUpRight className="x-best-project-section-arrow-up-right-7" />
          </Link>
        </motion.header>

        <div className="x-best-project-section-div-8">
          <motion.article
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="x-best-project-section-article-9"
          >
            <Link href={featured.href} className="group x-best-project-section-link-10">
              <div className="x-best-project-section-div-11">
                <Image src={featured.image} alt={featured.title} fill priority className="x-best-project-section-image-12" sizes="(max-width: 1024px) 100vw, 58vw" />
                <div className="x-best-project-section-div-13" />
                <div className="x-best-project-section-div-14">
                  <span className="x-best-project-section-span-15">Featured</span>
                  <span className="x-best-project-section-span-15">{featured.status}</span>
                </div>
              </div>

              <div className="x-best-project-section-div-16">
                <div>
                  <p className="x-best-project-section-p-17">{featured.category} · {featured.platform}</p>
                  <h3 className="x-best-project-section-h3-18">{featured.title}</h3>
                  <p className="x-best-project-section-p-19">{featured.summary}</p>
                </div>
                <span className="x-best-project-section-span-20">
                  <ArrowUpRight className="x-best-project-section-arrow-up-right-21" />
                </span>
              </div>
            </Link>
          </motion.article>

          <div className="x-best-project-section-div-22">
            {secondaryProjects.map((project) => (
              <motion.article
                key={project.title}
                initial={false}
                animate={{ opacity: 1, x: 0 }}
              >
                <Link
                  href={project.href}
                  target={project.href.startsWith('https://') ? '_blank' : undefined}
                  rel={project.href.startsWith('https://') ? 'noopener noreferrer' : undefined}
                  className="group x-best-project-section-link-23"
                >
                  <div className="x-best-project-section-div-24">
                    <Image src={project.image} alt={project.title} fill className={cn('x-best-project-section-image-25', project.screenshot && 'x-best-project-section-image-25--screenshot')} sizes="(max-width: 1024px) 38vw, 18vw" />
                  </div>
                  <div className="x-best-project-section-div-26">
                    <div className="x-best-project-section-div-27">
                      <span>{project.category}</span>
                      <span>{project.status}</span>
                    </div>
                    <h3 className="x-best-project-section-h3-28">{project.title}</h3>
                    <div className="x-best-project-section-div-29">
                      <p className="x-best-project-section-p-30">{project.platform}</p>
                      <span className="x-best-project-section-span-31">
                        <ArrowRight className="x-best-project-section-arrow-right-32" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
