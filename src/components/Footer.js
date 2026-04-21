import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>BF</span>
              <span className={styles.logoText}>Bright Future Cornerstone</span>
            </div>
            <p className={styles.tagline}>
              Helping clients move forward with clarity, confidence, and a
              practical strategy for growth.
            </p>
          </div>
          <div className={styles.links}>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Services</h4>
              <Link href="/services" className={styles.link}>Career Strategy</Link>
              <Link href="/services" className={styles.link}>Interview Coaching</Link>
              <Link href="/services" className={styles.link}>Resume & LinkedIn</Link>
              <Link href="/services" className={styles.link}>Promotion Coaching</Link>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Company</h4>
              <Link href="/about" className={styles.link}>About</Link>
              <Link href="/our-work" className={styles.link}>Success Stories</Link>
              <Link href="/#contact" className={styles.link}>Contact</Link>
              <Link href="/#contact" className={styles.link}>Book a Call</Link>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>Copyright {new Date().getFullYear()} Bright Future Cornerstone. All rights reserved.</p>
          <div className={styles.legal}>
            <Link href="/privacy-policy" className={styles.legalLink}>Privacy Policy</Link>
            <a href="#" className={styles.legalLink}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
