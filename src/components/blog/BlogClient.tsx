'use client';
import './blog.css';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { BlogPostItem } from '@/lib/store';
import { CloudImage } from '@/components/ui/CloudImage';
import { CustomSelect } from '@/components/ui/CustomSelect';

interface BlogClientProps {
  initialPosts: BlogPostItem[];
}

const fallbackImage = '/images/services-showcase.jpg';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'quickest', label: 'Quickest read' },
];

export function BlogClient({ initialPosts }: BlogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(initialPosts.map((p) => p.category)))];
  const [sort, setSort] = useState<string>('featured');
  const query = searchQuery.trim().toLowerCase();
  const filteredPosts = initialPosts.filter(
    (post) =>
      (selectedCategory === 'All' || post.category === selectedCategory) &&
      [post.title, post.excerpt, post.category].some((text) => text.toLowerCase().includes(query)),
  );

  const topicOptions = categories.map((cat) => {
    const count = cat === 'All' ? initialPosts.length : initialPosts.filter((p) => p.category === cat).length;
    return { value: cat, label: `${cat === 'All' ? 'All topics' : cat} (${count})` };
  });
  const byDate = (a: BlogPostItem, b: BlogPostItem) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0);
  const sortedPosts = [...filteredPosts];
  if (sort === 'newest') sortedPosts.sort(byDate);
  if (sort === 'oldest') sortedPosts.sort((a, b) => byDate(b, a));
  if (sort === 'quickest') sortedPosts.sort((a, b) => parseInt(a.readingTime, 10) - parseInt(b.readingTime, 10));

  // The opening layout (one large story, two beside it) only shows when nothing is filtered or re-ordered.
  const browsing = selectedCategory === 'All' && !query && sort === 'featured';
  const [lead, ...others] = browsing ? initialPosts : [];
  const side = others.slice(0, 2);
  const gridPosts = browsing ? initialPosts.slice(3) : sortedPosts;

  return (
    <>
      <div className="blog-tools">
        <label className="blog-search">
          <Search aria-hidden="true" />
          <span className="blog-hidden">Search articles</span>
          <input type="search" placeholder="Search articles" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </label>
        <CustomSelect id="blog-topic" label="Topic" className="blog-select" options={topicOptions} value={selectedCategory} onChange={setSelectedCategory} />
        <CustomSelect id="blog-sort" label="Sort by" className="blog-select" options={sortOptions} value={sort} onChange={setSort} />
      </div>

      {lead && (
        <div className="blog-top">
          <Link href={`/blog/${lead.slug}`} className="blog-lead">
            <span className="blog-media">
              <CloudImage src={lead.image || fallbackImage} alt="" fill priority sizes="(max-width: 1024px) 100vw, 720px" />
              <span className="blog-tag">{lead.category}</span>
            </span>
            <span className="blog-lead-text">
              <small>{lead.readingTime}</small>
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
                  <span className="blog-tag">{post.category}</span>
                </span>
                <span className="blog-card-text">
                  <small>{post.readingTime}</small>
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
                <span className="blog-tag">{post.category}</span>
              </span>
              <span className="blog-card-text">
                <small>{post.readingTime}</small>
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
