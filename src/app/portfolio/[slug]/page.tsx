import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyLayout from '@/components/portfolio/CaseStudyLayout';
import { getPublicProjects } from '@/lib/public-projects';
import { productPages } from '@/data/productPages';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getPublicProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return { title: 'Project Not Found' };

  const page = productPages[slug];

  return {
    title: page ? `${project.title}: ${page.tagline}` : `${project.title} | Case Study`,
    description: page?.intro ?? (project.challenge ? project.challenge.substring(0, 160) + '...' : project.title),
    alternates: { canonical: `https://qubtic.tech/portfolio/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getPublicProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const slugs = projects.map((p) => p.slug);
  const currentIndex = slugs.indexOf(slug);
  const prevSlug = currentIndex > 0 ? slugs[currentIndex - 1] : undefined;
  const nextSlug = currentIndex < slugs.length - 1 ? slugs[currentIndex + 1] : undefined;

  // Format results for CaseStudyLayout component
  const formattedResults = (project.results || []).map((res) => {
    if (typeof res === 'string') {
      return { label: res, value: null };
    }
    return res;
  });

  const formattedProject = {
    title: project.title,
    client: project.client,
    category: project.category,
    year: project.year,
    imageFit: project.imageFit,
    liveUrl: project.liveUrl,
    image: project.image,
    challenge: project.challenge || '',
    solution: project.solution || '',
    results: formattedResults,
    techStack: project.techStack || [],
    testimonial: project.testimonial?.quote ? project.testimonial : undefined,
  };

  const page = productPages[slug];
  const faqData = page && JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  }).replace(/</g, '\\u003c');

  return (
    <>
    {faqData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqData }} />}
    <CaseStudyLayout
      page={page}
      project={formattedProject}
      prevSlug={prevSlug}
      nextSlug={nextSlug}
    />
    </>
  );
}
