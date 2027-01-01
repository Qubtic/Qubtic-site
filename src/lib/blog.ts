import { blogArticles, type BlogArticle } from '@/data/blogArticles';
import { getBlogDb, type BlogPostItem } from '@/lib/store';

export type BlogPost = BlogPostItem & Partial<Pick<BlogArticle, 'answer' | 'faq' | 'links' | 'imageAlt' | 'published'>>;

const readingTime = (article: BlogArticle) => {
  const text = [article.answer, article.content, ...article.faq.flat()].join(' ');
  return `${Math.max(1, Math.round(text.split(/\s+/).length / 200))} min read`;
};

const displayDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const written: BlogPost[] = blogArticles.map((article) => ({
  ...article,
  date: displayDate(article.published),
  readingTime: readingTime(article),
  author: 'Qubtic Team',
}));

/** The articles kept in code, followed by any other posts added in the admin dashboard. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const slugs = new Set(written.map((post) => post.slug));
  const extra = (await getBlogDb())
    .filter((post) => !slugs.has(post.slug))
    // The services no longer include UI/UX, so older posts are filed under web design.
    .map((post) => (post.category === 'UI/UX Design' ? { ...post, category: 'Web Design' } : post));
  return [...written, ...extra];
}
