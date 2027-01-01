export const mainNavLinks = [
  { label: 'Home', href: '/' },
  { 
    label: 'Product', 
    href: 'https://app.qubtic.tech/products/framer/plugins/frame-drop',
    subItems: [
      { label: 'Qube Auth', href: 'https://app.qubtic.tech/products/framer/plugins/qube-auth', badge: 'Coming soon' },
      { label: 'Frame Drop', href: 'https://app.qubtic.tech/products/framer/plugins/frame-drop', badge: 'v0.2.1' },
      { label: 'Qube Auth Docs', href: 'https://app.qubtic.tech/docs/qube-auth' },
      { label: 'Frame Drop Docs', href: 'https://app.qubtic.tech/docs/frame-drop' },
      { label: 'Component Catalog', href: 'https://app.qubtic.tech/products/framer/plugins/qube-auth' },
      { label: 'Feature Request', href: '/feature-request' }
    ]
  },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export const footerLinks = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' }
  ],
  services: [
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'SaaS Development', href: '/services/saas-development' },
    { label: 'Shopify Apps', href: '/services/shopify-apps' },
    { label: 'Framer Development', href: '/services/framer-development' },
    { label: 'Qube Auth (Framer Suite)', href: 'https://app.qubtic.tech/products/framer/plugins/qube-auth' },
    { label: 'Frame Drop (Framer Plugin)', href: 'https://app.qubtic.tech/docs/frame-drop' },
    { label: 'Feature Request', href: '/feature-request' }
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' }
  ],
  contact: [
    { label: 'hello@qubtic.tech', href: 'mailto:hello@qubtic.tech' },
    { label: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { label: 'Remote-first, Worldwide', href: '#' }
  ]
};
