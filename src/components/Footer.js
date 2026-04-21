import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>BF</span>
              <span className={styles.logoText}>BrightFuture</span>
            </div>
            <p className={styles.tagline}>Empowering professionals to build careers they love — with clarity, confidence, and a proven strategy.</p>
          </div>
          <div className={styles.links}>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Services</h4>
              <a href="#services" className={styles.link}>Career Strategy</a>
              <a href="#services" className={styles.link}>Interview Coaching</a>
              <a href="#services" className={styles.link}>Resume & LinkedIn</a>
              <a href="#services" className={styles.link}>Promotion Coaching</a>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Company</h4>
              <a href="#about" className={styles.link}>About</a>
              <a href="#testimonials" className={styles.link}>Success Stories</a>
              <a href="#contact" className={styles.link}>Contact</a>
              <a href="#contact" className={styles.link}>Book a Call</a>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} BrightFuture Coaching. All rights reserved.</p>
          <div className={styles.legal}>
            <a href="#" className={styles.legalLink}>Privacy Policy</a>
            <a href="#" className={styles.legalLink}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
