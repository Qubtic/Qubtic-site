'use client';
import './BlogClient.styles.css';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search, Clock, Calendar, Sparkles, BookOpen } from 'lucide-react';
import { BlogPostItem } from '@/lib/store';
import { CloudImage } from '@/components/ui/CloudImage';

interface BlogClientProps {
  initialPosts: BlogPostItem[];
}

export function BlogClient({ initialPosts }: BlogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(initialPosts.map((p) => p.category)))];

  const filteredPosts = initialPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = initialPosts[0];
  const gridPosts = selectedCategory === 'All' && !searchQuery ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="x-blog-client-div-1">
      {/* Category Filter Tabs & Search Bar */}
      <div className="x-blog-client-div-2">
        {/* Category Pills */}
        <div className="no-scrollbar x-blog-client-div-3">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`x-blog-client-button-4 ${
                  isActive
                    ? 'x-blog-client-button-5'
                    : 'x-blog-client-button-6'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="x-blog-client-div-7">
          <Search className="x-blog-client-search-8" />
          <input
            type="text"
            placeholder="Search insights..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="x-blog-client-input-9"
          />
        </div>
      </div>

      {/* Featured Story Hero Card (Only when showing All and no search) */}
      {selectedCategory === 'All' && !searchQuery && featuredPost && (
        <div className="x-blog-client-div-10">
          <div className="x-blog-client-div-11">
            {/* Image Column */}
            <div className="group x-blog-client-div-12">
              <CloudImage
                src={featuredPost.image || '/images/hero-banner.jpg'}
                alt={featuredPost.title}
                fill
                priority
                className="x-blog-client-cloud-image-13"
                crop={{ type: 'auto', source: true }}
              />
              <div className="x-blog-client-div-14" />
              <span className="x-blog-client-span-15">
                <Sparkles className="x-blog-client-sparkles-16" />
                Featured Story
              </span>
            </div>

            {/* Text Content Column */}
            <div className="x-blog-client-div-17">
              <div className="x-blog-client-div-18">
                <span className="x-blog-client-span-19">
                  {featuredPost.category}
                </span>
                <div className="x-blog-client-div-20">
                  <Clock className="x-blog-client-clock-21" />
                  <span>{featuredPost.readingTime}</span>
                </div>
              </div>

              <h2 className="x-blog-client-h2-22">
                {featuredPost.title}
              </h2>

              <p className="x-blog-client-p-23">
                {featuredPost.excerpt}
              </p>

              <div className="x-blog-client-div-24">
                <div className="x-blog-client-div-18">
                  <div className="x-blog-client-div-25">
                    QC
                  </div>
                  <div>
                    <p className="x-blog-client-p-26">{featuredPost.author || 'qubtic Solutions Team'}</p>
                    <p className="x-blog-client-p-27">{featuredPost.date}</p>
                  </div>
                </div>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="group/btn x-blog-client-link-28"
                >
                  <span>Read Story</span>
                  <ArrowUpRight className="x-blog-client-arrow-up-right-29" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blog Cards Grid */}
      {gridPosts.length === 0 ? (
        <div className="x-blog-client-div-30">
          <BookOpen className="x-blog-client-book-open-31" />
          <h3 className="x-blog-client-h3-32">No matching insights found</h3>
          <p className="x-blog-client-p-33">Try adjusting your search query or selecting a different category tab.</p>
        </div>
      ) : (
        <div className="x-blog-client-div-34">
          {gridPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group x-blog-client-link-35"
            >
              {/* Image Banner */}
              <div className="x-blog-client-div-36">
                <CloudImage
                  src={post.image || '/images/services-showcase.jpg'}
                  alt={post.title}
                  fill
                  className="x-blog-client-cloud-image-37"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  crop={{ type: 'auto', source: true }}
                />
                <div className="x-blog-client-div-38" />

                <div className="x-blog-client-div-39">
                  <span className="x-blog-client-span-40">
                    {post.category}
                  </span>
                </div>

                <div className="x-blog-client-div-41">
                  {post.readingTime}
                </div>
              </div>

              {/* Card Body */}
              <div className="x-blog-client-div-42">
                <div className="x-blog-client-div-43">
                  <div className="x-blog-client-div-44">
                    <Calendar className="x-blog-client-calendar-45" />
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="x-blog-client-span-46">{post.author || 'qubtic Studio'}</span>
                  </div>

                  <h3 className="x-blog-client-h3-47">
                    {post.title}
                  </h3>

                  <p className="x-blog-client-p-48">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer Link */}
                <div className="x-blog-client-div-49">
                  <span>Read Article</span>
                  <span className="x-blog-client-span-50">
                    <ArrowUpRight className="x-blog-client-arrow-up-right-51" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
export default BlogClient;
