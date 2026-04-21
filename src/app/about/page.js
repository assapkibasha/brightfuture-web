import Image from 'next/image';
import Navbar from '@/components/Navbar';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export const metadata = {
  title: 'About Us | Bright Future Cornerstone',
  description: 'Learn more about Bright Future Cornerstone and its leadership.',
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>About Us</span>
            <h1 className={styles.title}>The People Behind the Vision</h1>
            <p className={styles.lead}>
              Learn more about Bright Future Cornerstone, what drives the work,
              and the leadership behind the company.
            </p>
          </div>
        </section>

        <About />

        <section className={styles.ceoSection}>
          <div className={styles.ceoCard}>
            <div className={styles.ceoImageWrap}>
              <Image
                src="/images/001.jpg"
                alt="Mr Rukundo Sebasore Eric"
                fill
                sizes="(max-width: 900px) 100vw, 360px"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.ceoContent}>
              <span className={styles.ceoEyebrow}>Leadership</span>
              <h2 className={styles.ceoTitle}>Mr Rukundo Sebasore Eric</h2>
              <p className={styles.ceoRole}>CEO, Bright Future Cornerstone</p>
              <blockquote className={styles.quote}>
                &ldquo;At Bright Future Cornerstone, we believe real progress
                begins when people are given practical guidance, steady trust,
                and the confidence to move forward.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
