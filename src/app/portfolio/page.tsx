import './page.styles.css';
import { Metadata } from 'next';
import WorkHeroSection from '@/components/portfolio/WorkHeroSection';
import WorkProcessSection from '@/components/portfolio/WorkProcessSection';
import PortfolioGallery from '@/components/portfolio/PortfolioGallery';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from 'lucide-react';
import { getProjectsDb } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Our Work & Case Studies | Qubtic Digital Product Studio',
  description:
    'Explore featured case studies and production software engineered by Qubtic across full-stack web apps, scalable SaaS platforms, Shopify applications, and Framer sites.',
  alternates: {
    canonical: 'https://qubtic.tech/portfolio',
  },
};

export default async function PortfolioPage() {
  const storeProjects = await getProjectsDb();

  const projectsData = storeProjects.map((p) => ({
    title: p.title,
    category: p.category,
    slug: p.slug,
    metric: p.metric || '',
    shortDescription: p.shortDescription,
    techStack: p.techStack || [],
  }));

  return (
    <div className="x-portfolio-page-div-1">
      {/* Hero Section featuring 3D Team Graphic */}
      <WorkHeroSection />

      <div className="x-portfolio-page-div-2" id="case-studies">
        {/* Section Header */}
        <div className="x-portfolio-page-div-3">
          <span className="x-portfolio-page-span-4">
            FEATURED PORTFOLIO
          </span>
          <h2 className="x-portfolio-page-h2-5">
            Explore Case Studies
          </h2>
          <p className="x-portfolio-page-p-6">
            Filter by category or technology stack to view comprehensive breakdowns of client challenges, technical architecture, and results.
          </p>
        </div>

        {/* Interactive Gallery */}
        <div className="x-portfolio-page-div-7">
          <PortfolioGallery initialProjects={projectsData} />
        </div>

        {/* Collaborative Process Section */}
        <WorkProcessSection />

        {/* Bottom CTA Block */}
        <div className="x-portfolio-page-div-8">
          <h2 className="x-portfolio-page-h2-9">
            Have a Project in Mind?
          </h2>
          <p className="x-portfolio-page-p-10">
            Let&apos;s build a digital product that elevates your brand and accelerates measurable growth.
          </p>
          <Button href="/contact" variant="outline" size="lg" className="x-portfolio-page-button-11">
            <span>Start a Project With Us</span>
            <ArrowUpRight className="x-portfolio-page-arrow-up-right-12" />
          </Button>
        </div>
      </div>
    </div>
  );
}
