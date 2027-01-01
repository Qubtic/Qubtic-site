import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Tell Qubtic about your website, app, software, SEO or marketing project. Send a message and we will reply by email.',
  alternates: {
    canonical: 'https://qubtic.tech/contact',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
