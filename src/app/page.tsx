import './page.styles.css';
import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import BestProjectSection from '@/components/home/BestProjectSection';
import ServicesOverview from '@/components/home/ServicesOverview';
import LatestInsightSection from '@/components/home/LatestInsightSection';
import CTASection from '@/components/home/CTASection';
import { ProcessSimulation } from '@/components/experience/ProcessSimulation';
import { ToolMarquee } from '@/components/experience/ToolMarquee';
import { getSettingsDb } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Qubtic | Premier Digital Product Studio & Software Engineering',
  description:
    'Qubtic is an engineering-first digital product studio building high-performance web applications, custom SaaS platforms, Shopify applications, and Framer digital experiences.',
  alternates: {
    canonical: 'https://qubtic.tech',
  },
};

export default async function Home() {
  const settings = await getSettingsDb();

  return (
    <>
      <HeroSection settings={settings} />

      <ToolMarquee />

      {/* Editorial Quote Statement Block */}
      <section className="x-page-section-1">
        <div className="x-page-div-2">
          <p className="x-page-p-3">
            &ldquo;People build websites, develop brands, and build shops selling stuff. A better internet, for people, one site at a time. We work better and more efficiently than others.&rdquo;
          </p>
        </div>
      </section>

      {/* BEST PROJECT Section */}
      <BestProjectSection />

      {/* OUR SERVICES Section */}
      <ServicesOverview />

      {/* Animated walkthrough of how a project runs */}
      <ProcessSimulation />

      {/* LATEST INSIGHT Section */}
      <LatestInsightSection />

      {/* READY TO WORK WITH US? Section */}
      <CTASection />
    </>
  );
}
