import type { NextConfig } from "next";
import { retiredServiceSlugs } from "./src/data/serviceCatalog";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    agentUpgrade: 'security',
  },
  // Product pages live on app.qubtic.tech. Temporary (307) until the move is confirmed in production.
  async redirects() {
    return [
      // Pricing is hidden for now. Delete this line to bring the page back, then restore its links.
      { source: '/pricing', destination: '/contact', permanent: false },
      ...Object.entries(retiredServiceSlugs).map(([from, to]) => ({
        source: `/services/${from}`,
        destination: to ? `/services/${to}` : '/services',
        permanent: false,
      })),
      { source: '/framer/frame-drop/version-control', destination: 'https://app.qubtic.tech/docs/frame-drop#release-notes', permanent: false },
      { source: '/framer/frame-drop/roadmap', destination: 'https://app.qubtic.tech/roadmap/frame-drop', permanent: false },
      { source: '/framer/frame-drop/docs', destination: 'https://app.qubtic.tech/docs/frame-drop', permanent: false },
      { source: '/framer/frame-drop', destination: 'https://app.qubtic.tech/products/framer/plugins/frame-drop', permanent: false },
      { source: '/framer/qube-auth/docs', destination: 'https://app.qubtic.tech/docs/qube-auth', permanent: false },
      { source: '/framer/qube-auth', destination: 'https://app.qubtic.tech/products/framer/plugins/qube-auth', permanent: false },
      { source: '/framer/telegram-commerce', destination: 'https://app.qubtic.tech/products/framer/plugins/telegram-commerce', permanent: false },
      { source: '/framer/whatsapp-commerce', destination: 'https://app.qubtic.tech/products/framer/plugins/email-commerce', permanent: false },
      { source: '/framer/frame-drop/doc', destination: 'https://app.qubtic.tech/docs/frame-drop', permanent: false },
      { source: '/framer/frame-drop/feature-request', destination: '/feature-request', permanent: false },
    ];
  },
  env: {
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME:
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
      process.env.CLOUDINARY_CLOUD_NAME ||
      '',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
};

export default nextConfig;

