import './page.styles.css';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServiceChapter from '@/components/services/ServiceChapter';
import { ArrowUpRight, CheckCircle2, Layers, Cpu, Sparkles, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getServicesDb } from '@/lib/store';
import { serviceGroups } from '@/data/serviceCatalog';

// The order the areas appear on this page. Pictures are still matched by each area's place in serviceGroups.
const pageGroups = [
  'AI and business systems',
  ...serviceGroups.filter((group) => group !== 'AI and business systems'),
];

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Web Development, App, CRM, AI and SEO Services',
  description:
    'Websites on WordPress, Shopify, Wix, Webflow, Framer and React, web and mobile apps, custom software, CRM and ERP, AI, SEO, marketing, audits and security.',
  alternates: {
    canonical: 'https://qubtic.tech/services',
  },
};

export default async function ServicesPage() {
  const services = await getServicesDb();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `https://qubtic.tech/services/${s.slug}`,
      name: s.title,
      description: s.shortDescription,
    })),
  };

  return (
    <div className="x-services-page-div-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section matching Work Hero Background & Animations */}
      <section className="x-services-page-section-2">
        {/* Background Glows */}
        <div className="x-services-page-div-3" />
        <div className="x-services-page-div-4" />

        <div className="x-services-page-div-5">
          <div className="x-services-page-div-6">
            {/* Left Column: Text & CTAs */}
            <div className="x-services-page-div-7">
              {/* Watermark Tag */}
              <div className="x-services-page-div-8">
                <span className="x-services-page-span-9" />
                <span className="x-services-page-span-10">
                  OUR SERVICES
                </span>
              </div>

              <h1 className="x-services-page-h1-11">
                Services to build and <span className="x-services-page-span-12">grow your business</span>
              </h1>

              <p className="x-services-page-p-13">
                From a new website to a full business system, we help you plan it, build it and get it found. Pick the area you need, or tell us the problem and we will suggest where to start.
              </p>

              <div className="x-services-page-div-14">
                <Link
                  href="#services-grid"
                  className="group x-services-page-link-15"
                >
                  <span>See all services</span>
                  <ArrowDown className="x-services-page-arrow-down-16" />
                </Link>
                <Link
                  href="/contact"
                  className="group x-services-page-link-17"
                >
                  <span>Ask for a quote</span>
                  <ArrowUpRight className="x-services-page-arrow-up-right-18" />
                </Link>
              </div>

              {/* Quick Metrics Pills */}
              <div className="x-services-page-div-19">
                <div className="x-services-page-div-20">
                  <div className="x-services-page-div-21">
                    <CheckCircle2 className="x-services-page-check-circle2-22" />
                  </div>
                  <div>
                    <p className="x-services-page-p-23">Websites</p>
                    <p className="x-services-page-p-24">Custom or CMS</p>
                  </div>
                </div>
                <div className="x-services-page-div-20">
                  <div className="x-services-page-div-21">
                    <Layers className="x-services-page-check-circle2-22" />
                  </div>
                  <div>
                    <p className="x-services-page-p-23">Software</p>
                    <p className="x-services-page-p-24">Web and mobile</p>
                  </div>
                </div>
                <div className="x-services-page-div-25">
                  <div className="x-services-page-div-21">
                    <Cpu className="x-services-page-check-circle2-22" />
                  </div>
                  <div>
                    <p className="x-services-page-p-23">Growth</p>
                    <p className="x-services-page-p-24">SEO and marketing</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Animated Illustration with matching radial glows & floating glassmorphism badges */}
            <div className="x-services-page-div-26">
              <div className="x-services-page-div-27">
                {/* Background radial glows */}
                <div className="x-services-page-div-28" />
                <div className="x-services-page-div-29" />

                {/* 3D Animated Service Image */}
                <div className="x-services-page-div-30">
                  <Image
                    src="/images/service.gif"
                    alt="Qubtic services"
                    width={540}
                    height={540}
                    unoptimized
                    priority
                    className="x-services-page-image-31"
                  />
                </div>

                {/* Glassmorphism Badge 1 - Top Right */}
                <div className="x-services-page-div-32">
                  <span className="x-services-page-span-33" />
                  Plan, build and grow
                </div>

                {/* Glassmorphism Badge 2 - Bottom Left */}
                <div className="x-services-page-div-34">
                  <div className="x-services-page-div-35">
                    <Sparkles className="x-services-page-sparkles-36" />
                  </div>
                  <div>
                    <p className="x-services-page-p-37">Clear next steps</p>
                    <p className="x-services-page-p-38">Explained in plain words</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <div className="x-services-page-div-39" id="services-grid">
        <div className="x-services-page-div-40">
          <span className="x-services-page-span-41">
            WHAT WE DO
          </span>
          <h2 className="x-services-page-h2-42">
            Find the service you need
          </h2>
        </div>

        <nav className="x-services-jump" aria-label="Service groups">
          {pageGroups.map((group) => (
            <a key={group} href={`#${group.toLowerCase().replace(/[^a-z]+/g, '-')}`} data-group={group.toLowerCase().replace(/[^a-z]+/g, '-')}>{group}</a>
          ))}
        </nav>

        {[...pageGroups, 'More services'].map((group) => {
          const items = services.filter((service) => (service.group || 'More services') === group);
          if (!items.length) return null;
          const id = group.toLowerCase().replace(/[^a-z]+/g, '-');
          const art = Math.max(0, (serviceGroups as readonly string[]).indexOf(group));

          return (
            <section key={group} id={id} className="x-services-page-group">
              <ServiceChapter title={group} art={art} services={items.map(({ slug, title, shortDescription, icon, features }) => ({ slug, title, shortDescription, icon, features: features || [] }))} />
            </section>
          );
        })}

        {/* Bottom CTA Block */}
        <div className="x-services-page-div-44">
          <h2 className="x-services-page-h2-45">
            Not sure what you need?
          </h2>
          <p className="x-services-page-p-46">
            Describe your business and the problem in a few lines. We will reply with a suggestion.
          </p>
          <Button href="/contact" variant="outline" size="lg" className="x-services-page-button-47">
            <span>Contact us</span>
            <ArrowUpRight className="x-services-page-arrow-up-right-48" />
          </Button>
        </div>
      </div>
    </div>
  );
}
