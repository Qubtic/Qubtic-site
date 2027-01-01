import './page.styles.css';
import { Metadata } from 'next';
import WorkHeroSection from '@/components/portfolio/WorkHeroSection';
import WorkProcessSection from '@/components/portfolio/WorkProcessSection';
import PortfolioGallery from '@/components/portfolio/PortfolioGallery';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from 'lucide-react';
import { getPublicProjects } from '@/lib/public-projects';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Software, web apps, Framer plugins and Wix apps built by Qubtic.',
  alternates: {
    canonical: 'https://qubtic.tech/portfolio',
  },
};

export default async function PortfolioPage() {
  const storeProjects = await getPublicProjects();

  const projectsData = storeProjects.map((p) => ({
    title: p.title,
    category: p.category,
    slug: p.slug,
    metric: p.metric || '',
    shortDescription: p.shortDescription,
    techStack: p.techStack || [],
    image: p.image,
    imageFit: p.imageFit,
  }));

  return (
    <div className="x-portfolio-page-div-1">
      {/* Hero Section featuring 3D Team Graphic */}
      <WorkHeroSection />

      <div className="x-portfolio-page-div-2" id="case-studies">
        {/* Section Header */}
        <div className="x-portfolio-page-div-3">
          <span className="x-portfolio-page-span-4">
            OUR PROJECTS
          </span>
          <h2 className="x-portfolio-page-h2-5">
            Projects we have built
          </h2>
          <p className="x-portfolio-page-p-6">
            Software and plugins we have built. Filter by category or technology to see what each one does.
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
            Have a project in mind?
          </h2>
          <p className="x-portfolio-page-p-10">
            Tell us what you need and we will suggest how to build it.
          </p>
          <Button href="/contact" variant="outline" size="lg" className="x-portfolio-page-button-11">
            <span>Contact us</span>
            <ArrowUpRight className="x-portfolio-page-arrow-up-right-12" />
          </Button>
        </div>
      </div>
    </div>
  );
}
