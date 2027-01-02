import { MetadataRoute } from 'next';
import { serviceCatalog } from '@/data/serviceCatalog';
import { getBlogPosts } from '@/lib/blog';

// Read on each request, so articles saved in the admin panel appear without a new deploy.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://qubtic.tech';

  const staticPages = [
    '',
    '/about',
    '/contact',
    '/blog',
    '/portfolio',
    '/estate',
    '/terms',
    '/terms-of-service',
    '/privacy-policy',
    '/refund-policy',    '/framer/auth-bridge',
    '/feature-request',
  ];

  const servicePages = serviceCatalog.map((item) => `/services/${item.slug}`);

  const blogPosts = await getBlogPosts();

  const sitemapEntries: MetadataRoute.Sitemap = [
    ...staticPages.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString(),
      changeFrequency: (route === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: route === '' ? 1.0 : 0.8,
    })),
    ...servicePages.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...blogPosts.map(({ slug, published }) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: published ?? new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  return sitemapEntries;
}
