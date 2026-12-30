import './page.styles.css';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import QubticFramerAuthPortal from '@/components/framer/auth/QubticFramerAuthPortal';
import { TechLoader } from '@/components/ui/TechLoader';

export const metadata: Metadata = {
  title: 'Framer Plugin Authentication — Qubtic Ecosystem',
  description: 'External authentication gateway for Framer marketplace plugins.',
  robots: { index: false, follow: false },
};

export default function FramerAuthAliasPage() {
  return (
    <Suspense
      fallback={
        <div className="x-framer-auth-page-div-1">
          <TechLoader size="md" text="Loading Framer Authentication..." />
        </div>
      }
    >
      <QubticFramerAuthPortal />
    </Suspense>
  );
}
