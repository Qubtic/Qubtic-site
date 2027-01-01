'use client';
import './blog.css';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { BlogPostItem } from '@/lib/store';
import { CloudImage } from '@/components/ui/CloudImage';

interface BlogClientProps {
  initialPosts: BlogPostItem[];
}

const fallbackImage = '/images/services-showcase.jpg';

export function BlogClient({ initialPosts }: BlogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(initialPosts.map((p) => p.category)))];
  const query = searchQuery.trim().toLowerCase();
  const filteredPosts = initialPosts.filter(
    (post) =>
      (selectedCategory === 'All' || post.category === selectedCategory) &&
      [post.title, post.excerpt, post.category].some((text) => text.toLowerCase().includes(query)),
  );

  // The opening layout (one large story, two beside it) only shows when nothing is filtered.
  const browsing = selectedCategory === 'All' && !query;
  const [lead, ...others] = browsing ? initialPosts : [];
  const side = others.slice(0, 2);
  const gridPosts = browsing ? initialPosts.slice(3) : filteredPosts;

  return (
    <>
      <div className="blog-tools">
        <label className="blog-search">
          <Search aria-hidden="true" />
          <span className="blog-hidden">Search articles</span>
          <input type="search" placeholder="Search articles" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </label>
        <div className="blog-filters" role="group" aria-label="Filter by topic">
          {categories.map((cat) => (
            <button key={cat} type="button" aria-pressed={selectedCategory === cat} onClick={() => setSelectedCategory(cat)}>
              {cat}
              <small>{cat === 'All' ? initialPosts.length : initialPosts.filter((p) => p.category === cat).length}</small>
            </button>
          ))}
        </div>
      </div>

      {lead && (
        <div className="blog-top">
          <Link href={`/blog/${lead.slug}`} className="blog-lead">
            <span className="blog-media">
              <CloudImage src={lead.image || fallbackImage} alt="" fill priority sizes="(max-width: 1024px) 100vw, 720px" />
            </span>
            <span className="blog-lead-text">
              <small>{lead.category} · {lead.readingTime}</small>
              <strong>{lead.title}</strong>
              <span>{lead.excerpt}</span>
              <span className="blog-more">
                Read the guide
                <ArrowUpRight aria-hidden="true" />
              </span>
            </span>
          </Link>

          <div className="blog-side">
            {side.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
                <span className="blog-media">
                  <CloudImage src={post.image || fallbackImage} alt="" fill sizes="(max-width: 1024px) 100vw, 420px" />
                </span>
                <span className="blog-card-text">
                  <small>{post.category} · {post.readingTime}</small>
                  <strong>{post.title}</strong>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <h2 className="blog-heading" aria-live="polite">
        {browsing ? 'All guides' : `${filteredPosts.length} ${filteredPosts.length === 1 ? 'article' : 'articles'}`}
      </h2>

      {!browsing && gridPosts.length === 0 ? (
        <p className="blog-empty">Nothing matches yet. Try another word or topic.</p>
      ) : (
        <div className="blog-grid">
          {gridPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
              <span className="blog-media">
                <CloudImage src={post.image || fallbackImage} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              </span>
              <span className="blog-card-text">
                <small>{post.category} · {post.readingTime}</small>
                <strong>{post.title}</strong>
                <span>{post.excerpt}</span>
                <span className="blog-more">
                  Read article
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
export default BlogClient;
