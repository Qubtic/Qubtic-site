'use client';
import './ProjectCard.css';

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
      className="pc"
    >
      <Link href={`/portfolio/${slug}`} className="pc-link">
        <div className="pc-media">
          <CloudImage
            src={imgSrc}
            alt={title}
            fill
            className={imageFit ? 'pc-image pc-image--contain' : 'pc-image'}
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, 360px"
            crop={{ type: 'auto', source: true }}
          />
          {metric && <span className="pc-metric">{metric}</span>}
          <span className="pc-view" aria-hidden="true">View case study</span>
        </div>

        <div className="pc-body">
          <span className="pc-category">{categoryLabels[category] || category}</span>
          <h3 className="pc-title">{title}</h3>
          <p className="pc-text">{shortDescription}</p>

          <div className="pc-foot">
            <div className="pc-techs">
              {techStack.slice(0, 2).map((tech) => (
                <span key={tech} className="pc-tech">
                  <TechIcon name={tech} className="pc-tech-icon" />
                  <span>{tech}</span>
                </span>
              ))}
              {techStack.length > 2 && <span className="pc-tech">+{techStack.length - 2}</span>}
            </div>
            <span className="pc-arrow" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
