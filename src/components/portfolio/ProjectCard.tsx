'use client';
import './ProjectCard.styles.css';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { TechIcon } from '@/components/ui/TechIcon';
import { CloudImage } from '@/components/ui/CloudImage';

interface ProjectCardProps {
  title: string;
  category: string;
  slug: string;
  shortDescription: string;
  metric?: string;
  techStack?: string[];
  image?: string;
  imageFit?: 'contain';
  liveUrl?: string;
  index: number;
}

const categoryLabels: Record<string, string> = {
  website: 'Web Development',
  saas: 'SaaS Platform',
  ai: 'AI Solution',
  shopify: 'Shopify App',
  framer: 'Framer Site',
  'framer-plugin': 'Framer Plugin',
  wix: 'Wix App',
};

const projectImages: Record<string, string> = {
  nexthub: '/images/services-showcase.jpg',
  'analytix-pro': '/images/project-music.jpg',
  stocksync: '/images/work-2.jpg',
  'pixel-studio': '/images/hero-banner.jpg',
  medflow: '/images/work-1.jpg',
  'foodie-express': '/images/insight-1.jpg',
};

export default function ProjectCard({
  title,
  category,
  slug,
  shortDescription,
  metric,
  techStack = [],
  image,
  imageFit,
  index,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const imgSrc = image ?? projectImages[slug] ?? '/images/work-1.jpg';

  return (
    <motion.article
      layout
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="x-project-card-article-1"
    >
      <Link
        href={`/portfolio/${slug}`}
        className="group x-project-card-link-2"
      >
        <div className="x-project-card-div-3">
          <CloudImage
            src={imgSrc}
            alt={title}
            fill
            className={imageFit ? 'x-project-card-cloud-image-4 x-project-card-image--contain' : 'x-project-card-cloud-image-4'}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            crop={{ type: 'auto', source: true }}
          />
          <div className="x-project-card-div-5" />

          <div className="x-project-card-div-6">
            <span className="x-project-card-span-7">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="x-project-card-span-8">
              {categoryLabels[category] || category}
            </span>
          </div>

          {metric && (
            <div className="x-project-card-div-9">
              {metric}
            </div>
          )}

          <div className="x-project-card-div-10">
            <span className="x-project-card-span-11">View case study</span>
            <span className="x-project-card-span-12">
              <ArrowUpRight className="x-project-card-arrow-up-right-13" />
            </span>
          </div>
        </div>

        <div className="x-project-card-div-14">
          <span className="x-project-card-span-15" />
          <span className="x-project-card-span-16" />

          <div className="x-project-card-div-17">
            <span>Case study</span>
            <span className="x-project-card-span-18" />
            <span>QBT / {String(index + 1).padStart(2, '0')}</span>
          </div>

          <h3 className="x-project-card-h3-19">
            {title}
          </h3>
          <p className="x-project-card-p-20">
            {shortDescription}
          </p>

          <div className="x-project-card-div-21">
            <div className="x-project-card-div-22">
              {techStack.slice(0, 2).map((tech) => (
                <span key={tech} className="x-project-card-span-23">
                  <TechIcon name={tech} className="x-project-card-tech-icon-24" />
                  <span>{tech}</span>
                </span>
              ))}
              {techStack.length > 2 && (
                <span className="x-project-card-span-25">
                  +{techStack.length - 2}
                </span>
              )}
            </div>

            <span className="x-project-card-span-26">
              <ArrowUpRight className="x-project-card-arrow-up-right-27" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
