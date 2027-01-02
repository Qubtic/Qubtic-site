import './page.styles.css';
import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import BestProjectSection from '@/components/home/BestProjectSection';
import ServicesOverview from '@/components/home/ServicesOverview';
import LatestInsightSection from '@/components/home/LatestInsightSection';
import CTASection from '@/components/home/CTASection';
import { BuildStory } from '@/components/showcase/BuildStory';
import { HomeFaq } from '@/components/showcase/HomeFaq';
import { PlatformBand } from '@/components/showcase/PlatformBand';
import { WhatWeBuild } from '@/components/showcase/WhatWeBuild';
import { getSettingsDb } from '@/lib/store';
import { getBlogPosts } from '@/lib/blog';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: { absolute: 'Qubtic | Web Development, Apps, CRM, AI and SEO Services' },
  description:
    'Qubtic builds websites, web and mobile apps, CRM and ERP systems, AI integrations and automations, and helps businesses grow with SEO and marketing.',
  alternates: {
    canonical: 'https://qubtic.tech',
  },
};

export default async function Home() {
  const settings = await getSettingsDb();
  const latestPosts = (await getBlogPosts())
    .slice(0, 3)
    .map(({ slug, title, image, category, readingTime }) => ({ slug, title, image, category, readingTime }));

  return (
    <>
      <HeroSection settings={settings} />

      <WhatWeBuild />

      <BuildStory />

      {/* Editorial Quote Statement Block */}
      <section className="x-page-section-1">
        <div className="x-page-div-2">
          <p className="x-page-p-3">
            We build the website, app or system your business needs, explain it in plain words and stay to help it grow.
          </p>
        </div>
      </section>

      {/* BEST PROJECT Section */}
      <BestProjectSection />

      {/* OUR SERVICES Section */}
      <ServicesOverview />

      <PlatformBand />

      {/* LATEST INSIGHT Section */}
      <LatestInsightSection posts={latestPosts} />

      <HomeFaq />

      {/* READY TO WORK WITH US? Section */}
      <CTASection />
    </>
  );
}
