import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://qubtic.tech';

  const staticPages = [
    '',
    '/about',
    '/pricing',
    '/contact',
    '/blog',
    '/portfolio',
    '/terms',
    '/terms-of-service',
    '/privacy-policy',
    '/refund-policy',
    '/framer/qube-auth',
    '/framer/qube-auth/docs',
    '/framer/frame-drop',
    '/framer/frame-drop/docs',
    '/framer/auth-bridge',
    '/feature-request',
  ];

  const servicePages = [
    '/services/web-development',
    '/services/saas-development',
    '/services/shopify-apps',
    '/services/framer-development',
    '/services/ai-solutions',
    '/services/mobile-app-development',
    '/services/ui-ux-design',
    '/services/wix-wordpress',
    '/services/integrations-automation',
    '/services/seo',
    '/services/marketing-growth',
    '/services/devops-cloud',
  ];

  // In a real app, you would fetch these dynamically from a CMS or database
  const blogSlugs = [
    'why-nextjs-is-best-for-business',
    'how-to-build-successful-saas',
    'top-10-shopify-apps',
    'framer-vs-webflow',
    'web-performance-optimization-guide'
  ];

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
    ...blogSlugs.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  return sitemapEntries;
}
