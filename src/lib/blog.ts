import { blogArticles, type BlogArticle } from '@/data/blogArticles';
import { deleteBlogPostDb, getBlogRows, saveBlogPostDb, type BlogPostItem, type BlogRow } from '@/lib/store';

export type BlogPost = BlogPostItem & Partial<Pick<BlogArticle, 'answer' | 'faq' | 'links' | 'imageAlt' | 'published'>>;

/** A row with this category hides an article that lives in code but was deleted in the panel. */
const DELETED = '__deleted__';
/** Rows saved before this date are old copies of code articles, not edits made in the panel. */
const PANEL_EDITS_FROM = Date.parse('2027-01-01');

const readingTime = (article: BlogArticle) => {
  const text = [article.answer, article.content, ...article.faq.flat()].join(' ');
  return `${Math.max(1, Math.round(text.split(/\s+/).length / 200))} min read`;
};

const displayDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const isoDate = (date: string) => {
  const time = Date.parse(`${date} UTC`);
  return Number.isNaN(time) ? undefined : new Date(time).toISOString().slice(0, 10);
};

const written: BlogPost[] = blogArticles.map((article) => ({
  ...article,
  date: displayDate(article.published),
  readingTime: readingTime(article),
  author: 'Qubtic Team',
}));
const inCode = new Set(written.map((post) => post.slug));

const fromRow = ({ updatedAt: _updatedAt, ...post }: BlogRow, base?: BlogPost): BlogPost => ({
  ...base,
  ...post,
  published: base && base.date === post.date ? base.published : isoDate(post.date),
});

/**
 * The one list used by the site and the admin panel. An article saved or deleted in the panel
 * wins over the same article in code. Articles added only in the panel come first, newest first.
 */
function merge(rows: BlogRow[]): BlogPost[] {
  const added = rows
    .filter((row) => !inCode.has(row.slug) && row.category !== DELETED)
    .map((row) => fromRow(row))
    .sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''));

  const edits = new Map(
    rows.filter((row) => inCode.has(row.slug) && Date.parse(row.updatedAt) >= PANEL_EDITS_FROM).map((row) => [row.slug, row])
  );
  const kept = written.flatMap((post) => {
    const edit = edits.get(post.slug);
    if (!edit) return [post];
    return edit.category === DELETED ? [] : [fromRow(edit, post)];
  });

  // The services no longer include UI/UX, so older posts are filed under web design.
  return [...added, ...kept].map((post) => (post.category === 'UI/UX Design' ? { ...post, category: 'Web Design' } : post));
}

/** For the public pages: if the database cannot be read, the articles in code are still shown. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    return merge(await getBlogRows());
  } catch (error) {
    console.error('Error reading blog posts from Supabase:', error);
    return merge([]);
  }
}

/** For the admin panel: fails instead of showing a list that may be out of date. */
export async function getAdminBlogPosts(): Promise<BlogPost[]> {
  return merge(await getBlogRows());
}

export const saveBlogPost = saveBlogPostDb;

export async function deleteBlogPost(slug: string): Promise<void> {
  const article = written.find((post) => post.slug === slug);
  if (!article) return deleteBlogPostDb(slug);
  await saveBlogPostDb({ ...article, content: '', excerpt: '', image: undefined, category: DELETED });
}
