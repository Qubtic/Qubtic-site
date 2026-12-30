'use client';
import './Footer.styles.css';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { 
  FaInstagram, 
  FaXTwitter, 
  FaLinkedinIn, 
  FaFacebookF, 
  FaGithub 
} from 'react-icons/fa6';

const menuLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Our Work', href: '/portfolio' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'About Us', href: '/about' },
  { name: 'Insights', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { name: 'Web Development', href: '/services/web-development' },
  { name: 'SaaS Engineering', href: '/services/saas-development' },
  { name: 'Shopify Apps & Stores', href: '/services/shopify-apps' },
  { name: 'Framer Sites & Plugins', href: '/services/framer-development' },
  { name: 'AI Chatbots & Integrations', href: '/services/ai-solutions' },
  { name: 'Mobile Apps', href: '/services/mobile-app-development' },
  { name: 'UI/UX Design', href: '/services/ui-ux-design' },
  { name: 'SEO', href: '/services/seo' },
  { name: 'Marketing & Growth', href: '/services/marketing-growth' },
  { name: 'All Services', href: '/services' },
  { name: 'Dedicated Retainers', href: '/pricing' },
];

const productLinks = [
  { name: 'WhatsApp Commerce (Plugin)', href: '/auth/whatsapp-commerce' },
  { name: 'Frame Drop (Plugin)', href: '/framer/frame-drop' },
  { name: 'Frame Drop Docs', href: '/framer/frame-drop/docs' },
  { name: 'Product Roadmap', href: '/framer/frame-drop/roadmap' },
  { name: 'Version Control & Safety', href: '/framer/frame-drop/version-control' },
  { name: 'Qube Auth (Framer Suite)', href: '/framer/qube-auth' },
  { name: 'Qube Auth Docs', href: '/framer/qube-auth/docs' },
  { name: 'Feature Requests', href: '/feature-request' },
];

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/qubtic', icon: FaInstagram },
  { name: 'Twitter / X', href: 'https://twitter.com/qubtic', icon: FaXTwitter },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/qubtic', icon: FaLinkedinIn },
  { name: 'Facebook', href: 'https://facebook.com/qubtic', icon: FaFacebookF },
  { name: 'GitHub', href: 'https://github.com/qubtic', icon: FaGithub },
];

export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (
    pathname?.startsWith('/admin') ||
    pathname === '/portfolio/admin' ||
    pathname?.startsWith('/auth') ||
    pathname === '/framer/auth'
  ) {
    return null;
  }

  return (
    <footer className="x-footer-footer-1">
      {/* Visible Ambient Background Image */}
      <div className="x-footer-div-2">
        <Image
          src="/images/footer-bg.jpg"
          alt="Footer Background"
          fill
          priority
          className="x-footer-image-3"
          sizes="100vw"
        />
        <div className="x-footer-div-4" />
      </div>

      <div className="x-footer-div-5">
        <div className="x-footer-div-6">
          
          {/* Brand Column */}
          <div className="x-footer-div-7">
            <Link href="/" className="group x-footer-link-8" aria-label="Qubtic Home">
              <Image
                src="/images/brand/qubtic-white.png"
                alt="Qubtic"
                width={1608}
                height={978}
                className="x-footer-image-9"
              />
            </Link>
            <p className="x-footer-p-10">
              Qubtic is a digital product studio combining strategy, design, and senior engineering to build mission-critical digital experiences.
            </p>
            <div className="x-footer-div-11">
              <span className="x-footer-span-12" />
              <span>Remote-First · Worldwide Delivery</span>
            </div>
          </div>

          {/* Nav Columns */}
          <div className="x-footer-div-13">
            
            {/* MENU Column */}
            <div className="x-footer-div-14">
              <h4 className="x-footer-h4-15">
                MENU
              </h4>
              <ul className="x-footer-ul-16">
                {menuLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="x-footer-link-17"
                    >
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SERVICES Column */}
            <div className="x-footer-div-14">
              <h4 className="x-footer-h4-15">
                SERVICES
              </h4>
              <ul className="x-footer-ul-16">
                {serviceLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="x-footer-link-17"
                    >
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* PRODUCTS Column */}
            <div className="x-footer-div-14">
              <h4 className="x-footer-h4-15">
                PRODUCTS
              </h4>
              <ul className="x-footer-ul-16">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="x-footer-link-17"
                    >
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SOCIAL MEDIA Column */}
            <div className="x-footer-div-14">
              <h4 className="x-footer-h4-15">
                SOCIAL MEDIA
              </h4>
              <ul className="x-footer-ul-16">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <li key={social.name}>
                      <a 
                        href={social.href} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="group x-footer-a-18"
                      >
                        <div className="x-footer-div-19">
                          <Icon className="x-footer-icon-20" />
                        </div>
                        <span>{social.name}</span>
                        <ArrowUpRight className="x-footer-arrow-up-right-21" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="x-footer-div-22">
          <p>&copy; {currentYear} QUBTIC. All Rights Reserved.</p>
          <div className="x-footer-div-23">
            <Link href="/terms" className="x-footer-link-24">
              Terms of Service
            </Link>
            <span className="x-footer-span-25">|</span>
            <Link href="/privacy-policy" className="x-footer-link-24">
              Privacy Policy
            </Link>
            <span className="x-footer-span-25">|</span>
            <Link href="/refund-policy" className="x-footer-link-24">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
