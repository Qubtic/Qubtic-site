'use client';
import './PortfolioGallery.styles.css';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProjectCard from '@/components/portfolio/ProjectCard';

interface Project {
  title: string;
  category: string;
  slug: string;
  shortDescription: string;
  metric?: string;
  techStack?: string[];
  image?: string;
  imageFit?: 'contain';
  liveUrl?: string;
}

interface PortfolioGalleryProps {
  initialProjects: Project[];
}

export default function PortfolioGallery({ initialProjects }: PortfolioGalleryProps) {
  const [filter, setFilter] = useState<string>('all');
  const [selectedTech, setSelectedTech] = useState<string>('all');

  // Extract all unique tech tags
  const allTechs = Array.from(
    new Set(initialProjects.flatMap((p) => p.techStack || []))
  );

  const filteredProjects = initialProjects.filter((project) => {
    const matchesCategory = filter === 'all' || project.category === filter;
    const matchesTech =
      selectedTech === 'all' || (project.techStack && project.techStack.includes(selectedTech));
    return matchesCategory && matchesTech;
  });

  // Only categories that have a project get a tab.
  const filterOptions = [
    { label: 'All Projects', value: 'all' },
    ...[
      { label: 'Web Applications', value: 'website' },
      { label: 'SaaS Platforms', value: 'saas' },
      { label: 'AI Solutions', value: 'ai' },
      { label: 'Framer Plugins', value: 'framer-plugin' },
      { label: 'Wix Apps', value: 'wix' },
      { label: 'Shopify Apps', value: 'shopify' },
      { label: 'Framer Sites', value: 'framer' },
    ].filter((option) => initialProjects.some((project) => project.category === option.value)),
  ];

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="x-portfolio-gallery-div-1">
        {filterOptions.map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`x-portfolio-gallery-button-2 ${
              filter === item.value
                ? 'x-portfolio-gallery-button-3'
                : 'x-portfolio-gallery-button-4'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tech Stack Sub-filters */}
      <div className="x-portfolio-gallery-div-5">
        <span className="x-portfolio-gallery-span-6">
          Filter by Tech:
        </span>
        <button
          onClick={() => setSelectedTech('all')}
          className={`x-portfolio-gallery-button-7 ${
            selectedTech === 'all'
              ? 'x-portfolio-gallery-button-8'
              : 'x-portfolio-gallery-button-9'
          }`}
        >
          All Tech
        </button>
        {allTechs.map((tech) => (
          <button
            key={tech}
            onClick={() => setSelectedTech(tech === selectedTech ? 'all' : tech)}
            className={`x-portfolio-gallery-button-7 ${
              selectedTech === tech
                ? 'x-portfolio-gallery-button-8'
                : 'x-portfolio-gallery-button-9'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="x-portfolio-gallery-div-10">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const originalIndex = initialProjects.findIndex((item) => item.slug === project.slug);
            return (
              <ProjectCard
                key={project.slug}
                title={project.title}
                category={project.category}
                slug={project.slug}
                shortDescription={project.shortDescription}
                metric={project.metric}
                techStack={project.techStack}
                image={project.image}
                imageFit={project.imageFit}
                liveUrl={project.liveUrl}
                index={originalIndex}
              />
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
