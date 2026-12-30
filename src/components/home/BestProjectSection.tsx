'use client';
import './BestProjectSection.styles.css';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Lakote Real Estate',
    location: 'Jakarta, Indonesia',
    href: '/portfolio/nexthub',
    image: '/images/services-showcase.jpg',
    category: 'Digital platform',
    year: '2026',
    summary: 'A refined property discovery experience designed around clarity, confidence, and effortless exploration.',
  },
  {
    title: 'Musikalis Music Platform',
    location: 'Kuala Lumpur, Malaysia',
    href: '/portfolio/analytix-pro',
    image: '/images/project-music.jpg',
    category: 'Product design',
    year: '2025',
  },
  {
    title: 'Bankot Financial Web',
    location: 'Sydney, Australia',
    href: '/portfolio/stocksync',
    image: '/images/work-2.jpg',
    category: 'Web experience',
    year: '2025',
  },
  {
    title: 'Course Online Platform',
    location: 'Dubai, UAE',
    href: '/portfolio/pixel-studio',
    image: '/images/hero-banner.jpg',
    category: 'Learning platform',
    year: '2024',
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
                  <span className="x-best-project-section-span-15">{featured.year}</span>
                </div>
              </div>

              <div className="x-best-project-section-div-16">
                <div>
                  <p className="x-best-project-section-p-17">{featured.category} · {featured.location}</p>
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
                <Link href={project.href} className="group x-best-project-section-link-23">
                  <div className="x-best-project-section-div-24">
                    <Image src={project.image} alt={project.title} fill className="x-best-project-section-image-25" sizes="(max-width: 1024px) 38vw, 18vw" />
                  </div>
                  <div className="x-best-project-section-div-26">
                    <div className="x-best-project-section-div-27">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="x-best-project-section-h3-28">{project.title}</h3>
                    <div className="x-best-project-section-div-29">
                      <p className="x-best-project-section-p-30">{project.location}</p>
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
