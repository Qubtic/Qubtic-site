'use client';
import './CaseStudyLayout.styles.css';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, TrendingUp, ExternalLink, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TechIcon } from '@/components/ui/TechIcon';
import { CloudImage } from '@/components/ui/CloudImage';
import { ProductClose, ProductStory } from '@/components/portfolio/ProductStory';
import type { ProductPage } from '@/data/productPages';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

interface ResultItem {
  label: string;
  value?: string | null;
  icon?: string;
}

interface Project {
  title: string;
  client: string;
  category: string;
  year: string;
  challenge: string;
  solution: string;
  results: ResultItem[];
  techStack: string[];
  testimonial?: Testimonial;
  image?: string;
  imageFit?: 'contain';
  liveUrl?: string;
}

interface CaseStudyLayoutProps {
  project: Project;
  prevSlug?: string;
  nextSlug?: string;
  page?: ProductPage;
}

const categoryLabels: Record<string, string> = {
  website: 'Web Application',
  saas: 'SaaS Platform',
  ai: 'AI Solution',
  shopify: 'Shopify App',
  framer: 'Framer Site',
  'framer-plugin': 'Framer Plugin',
  wix: 'Wix App',
};

export default function CaseStudyLayout({ project, prevSlug, nextSlug, page }: CaseStudyLayoutProps) {
  return (
    <div className="x-case-study-layout-div-1">
      <div className="x-case-study-layout-div-2">
        {/* Breadcrumb */}
        <div className="x-case-study-layout-div-3">
          <Link href="/" className="x-case-study-layout-link-4">
            Home
          </Link>
          <span>/</span>
          <Link href="/portfolio" className="x-case-study-layout-link-4">
            Our Work
          </Link>
          <span>/</span>
          <span className="x-case-study-layout-span-5">{project.title}</span>
        </div>

        {/* Hero Meta Header */}
        <div className="x-case-study-layout-div-6">
          <div className="x-case-study-layout-div-7">
            <div className="x-case-study-layout-div-8">
              <span className="x-case-study-layout-span-9">
                {categoryLabels[project.category] || project.category}
              </span>
              <span className="x-case-study-layout-span-10">
                {[project.client && `Client: ${project.client}`, project.year && `Year ${project.year}`].filter(Boolean).join(' · ')}
              </span>
            </div>

            <h1 className="x-case-study-layout-h1-11">
              {project.title}
            </h1>

            {page && (
              <>
                <p className="product-tagline">{page.tagline}</p>
                <p className="product-lead">{page.intro}</p>
                <div className="product-actions">
                  <Link href="/contact" className="product-button product-button--solid">
                    {page.cta.button}
                  </Link>
                  <a href="#details" className="product-button">
                    See how it works
                  </a>
                </div>
              </>
            )}
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group x-case-study-layout-a-12"
            >
              <Globe className="x-case-study-layout-globe-13" />
              <span>Visit</span>
              <ExternalLink className="x-case-study-layout-external-link-14" />
            </a>
          )}
        </div>

        {/* Visual Showcase Banner */}
        <div className="group x-case-study-layout-div-15">
          <CloudImage
            src={project.image || '/images/hero-banner.jpg'}
            alt={project.title}
            fill
            priority
            className={project.imageFit ? 'x-case-study-layout-cloud-image-16 x-case-study-layout-image--contain' : 'x-case-study-layout-cloud-image-16'}
            sizes="(max-width: 1280px) 100vw, 1280px"
            crop={{ type: 'auto', source: true }}
          />

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="x-case-study-layout-a-17"
            >
              <span className="x-case-study-layout-span-18" />
              <span>Open it ↗</span>
            </a>
          )}
        </div>

        {/* 2-Column Challenge & Solution */}
        <div className="x-case-study-layout-div-19">
          <div className="x-case-study-layout-div-20">
            <span className="x-case-study-layout-span-21">
              THE PROBLEM
            </span>
            <h2 className="x-case-study-layout-h2-22">
              The Challenge
            </h2>
            <p className="x-case-study-layout-p-23">
              {project.challenge}
            </p>
          </div>

          <div className="x-case-study-layout-div-20">
            <span className="x-case-study-layout-span-21">
              ENGINEERING APPROACH
            </span>
            <h2 className="x-case-study-layout-h2-22">
              Our Solution
            </h2>
            <p className="x-case-study-layout-p-23">
              {project.solution}
            </p>
          </div>
        </div>

        {page && <ProductStory page={page} />}

        {/* Key Measurable Results with footer-bg.jpg texture overlay */}
        <div className="x-case-study-layout-div-24">
          {/* Visible Ambient Background Image matching Footer */}
          <div className="x-case-study-layout-div-25">
            <Image
              src="/images/footer-bg.jpg"
              alt="Studio Texture Background"
              fill
              priority
              className="x-case-study-layout-image-26"
              sizes="100vw"
            />
            <div className="x-case-study-layout-div-27" />
          </div>

          <div className="x-case-study-layout-div-28">
            <div className="x-case-study-layout-div-29">
              <div>
                <span className="x-case-study-layout-span-30">
                  WHAT IT DOES
                </span>
                <h2 className="x-case-study-layout-h2-31">
                  Highlights
                </h2>
              </div>
            </div>

            <div className="x-case-study-layout-div-33">
              {project.results.map((res: ResultItem | string, idx: number) => {
                const isObject = typeof res === 'object' && res !== null;
                const text = isObject ? res.label || res.value : String(res);
                const rawVal = isObject ? res.value : null;
                const val = rawVal && rawVal !== '✓' && rawVal !== (isObject ? res.label : null) ? rawVal : null;

                return (
                  <div
                    key={idx}
                    className="group x-case-study-layout-div-34"
                  >
                    {/* Top Accent Line on hover */}
                    <span className="x-case-study-layout-span-35" />

                    <div className="x-case-study-layout-div-36">
                      <span className="x-case-study-layout-span-37">
                        <TrendingUp className="x-case-study-layout-trending-up-38" />
                      </span>
                      <span className="x-case-study-layout-span-39">
                        HIGHLIGHT 0{idx + 1}
                      </span>
                    </div>

                    <div className="x-case-study-layout-div-40">
                      {val && (
                        <span className="x-case-study-layout-span-41">
                          {val}
                        </span>
                      )}
                      <p className="x-case-study-layout-p-42">
                        {text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tech Stack & Testimonial */}
        <div className="x-case-study-layout-div-43">
          <div className={project.testimonial ? 'x-case-study-layout-div-44' : 'x-case-study-layout-div-44 x-case-study-layout-stack--full'}>
            <div>
              <span className="x-case-study-layout-span-21">
                STACK
              </span>
              <h3 className="x-case-study-layout-h3-45">
                Technologies Used
              </h3>
              <div className="x-case-study-layout-div-46">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="x-case-study-layout-span-47"
                  >
                    <TechIcon name={tech} className="x-case-study-layout-tech-icon-48" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {project.testimonial && (
          <div className="x-case-study-layout-div-49">
            <p className="x-case-study-layout-p-50">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <div>
              <span className="x-case-study-layout-span-51">
                {project.testimonial.author}
              </span>
              <span className="x-case-study-layout-span-52">
                {[project.testimonial.role, project.client].filter(Boolean).join(', ')}
              </span>
            </div>
          </div>
          )}
        </div>

        {page && <ProductClose page={page} />}

        {/* Navigation Between Projects */}
        <div className="x-case-study-layout-div-53">
          {prevSlug ? (
            <Link
              href={`/portfolio/${prevSlug}`}
              className="x-case-study-layout-link-54"
            >
              <ArrowLeft className="x-case-study-layout-arrow-left-55" />
              <span>Previous Project</span>
            </Link>
          ) : <div />}

          <Button href="/portfolio" variant="dark" size="sm">
            All Case Studies
          </Button>

          {nextSlug ? (
            <Link
              href={`/portfolio/${nextSlug}`}
              className="x-case-study-layout-link-54"
            >
              <span>Next Project</span>
              <ArrowRight className="x-case-study-layout-arrow-left-55" />
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
