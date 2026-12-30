import './page.styles.css';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getBlogDb } from '@/lib/store';
import { ArrowLeft, Clock, Calendar, User, Share2, ArrowUpRight } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blogPosts = await getBlogDb();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return { title: 'Article Not Found' };

  return {
    title: `${post.title} - qubtic Insights`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blogPosts = await getBlogDb();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="x-blog-slug-page-div-1">
      <div className="x-blog-slug-page-div-2">
        
        {/* Navigation Breadcrumb */}
        <div className="x-blog-slug-page-div-3">
          <Link
            href="/blog"
            className="x-blog-slug-page-link-4"
          >
            <ArrowLeft className="x-blog-slug-page-arrow-left-5" />
            <span>Back to Insights</span>
          </Link>
        </div>

        {/* Article Header */}
        <div className="x-blog-slug-page-div-6">
          <div className="x-blog-slug-page-div-7">
            {post.category}
          </div>

          <h1 className="x-blog-slug-page-h1-8">
            {post.title}
          </h1>

          <div className="x-blog-slug-page-div-9">
            <div className="x-blog-slug-page-div-10">
              <Calendar className="x-blog-slug-page-calendar-11" />
              <span>{post.date}</span>
            </div>
            <div className="x-blog-slug-page-div-10">
              <Clock className="x-blog-slug-page-calendar-11" />
              <span>{post.readingTime}</span>
            </div>
            <div className="x-blog-slug-page-div-10">
              <User className="x-blog-slug-page-calendar-11" />
              <span>{post.author || 'qubtic Team'}</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        {post.image && (
          <div className="x-blog-slug-page-div-12">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="x-blog-slug-page-image-13"
              priority
            />
          </div>
        )}

        {/* Content Body */}
        <div className="x-blog-slug-page-div-14">
          <div className="x-blog-slug-page-div-15">
            {post.excerpt}
          </div>

          <div className="prose prose-lg x-blog-slug-page-div-16">
            {post.content ? (
              <div className="x-blog-slug-page-div-17">
                {post.content}
              </div>
            ) : (
              <p>
                In today&apos;s fast-moving software and e-commerce environment, having the right architectural foundation is critical.
                From choosing the optimal rendering strategy to optimizing edge networks, our engineering team continuously experiments
                with the highest standards in digital development.
              </p>
            )}
          </div>

          {/* Share Section */}
          <div className="x-blog-slug-page-div-18">
            <span className="x-blog-slug-page-span-19">
              Share this Insight
            </span>
            <div className="x-blog-slug-page-div-20">
              <button
                type="button"
                className="x-blog-slug-page-button-21"
                title="Share Article"
              >
                <Share2 className="x-blog-slug-page-arrow-left-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="x-blog-slug-page-div-22">
            <h3 className="x-blog-slug-page-h3-23">
              Related Perspectives
            </h3>
            <div className="x-blog-slug-page-div-24">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.slug}
                  href={`/blog/${rPost.slug}`}
                  className="group x-blog-slug-page-link-25"
                >
                  <div>
                    <span className="x-blog-slug-page-span-26">
                      {rPost.category}
                    </span>
                    <h4 className="x-blog-slug-page-h4-27">
                      {rPost.title}
                    </h4>
                    <p className="x-blog-slug-page-p-28">
                      {rPost.excerpt}
                    </p>
                  </div>
                  <div className="x-blog-slug-page-div-29">
                    <span>{rPost.readingTime}</span>
                    <ArrowUpRight className="x-blog-slug-page-arrow-up-right-30" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
