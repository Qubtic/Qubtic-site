import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'See Qubtic pricing for websites, SaaS products, Shopify apps and Framer sites, and get a rough estimate for your project.',
  alternates: {
    canonical: 'https://qubtic.tech/pricing',
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
