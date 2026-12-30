'use client';
import './ServiceCard.styles.css';

import Link from 'next/link';
import { ArrowUpRight, Globe, Layers, ShoppingBag, Palette, Bot, Smartphone, PenTool, Puzzle, Workflow, Search, Megaphone, Server } from 'lucide-react';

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

  return (
    <Link
      href={`/services/${slug}`}
      className="group x-service-card-link-1"
    >
      <div>
        <div className="x-service-card-div-2">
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
        <span>Explore Service</span>
        <ArrowUpRight className="x-service-card-arrow-up-right-7" />
      </div>
    </Link>
  );
}
