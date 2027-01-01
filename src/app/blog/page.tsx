import '@/components/blog/blog.css';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getBlogPosts } from '@/lib/blog';
import { BlogClient } from '@/components/blog/BlogClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Blog: websites, SaaS, AI, CRM and SEO guides',
  description:
    'Plain-language guides from Qubtic on websites, SaaS, online stores, AI, MCP servers, CRM, automation, SEO and security.',
  alternates: {
    canonical: 'https://qubtic.tech/blog',
  },
};

export default async function BlogPage() {
  // The list only needs card details, so article bodies are not sent to the browser.
  const blogPosts = (await getBlogPosts()).map(({ slug, title, excerpt, date, readingTime, category, author, image }) => ({ slug, title, excerpt, date, readingTime, category, author, image }));

  return (
    <div className="blog">
      <header className="blog-hero">
        <p className="blog-eyebrow">Qubtic blog</p>
        <h1>
          Guides that help you <em>decide</em>
        </h1>
        <p>Plain answers about websites, software, AI and getting found online, written for business owners.</p>
      </header>

      <BlogClient initialPosts={blogPosts} />

      <section className="blog-cta">
        <div>
          <h2>Have a project in mind?</h2>
          <p>Tell us what you need. We will say what we would build first.</p>
        </div>
        <Link href="/contact">
          Talk to us
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
