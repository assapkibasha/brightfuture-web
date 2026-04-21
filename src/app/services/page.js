import Navbar from '@/components/Navbar';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export const metadata = {
  title: 'Services | Bright Future Cornerstone',
  description: 'Explore the Bright Future Cornerstone services page.',
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>Services</span>
            <h1 className={styles.title}>What We Do</h1>
            <p className={styles.lead}>
              Explore the services we offer to help clients grow, plan, and
              move forward with more confidence.
            </p>
          </div>
        </section>
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
