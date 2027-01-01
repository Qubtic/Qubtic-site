import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Qubtic is a software studio that builds websites, apps and business systems, and publishes its own Framer plugins, Wix app and Framer template.',
  alternates: {
    canonical: 'https://qubtic.tech/about',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
