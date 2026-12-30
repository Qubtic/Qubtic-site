import './page.styles.css';
import Image from 'next/image';
import { getBlogDb } from '@/lib/store';
import { BlogClient } from '@/components/blog/BlogClient';
import { Button } from '@/components/ui/Button';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Insights & Technical Blog | Qubtic Digital Product Studio',
  description:
    'Deep dives and technical insights on full-stack SaaS architecture, Shopify apps, and modern web engineering by the Qubtic team.',
  alternates: {
    canonical: 'https://qubtic.tech/blog',
  },
};

export default async function BlogPage() {
  const blogPosts = await getBlogDb();

  return (
    <div className="x-blog-page-div-1">
      <div className="x-blog-page-div-2">
        {/* Modern Studio 2-Column Hero Section with 3D Image */}
        <div className="warm-ambient-bg x-blog-page-div-3">
          <div className="x-blog-page-div-4">
            {/* Left Text Column */}
            <div className="x-blog-page-div-5">
              <span className="x-blog-page-span-6">
                ENGINEERING &amp; DESIGN INSIGHTS
              </span>

              <h1 className="x-blog-page-h1-7">
                LATEST INSIGHTS
              </h1>

              <p className="x-blog-page-p-8">
                In-depth perspectives on modern web frameworks, SaaS product engineering, e-commerce development, and conversion design.
              </p>

              <div className="x-blog-page-div-9">
                <div className="x-blog-page-div-10">
                  <span className="x-blog-page-span-11" />
                  <span>5+ Published Guides</span>
                </div>
                <div className="x-blog-page-div-10">
                  <span>Weekly Technical Writeups</span>
                </div>
              </div>
            </div>

            {/* Right 3D Illustration Column */}
            <div className="x-blog-page-div-12">
              <div className="x-blog-page-div-13">
                <Image
                  src="/images/blog-hero-3d.png"
                  alt="Qubtic Blog Engineering Insights"
                  fill
                  priority
                  className="x-blog-page-image-14"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Client Component with Search, Category Tabs, Featured Hero, and Grid */}
        <BlogClient initialPosts={blogPosts} />

        {/* Newsletter Signup Banner */}
        <div className="x-blog-page-div-15">
          <span className="x-blog-page-span-16">
            STAY AHEAD OF THE CURVE
          </span>
          <h3 className="x-blog-page-h3-17">
            Subscribe to qubtic Engineering Insights
          </h3>
          <p className="x-blog-page-p-18">
            Get monthly technical writeups on Next.js performance, SaaS architecture, and conversion UI/UX delivered directly to your inbox.
          </p>
          <div className="x-blog-page-div-19">
            <input
              type="email"
              placeholder="Enter your email address"
              className="x-blog-page-input-20"
            />
            <Button variant="lime" size="md">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
