'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '#', label: 'Home' },
  { href: '#about',    label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#results',  label: 'Our Work' },
  { href: '#contact',  label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={[styles.nav, scrolled ? styles.scrolled : ''].join(' ')}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} id="nav-logo">
          <span className={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 22h20L12 2z"/>
            </svg>
          </span>
          <span className={styles.logoText}>BrightFuture</span>
        </Link>

        <nav className={[styles.links, open ? styles.linksOpen : ''].join(' ')} aria-label="Main navigation">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={styles.link} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          
        </nav>

        <div className={styles.navCtas}>
            <a href="#contact" className={styles.navCtaOutline} id="nav-cta-1" onClick={() => setOpen(false)}>
              Services
            </a>
            <a href="#contact" className={styles.navCtaFill} id="nav-cta-2" onClick={() => setOpen(false)}>
              Join Us
            </a>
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
