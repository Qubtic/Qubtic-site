'use client';
import './LatestInsightSection.styles.css';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { CloudImage } from '@/components/ui/CloudImage';

const insights = [
  { title: '4 ways to reduce technical debt during front-end dev', slug: 'why-nextjs-is-best-for-business', image: '/images/technical-debt-card.png', category: 'Development', readTime: '6 min' },
  { title: 'Top AI apps right now: design edition', slug: 'how-to-build-successful-saas', image: '/images/insight-2.jpg', category: 'Design tools', readTime: '8 min' },
  { title: 'Why the last thing you should cut corners on this year is your branding', slug: 'web-performance-optimization-guide', image: '/images/insight-3.jpg', category: 'Branding', readTime: '5 min' },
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
              Latest insight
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
