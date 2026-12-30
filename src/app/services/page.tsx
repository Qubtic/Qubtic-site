import './page.styles.css';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServiceCard from '@/components/services/ServiceCard';
import { ArrowUpRight, CheckCircle2, Layers, Cpu, Sparkles, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getServicesDb } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Digital Engineering Services | Qubtic Digital Product Studio',
  description:
    'Web and SaaS development, AI integrations, mobile apps, UI/UX design, Shopify, Framer, Wix and WordPress, SEO, marketing and DevOps.',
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
                  ENGINEERING CAPABILITIES
                </span>
              </div>

              <h1 className="x-services-page-h1-11">
                End-To-End Digital <span className="x-services-page-span-12">Product Engineering</span>
              </h1>

              <p className="x-services-page-p-13">
                We architect, design, and engineer mission-critical digital systems. From high-converting web applications to multi-tenant SaaS platforms and bespoke Shopify extensions, our code is built for speed, resilience, and maximum commercial impact.
              </p>

              <div className="x-services-page-div-14">
                <Link
                  href="#services-grid"
                  className="group x-services-page-link-15"
                >
                  <span>Explore Capabilities</span>
                  <ArrowDown className="x-services-page-arrow-down-16" />
                </Link>
                <Link
                  href="/contact"
                  className="group x-services-page-link-17"
                >
                  <span>Request Custom Quote</span>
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
                    <p className="x-services-page-p-23">99.9%</p>
                    <p className="x-services-page-p-24">SLA &amp; Uptime</p>
                  </div>
                </div>
                <div className="x-services-page-div-20">
                  <div className="x-services-page-div-21">
                    <Layers className="x-services-page-check-circle2-22" />
                  </div>
                  <div>
                    <p className="x-services-page-p-23">Full-Stack</p>
                    <p className="x-services-page-p-24">Architecture</p>
                  </div>
                </div>
                <div className="x-services-page-div-25">
                  <div className="x-services-page-div-21">
                    <Cpu className="x-services-page-check-circle2-22" />
                  </div>
                  <div>
                    <p className="x-services-page-p-23">100%</p>
                    <p className="x-services-page-p-24">Modern Stack</p>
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
                    alt="Qubtic Digital Engineering Services"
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
                  Full-Cycle Engineering
                </div>

                {/* Glassmorphism Badge 2 - Bottom Left */}
                <div className="x-services-page-div-34">
                  <div className="x-services-page-div-35">
                    <Sparkles className="x-services-page-sparkles-36" />
                  </div>
                  <div>
                    <p className="x-services-page-p-37">Production-Ready Code</p>
                    <p className="x-services-page-p-38">Scalable &amp; High-Performance</p>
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
            SPECIALIZED DISCIPLINES
          </span>
          <h2 className="x-services-page-h2-42">
            Tailored Engineering Solutions
          </h2>
        </div>

        <div className="x-services-page-div-43">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              title={service.title}
              description={service.shortDescription}
              icon={service.icon}
              slug={service.slug}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA Block */}
        <div className="x-services-page-div-44">
          <h2 className="x-services-page-h2-45">
            Ready to Build Something Extraordinary?
          </h2>
          <p className="x-services-page-p-46">
            Schedule an architectural discovery session with our engineering leads to discuss your scope, tech stack, and roadmap.
          </p>
          <Button href="/contact" variant="outline" size="lg" className="x-services-page-button-47">
            <span>Start a Project</span>
            <ArrowUpRight className="x-services-page-arrow-up-right-48" />
          </Button>
        </div>
      </div>
    </div>
  );
}
