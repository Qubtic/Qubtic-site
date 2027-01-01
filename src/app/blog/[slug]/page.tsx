import './article.css';
import MarkdownIt from 'markdown-it';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getBlogPosts, type BlogPost } from '@/lib/blog';
import { Clock, Calendar, User, ArrowUpRight } from 'lucide-react';
import { CloudImage } from '@/components/ui/CloudImage';
import { ArticleReader } from '@/components/blog/ArticleReader';
import { ShareBar } from '@/components/blog/ShareBar';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const site = 'https://qubtic.tech';
// Raw HTML in the text is escaped, so post content cannot add its own markup.
const markdown = new MarkdownIt({ html: false, linkify: true });

const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Renders the article and lists its main headings, each with an id to jump to. */
function renderArticle(content: string) {
  const tokens = markdown.parse(content, {});
  const headings: { id: string; text: string }[] = [];
  tokens.forEach((token, i) => {
    if (token.type !== 'heading_open' || token.tag !== 'h2') return;
    const text = tokens[i + 1].content;
    const id = anchor(text) || `section-${i}`;
    token.attrSet('id', id);
    // The list is already numbered, so drop a number written into the heading.
    headings.push({ id, text: text.replace(/^\d+\.\s*/, '') });
  });
  return { html: markdown.renderer.render(tokens, markdown.options, {}), headings };
}

function structuredData(post: BlogPost) {
  const url = `${site}/blog/${post.slug}`;
  const published = post.published ? { datePublished: post.published, dateModified: post.published } : {};
  const graph: object[] = [
    {
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      mainEntityOfPage: url,
      url,
      ...published,
      ...(post.image ? { image: new URL(post.image, site).toString() } : {}),
      articleSection: post.category,
      author: { '@id': `${site}/#organization` },
      publisher: { '@id': `${site}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: post.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getBlogPosts()).find((p) => p.slug === slug);

  if (!post) return { title: 'Article Not Found' };

  const url = `${site}/blog/${post.slug}`;
  const images = post.image ? [{ url: post.image, alt: post.imageAlt || post.title }] : undefined;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title: post.title, description: post.excerpt, publishedTime: post.published, images },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blogPosts = await getBlogPosts();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Same category first, then the rest.
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  const { html, headings } = renderArticle(post.content || '');
  const contents = post.faq?.length ? [...headings, { id: 'common-questions', text: 'Common questions' }] : headings;

  return (
    <div className="article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(post) }} />

      <header className="article-hero">
        <div className="article-hero-text">
          <nav className="article-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">Blog</Link>
          </nav>
          <p className="article-chip">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="article-excerpt">{post.excerpt}</p>
          <ul className="article-meta">
            <li><User aria-hidden="true" />{post.author || 'Qubtic Team'}</li>
            <li><Calendar aria-hidden="true" />{post.date}</li>
            <li><Clock aria-hidden="true" />{post.readingTime}</li>
          </ul>
          <div className="article-hero-share">
            <ShareBar url={`${site}/blog/${post.slug}`} title={post.title} />
          </div>
        </div>
        {post.image && (
          <div className="article-hero-image">
            <CloudImage src={post.image} alt={post.imageAlt || post.title} fill priority sizes="(max-width: 1024px) 100vw, 560px" />
          </div>
        )}
      </header>

      <div className="article-layout">
        <aside className="article-side">
          {contents.length > 0 && (
            <nav className="article-toc" aria-label="On this page">
              <p>On this page</p>
              <ol>
                {contents.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="article-help">
            <p>Need help with this?</p>
            <span>Tell us what you are trying to do and we will suggest a next step.</span>
            <Link href="/contact">
              Talk to us
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </aside>

        <article className="article-main">
          <ArticleReader key={post.slug} />

          {post.answer && (
            <section className="article-answer" aria-label="Short answer">
              <h2>Short answer</h2>
              <p>{post.answer}</p>
            </section>
          )}

          <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />

          {post.faq && post.faq.length > 0 && (
            <section className="article-faq" id="common-questions">
              <h2>Common questions</h2>
              {post.faq.map(([question, answer], i) => (
                <details key={question} open={i === 0}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          )}

          {post.links && (
            <nav className="article-links" aria-label="Related pages">
              {post.links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </nav>
          )}

          <div className="article-share">
            <span>Found this useful? Pass it on.</span>
            <ShareBar url={`${site}/blog/${post.slug}`} title={post.title} />
          </div>
        </article>
      </div>

      {relatedPosts.length > 0 && (
        <section className="article-related">
          <h2>Keep reading</h2>
          <div className="article-related-grid">
            {relatedPosts.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="article-related-card">
                <span className="article-related-image">
                  <CloudImage src={item.image || '/images/services-showcase.jpg'} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" />
                </span>
                <span className="article-related-text">
                  <small>{item.category} · {item.readingTime}</small>
                  <strong>{item.title}</strong>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
