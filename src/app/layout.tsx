import './layout.styles.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Bricolage_Grotesque, Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import './typography.css';
import { serviceCatalog } from '@/data/serviceCatalog';
import '@/components/experience/experience.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ExperienceLayer } from '@/components/layout/ExperienceLayer';
import { PageTransition } from '@/components/layout/PageTransition';
import { SitePreloader } from '@/components/layout/SitePreloader';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const fontHeading = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['400', '500', '600', '700', '800'],
});

const fontHero = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['400', '500', '600', '700', '800'],
});

export const viewport: Viewport = {
  themeColor: '#00381F',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    template: '%s | Qubtic',
    default: 'Qubtic | Web Development, Apps, CRM, AI and SEO Services',
  },
  description:
    'Qubtic builds websites, web and mobile apps, CRM and ERP systems, AI integrations and automations, and helps businesses grow with SEO and marketing.',
  keywords: [
    'Qubtic',
    'web development company',
    'website design and development',
    'WordPress, Shopify, Wix, Webflow and Framer websites',
    'web app development',
    'mobile app development',
    'custom software development',
    'CRM and ERP development',
    'AI integration',
    'business automation',
    'SEO services',
    'digital marketing',
    'website audit',
    'website security',
  ],
  authors: [{ name: 'Qubtic', url: 'https://qubtic.tech' }],
  creator: 'Qubtic',
  publisher: 'Qubtic Digital Product Studio',
  category: 'technology',
  metadataBase: new URL('https://qubtic.tech'),
  alternates: {
    canonical: 'https://qubtic.tech',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Qubtic | Web Development, Apps, CRM, AI and SEO Services',
    description:
      'Qubtic builds websites, web and mobile apps, CRM and ERP systems, AI integrations and automations, and helps businesses grow with SEO and marketing.',
    url: 'https://qubtic.tech',
    siteName: 'Qubtic',
    images: [
      {
        url: '/images/hero-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Qubtic Digital Product Studio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qubtic | Web Development, Apps, CRM, AI and SEO Services',
    description:
      'Qubtic builds websites, web and mobile apps, CRM and ERP systems, AI integrations and automations, and helps businesses grow with SEO and marketing.',
    images: ['/images/hero-banner.jpg'],
    creator: '@qubtic',
    site: '@qubtic',
  },
  icons: {
    icon: [
      { url: '/favicon.png?v=4', type: 'image/png' },
      { url: '/apple-icon.png?v=4', type: 'image/png' },
    ],
    shortcut: ['/favicon.png?v=4'],
    apple: [
      { url: '/apple-icon.png?v=4', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': 'https://qubtic.tech/#organization',
        name: 'Qubtic',
        legalName: 'Qubtic Digital Product Studio',
        alternateName: [
          'Qubtic Studio',
          'Qubtic Tech',
          'Qubtic Digital Product Studio',
          'qubtic.tech',
        ],
        url: 'https://qubtic.tech',
        logo: {
          '@type': 'ImageObject',
          url: 'https://qubtic.tech/images/brand/qubtic-green.png',
          width: 1672,
          height: 941,
        },
        image: 'https://qubtic.tech/images/brand/qubtic-icon.png',
        description:
          'Qubtic builds websites, web and mobile apps, CRM and ERP systems, AI integrations and automations, and helps businesses grow with SEO and marketing.',
        email: 'hello@qubtic.tech',
        
        areaServed: 'Worldwide',
        sameAs: [
          'https://twitter.com/qubtic',
          'https://linkedin.com/company/qubtic',
          'https://github.com/qubtic',
          'https://instagram.com/qubtic',
          'https://facebook.com/qubtic',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            email: 'hello@qubtic.tech',
            contactType: 'customer service & project discovery',
            availableLanguage: ['English'],
          },
        ],
        knowsAbout: serviceCatalog.map((item) => item.title),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Qubtic services',
          itemListElement: serviceCatalog.map((item) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: item.title, url: `https://qubtic.tech/services/${item.slug}` },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://qubtic.tech/#website',
        url: 'https://qubtic.tech',
        name: 'Qubtic',
        description: 'Qubtic builds websites, web and mobile apps, CRM and ERP systems, AI integrations and automations, and helps businesses grow with SEO and marketing.',
        publisher: {
          '@id': 'https://qubtic.tech/#organization',
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${fontHeading.variable} ${fontHero.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.png?v=4" type="image/png" sizes="any" />
        <link rel="icon" href="/apple-icon.png?v=4" type="image/png" />
        <link rel="shortcut icon" href="/favicon.png?v=4" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png?v=4" />
        <script
          suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>
      <body
        className="warm-ambient-bg x-layout-body-1"
        suppressHydrationWarning
      >
        <Script id="google-tag" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}</Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-NPJ29ZB2" strategy="afterInteractive" />
        <SitePreloader />
        <ExperienceLayer />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
