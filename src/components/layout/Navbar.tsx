'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react';
import { ProductMenu } from './ProductMenu';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import '@/styles/navbar.css';

interface NavLinkItem {
  name: string;
  href: string;
  isProduct?: boolean;
  /** A menu that groups a few pages under one name. */
  children?: { name: string; href: string }[];
}

const navLinks: NavLinkItem[] = [
  { name: 'Home', href: '/' },
  { name: 'Product', href: 'https://app.qubtic.tech/products/framer/plugins/frame-drop', isProduct: true },
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/portfolio' },
  // Pricing is hidden for now (see the redirect in next.config.ts).
  { name: 'Resources', href: '/about', children: [{ name: 'About', href: '/about' }, { name: 'Blog', href: '/blog' }] },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isProductOpen, setIsProductOpen] = React.useState(false);
  const [isMobileProductOpen, setIsMobileProductOpen] = React.useState(true);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const dropdownRef = React.useRef<HTMLDivElement | null>(null);
  const [isResourcesOpen, setIsResourcesOpen] = React.useState(false);
  const isHere = (href: string) => pathname === href || Boolean(pathname?.startsWith(`${href}/`));

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [prevPathname, setPrevPathname] = React.useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsProductOpen(false);
    setIsResourcesOpen(false);
    setIsOpen(false);
  }

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProductOpen(false);
        setIsResourcesOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleProductEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsProductOpen(true);
  };

  const handleProductLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsProductOpen(false);
    }, 180);
  };

  const closeProductMenu = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsProductOpen(false);
  };

  if (
    pathname?.startsWith('/admin') ||
    pathname === '/portfolio/admin' ||
    pathname?.startsWith('/auth') ||
    pathname === '/framer/auth'
  ) {
    return null;
  }

  const isProductActive = pathname?.startsWith('/framer') || pathname === '/feature-request' || pathname === '/estate';

  return (
    <header className={cn('qubtic-navbar-header', isScrolled && 'qubtic-navbar-header--scrolled')}>
      <motion.div
        layout
        className={cn(
          'qubtic-navbar liquid-glass-nav',
          isScrolled && 'qubtic-navbar--scrolled liquid-glass-nav--scrolled'
        )}
      >
        <Link href="/" onClick={() => setIsOpen(false)} className="qubtic-navbar__logo-link" aria-label="Qubtic home">
          <Image
            src="/images/brand/qubtic-green.png"
            alt="Qubtic"
            width={1672}
            height={941}
            priority
            className="qubtic-navbar__logo-img"
          />
        </Link>

        {/* Center Desktop Navigation */}
        <nav className="qubtic-nav-menu" aria-label="Main navigation">
          {navLinks.map((link) => {
            if (link.isProduct) {
              return (
                <div
                  key={link.name}
                  className="qubtic-nav-item"
                  onMouseEnter={handleProductEnter}
                  onMouseLeave={handleProductLeave}
                >
                  <button
                    type="button"
                    onClick={() => setIsProductOpen((prev) => !prev)}
                    className={cn(
                      'qubtic-nav-btn',
                      isProductActive && 'qubtic-nav-btn--active',
                      isProductOpen && !isProductActive && 'qubtic-nav-btn--open'
                    )}
                    aria-expanded={isProductOpen}
                    aria-haspopup="true"
                  >
                    <span>{link.name}</span>
                    <ChevronDown className="qubtic-nav-chevron" />
                  </button>
                </div>
              );
            }

            if (link.children) {
              const active = link.children.some((child) => isHere(child.href));
              return (
                <div
                  key={link.name}
                  className="qubtic-nav-item"
                  onMouseEnter={() => { closeProductMenu(); setIsResourcesOpen(true); }}
                  onMouseLeave={() => setIsResourcesOpen(false)}
                  onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsResourcesOpen(false); }}
                >
                  <button
                    type="button"
                    // A mouse has already opened it by hovering, so a click never closes it.
                    onClick={() => setIsResourcesOpen(true)}
                    className={cn('qubtic-nav-btn', active && 'qubtic-nav-btn--active', isResourcesOpen && !active && 'qubtic-nav-btn--open')}
                    aria-expanded={isResourcesOpen}
                    aria-controls="qubtic-resources-menu"
                  >
                    <span>{link.name}</span>
                    <ChevronDown className="qubtic-nav-chevron" />
                  </button>
                  {isResourcesOpen && (
                    <div id="qubtic-resources-menu" className="qubtic-resources">
                      <ul className="qubtic-resources__card">
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={() => setIsResourcesOpen(false)} className={cn('qubtic-resources__link', isHere(child.href) && 'qubtic-resources__link--active')}>
                              {child.name}
                              <ArrowUpRight className="qubtic-mobile-link-icon" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            }

            const isActive = link.href === '/' ? pathname === '/' : (pathname === link.href || pathname?.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.name}
                href={link.href}
                onMouseEnter={closeProductMenu}
                className={cn(
                  'qubtic-nav-link',
                  isActive && 'qubtic-nav-link--active'
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Product Dropdown Frame */}
        <AnimatePresence>
          {isProductOpen && (
            <div
              className="qubtic-dropdown-wrapper"
              onMouseEnter={handleProductEnter}
              onMouseLeave={handleProductLeave}
            >
              <motion.div
                ref={dropdownRef}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="qubtic-dropdown"
              >
                <div className="qubtic-dropdown__card">
                  <ProductMenu onNavigate={closeProductMenu} />
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <Link href="/contact" className="qubtic-navbar__cta-btn">
          Get in touch
          <ArrowUpRight className="qubtic-navbar__cta-icon" />
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="qubtic-navbar__mobile-toggle"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="qubtic-navbar__mobile-toggle-icon" />
          ) : (
            <Menu className="qubtic-navbar__mobile-toggle-icon" />
          )}
        </button>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="qubtic-mobile-drawer liquid-glass-nav"
          >
            <nav className="qubtic-mobile-nav" aria-label="Mobile navigation">
              {navLinks.map((link, index) => {
                if (link.isProduct) {
                  return (
                    <motion.div key={link.name} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>
                      <div className="qubtic-mobile-product-box">
                        <button
                          type="button"
                          onClick={() => setIsMobileProductOpen((prev) => !prev)}
                          className="qubtic-mobile-product-btn"
                        >
                          <div className="qubtic-mobile-product-btn-left">
                            <span>{link.name}</span>
                          </div>
                          <ChevronDown className={cn("qubtic-mobile-product-chevron", isMobileProductOpen && "qubtic-mobile-product-chevron--open")} />
                        </button>

                        <AnimatePresence>
                          {isMobileProductOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="qubtic-mobile-accordion-content"
                            >
                              <ProductMenu onNavigate={() => setIsOpen(false)} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                }

                if (link.children) {
                  return (
                    <motion.div key={link.name} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>
                      <p className="qubtic-mobile-group">{link.name}</p>
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href} onClick={() => setIsOpen(false)} className={cn('qubtic-mobile-link', isHere(child.href) && 'qubtic-mobile-link--active')}>
                          {child.name}
                          <ArrowUpRight className="qubtic-mobile-link-icon" />
                        </Link>
                      ))}
                    </motion.div>
                  );
                }

                const isActive = link.href === '/' ? pathname === '/' : (pathname === link.href || pathname?.startsWith(`${link.href}/`));
                return (
                  <motion.div key={link.name} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'qubtic-mobile-link',
                        isActive && 'qubtic-mobile-link--active'
                      )}
                    >
                      {link.name}
                      <ArrowUpRight className="qubtic-mobile-link-icon" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="qubtic-mobile-cta">
              Get in touch
              <ArrowUpRight className="qubtic-mobile-link-icon" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
