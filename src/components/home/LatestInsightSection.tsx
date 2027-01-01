'use client';
import './LatestInsightSection.styles.css';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { CloudImage } from '@/components/ui/CloudImage';

const insights = [
  { title: 'Why Next.js is a good choice for business websites', slug: 'why-nextjs-is-best-for-business', image: '/images/blog/nextjs-website.webp', category: 'Development', readTime: '2 min' },
  { title: 'How to build a SaaS product that can grow', slug: 'how-to-build-successful-saas', image: '/images/blog/saas-build.webp', category: 'Software', readTime: '2 min' },
  { title: 'A simple guide to website speed and Core Web Vitals', slug: 'web-performance-optimization-guide', image: '/images/blog/web-speed.webp', category: 'Performance', readTime: '2 min' },
];

export default function LatestInsightSection() {
  return (
    <section className="x-latest-insight-section-section-1">
      <div className="x-latest-insight-section-div-2">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="x-latest-insight-section-div-3"
        >
          <div className="x-latest-insight-section-div-4">
            <h2 className="x-latest-insight-section-h2-5">
              From our blog
            </h2>
          </div>
          <Link href="/blog" className="group x-latest-insight-section-link-6">
            <span>View all articles</span>
            <ArrowUpRight className="x-latest-insight-section-arrow-up-right-7" />
          </Link>
        </motion.div>

        <div className="x-latest-insight-section-div-8">
          {insights.map((item, index) => (
            <motion.article
              key={item.slug}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="x-latest-insight-section-article-9"
            >
              <Link href={`/blog/${item.slug}`} className="group x-latest-insight-section-link-10">
                <div className="x-latest-insight-section-div-11">
                  <CloudImage src={item.image} alt={item.title} fill className="x-latest-insight-section-cloud-image-12" sizes="(max-width: 768px) 100vw, 33vw" crop={{ type: 'auto', source: true }} />
                  <div className="x-latest-insight-section-div-13" />
                  <span className="x-latest-insight-section-span-14">{item.category}</span>
                </div>

                <div className="x-latest-insight-section-div-15">
                  <div className="x-latest-insight-section-div-16">
                    <span>Insight {String(index + 1).padStart(2, '0')}</span>
                    <span>{item.readTime} read</span>
                  </div>
                  <h3 className="x-latest-insight-section-h3-17">{item.title}</h3>
                  <div className="x-latest-insight-section-div-18">
                    <span>Read article</span>
                    <span className="x-latest-insight-section-span-19">
                      <ArrowUpRight className="x-latest-insight-section-arrow-up-right-20" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
