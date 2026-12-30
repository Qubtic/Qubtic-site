'use client';
import './ProjectFilter.styles.css';

import { cn } from '@/lib/utils';

export type FilterCategory = 'All' | 'website' | 'saas' | 'shopify' | 'framer';

interface ProjectFilterProps {
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
}

const filters: { label: string; value: FilterCategory }[] = [
  { label: 'All Work', value: 'All' },
  { label: 'Websites', value: 'website' },
  { label: 'SaaS Platforms', value: 'saas' },
  { label: 'Shopify Apps', value: 'shopify' },
  { label: 'Framer Sites', value: 'framer' },
];

export default function ProjectFilter({ activeFilter, onFilterChange }: ProjectFilterProps) {
  return (
    <div className="scrollbar-hide x-project-filter-div-1">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "x-project-filter-button-2",
            activeFilter === filter.value
              ? "x-project-filter-button-3"
              : "x-project-filter-button-4"
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
