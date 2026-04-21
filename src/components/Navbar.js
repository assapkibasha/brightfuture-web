'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/our-work', label: 'Our Work' },
  { href: '/#contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(pathname !== '/' || window.scrollY > 40);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);

    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  const isActiveLink = (href) => {
    if (href === '/') {
      return pathname === '/' && !hash;
    }

    if (href.startsWith('/#')) {
      return pathname === '/' && hash === href.slice(1);
    }

    return pathname === href;
  };

  return (
    <header className={[styles.nav, scrolled ? styles.scrolled : ''].join(' ')}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} id="nav-logo">
          <span className={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 22h20L12 2z"/>
            </svg>
          </span>
          <span className={styles.logoText}>Bright Future Cornerstone</span>
        </Link>

        <nav className={[styles.links, open ? styles.linksOpen : ''].join(' ')} aria-label="Main navigation">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={[styles.link, isActiveLink(l.href) ? styles.linkActive : ''].join(' ')}
              onClick={() => setOpen(false)}
              aria-current={isActiveLink(l.href) ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
          
        </nav>

        <div className={styles.navCtas}>
            <Link href="/services" className={styles.navCtaOutline} id="nav-cta-1" onClick={() => setOpen(false)}>
              Services
            </Link>
            <Link href="/#contact" className={styles.navCtaFill} id="nav-cta-2" onClick={() => setOpen(false)}>
              Join Us
            </Link>
        </div>

        <button
          className={[styles.burger, open ? styles.burgerOpen : ''].join(' ')}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          id="nav-burger"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
