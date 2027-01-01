const app = 'https://app.qubtic.tech';

export type MenuProduct = {
  name: string;
  text: string;
  href: string;
  /** An image path, or the name of a drawn icon where there is no logo yet. */
  icon: string;
  soon?: boolean;
};

export type MenuGroup = { id: string; title: string; note: string; items: MenuProduct[] };

/** The Product menu: everything Qubtic has built, grouped by the kind of thing it is. */
export const productGroups: MenuGroup[] = [
  {
    id: 'saas',
    title: 'SaaS and web apps',
    note: 'Business software',
    items: [
      { name: 'Qubtic Estate', text: 'Real estate CRM for leads, sales and teams.', href: '/estate', icon: 'building' },
      { name: 'Mail Marketing SaaS', text: 'Email, automations and sales pipelines.', href: '/portfolio/mail-marketing-saas', icon: 'mail' },
      { name: 'Bookify', text: 'Online bus tickets with seat selection.', href: '/portfolio/bookify', icon: 'bus' },
      { name: 'Food Trading System', text: 'Grocery price tracking and trends.', href: '/portfolio/food-trading-system', icon: 'basket' },
    ],
  },
  {
    id: 'ai',
    title: 'AI solutions',
    note: 'Assistants that work',
    items: [
      { name: 'AI Help Desk', text: 'Answers questions from your own documents.', href: '/portfolio/ai-help-desk', icon: 'bot' },
    ],
  },
  {
    id: 'wix',
    title: 'Wix apps',
    note: 'On the Wix App Market',
    items: [
      { name: 'Spin Qube', text: 'Spin-to-win popup that collects emails.', href: 'https://www.wix.com/app-market/qubtic-spin-qube-1', icon: '/images/brand/spin-qube-logo.png' },
      { name: 'Sales Popup', text: 'Countdowns, coupons and sale bars.', href: 'https://www.wix.com/app-market/qubtic-sales-popup', icon: '/images/brand/sales-popup-logo.png' },
    ],
  },
  {
    id: 'framer',
    title: 'Framer plugins',
    note: 'For Framer sites',
    items: [
      { name: 'Frame Drop', text: 'Ready-made responsive sections.', href: `${app}/products/framer/plugins/frame-drop`, icon: '/images/brand/frame-drop-icon-transparent.png' },
      { name: 'Telegram Commerce', text: 'A Framer shop with orders in Telegram.', href: 'https://www.framer.com/marketplace/plugins/telegram-commerce/', icon: '/images/brand/telegram-commerce-logo.png' },
      { name: 'Qube Auth', text: 'Sign-in and licensing for Framer.', href: `${app}/products/framer/plugins/qube-auth`, icon: '/images/qube-auth/qube-auth-logo.png', soon: true },
      { name: 'Email Commerce', text: 'Store builder with orders by email.', href: `${app}/products/framer/plugins/email-commerce`, icon: 'inbox', soon: true },
      { name: 'E-com Link', text: 'WooCommerce catalog in Framer.', href: `${app}/products/framer/plugins/ecom-link`, icon: '/images/brand/ecom-link-icon.svg', soon: true },
    ],
  },
];
