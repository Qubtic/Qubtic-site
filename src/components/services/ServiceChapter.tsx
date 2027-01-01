'use client';
import './ServiceChapter.css';

import * as React from 'react';
import Link from 'next/link';
import { useInView } from 'framer-motion';
import { ArrowUpRight, Globe, Layers, Bot, Smartphone, Puzzle, Workflow, Search, Megaphone, Code, LayoutTemplate, Blocks, Users, TrendingUp, ClipboardCheck, Shield, MessageSquare, Sparkles, Plug } from 'lucide-react';
import { ServiceScene } from '@/components/home/ServiceShowcase';

const icons: Record<string, React.ElementType> = { Globe, Layers, Bot, Smartphone, Puzzle, Workflow, Search, Megaphone, Code, Layout: LayoutTemplate, Blocks, Users, TrendingUp, ClipboardCheck, Shield, MessageSquare, Sparkles, Plug };

interface Item {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  features: string[];
}

/** One service area: its moving picture stays in view while its services scroll past. */
export default function ServiceChapter({ title, art, services }: { title: string; art: number; services: Item[] }) {
  const stage = React.useRef<HTMLDivElement>(null);
  // The drawing is mounted when it scrolls into view, so its entrance is seen.
  const seen = useInView(stage, { amount: 0.3, once: true });

  return (
    <div className="sch">
      <div className="sch-side">
        <h3 className="sch-title">{title}</h3>
        <div ref={stage} className="sch-art">
          {seen && <ServiceScene index={art} />}
        </div>
      </div>

      <ul className="sch-list">
        {services.map((service) => {
          const Icon = icons[service.icon] || Globe;
          return (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className="sch-card">
                <span className="sch-icon"><Icon aria-hidden="true" /></span>
                <span className="sch-body">
                  <span className="sch-name">{service.title}</span>
                  <span className="sch-text">{service.shortDescription}</span>
                  <span className="sch-chips">
                    {service.features.slice(0, 3).map((feature) => <span key={feature}>{feature}</span>)}
                  </span>
                  <span className="sch-path" aria-hidden="true">
                    {['Discovery', 'Plan', 'Build', 'Launch'].map((step) => <span key={step}>{step}</span>)}
                  </span>
                </span>
                <span className="sch-go" aria-hidden="true"><ArrowUpRight /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
