'use client';
import './ServiceCard.styles.css';
import './ServiceCardGlow.css';
import * as React from 'react';
import { useInView } from 'framer-motion';
import { ServiceArt } from './ServiceArt';

import Link from 'next/link';
import { ArrowUpRight, Globe, Layers, ShoppingBag, Palette, Bot, Smartphone, PenTool, Puzzle, Workflow, Search, Megaphone, Server, Code, LayoutTemplate, Blocks, Users, TrendingUp, ClipboardCheck, Shield, MessageSquare, Sparkles, Plug } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Layers,
  ShoppingBag,
  Palette,
  Bot,
  Smartphone,
  Figma: PenTool,
  Puzzle,
  Workflow,
  Search,
  Megaphone,
    Server,
  Code,
  Layout: LayoutTemplate,
  Blocks,
  Users,
  TrendingUp,
  ClipboardCheck,
  Shield,
  MessageSquare,
  Sparkles,
  Plug,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  slug: string;
  index: number;
}

export default function ServiceCard({ title, description, icon, slug }: ServiceCardProps) {
  const Icon = iconMap[icon] || Globe;
  const ref = React.useRef<HTMLAnchorElement>(null);
  const seen = useInView(ref, { amount: 0.35 });

  const follow = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - bounds.top}px`);
  };

  return (
    <Link
      href={`/services/${slug}`}
      ref={ref}
      onPointerMove={follow}
      className={`group x-service-card-link-1 sc ${seen ? 'is-live' : ''}`}
    >
      <div>
        <ServiceArt slug={slug} />
        {/* Services added from the admin panel have no picture, so they keep the icon. */}
        <div className="x-service-card-div-2 sc-icon">
          <Icon className="x-service-card-icon-3" />
        </div>

        <h3 className="x-service-card-h3-4">
          {title}
        </h3>

        <p className="x-service-card-p-5">
          {description}
        </p>
      </div>

      <div className="x-service-card-div-6">
        <span>Learn more</span>
        <ArrowUpRight className="x-service-card-arrow-up-right-7" />
      </div>
    </Link>
  );
}
