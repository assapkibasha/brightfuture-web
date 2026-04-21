import Navbar from '@/components/Navbar';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export const metadata = {
  title: 'Our Work | Bright Future Cornerstone',
  description: 'See Bright Future Cornerstone results and client stories.',
};

export default function OurWorkPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>Our Work</span>
            <h1 className={styles.title}>Results That Speak Clearly</h1>
            <p className={styles.lead}>
              See the outcomes, client stories, and proof behind the work we do.
            </p>
          </div>
        </section>
        <Stats />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
