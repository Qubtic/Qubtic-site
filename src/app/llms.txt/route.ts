import { productGroups } from '@/data/productMenu';
import { serviceCatalog } from '@/data/serviceCatalog';
import { getBlogPosts } from '@/lib/blog';

const site = 'https://qubtic.tech';
const absolute = (href: string) => new URL(href, site).toString();

/** A plain-text summary of the site for AI tools, built from the same data as the pages. */
export async function GET() {
  const lines = [
    '# Qubtic',
    '',
    '> Qubtic is a digital product agency. It builds websites, web and mobile apps, CRM and ERP systems, AI integrations and automations, and helps businesses grow with SEO and marketing.',
    '',
    'Contact: hello@qubtic.tech',
    '',
    '## Services',
    ...serviceCatalog.map((s) => `- [${s.title}](${absolute(`/services/${s.slug}`)}): ${s.shortDescription}`),
    '',
    '## Products',
    ...productGroups.flatMap((g) => g.items.map((p) => `- [${p.name}](${absolute(p.href)}): ${p.text}${p.soon ? ' (coming soon)' : ''}`)),
    '',
    '## Articles',
    ...(await getBlogPosts()).map((p) => `- [${p.title}](${absolute(`/blog/${p.slug}`)}): ${p.excerpt}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
