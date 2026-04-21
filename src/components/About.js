import Image from 'next/image';
import styles from './About.module.css';

const steps = [
  { num: '01', title: 'Business Growth', desc: 'Fueling your business growth with strategies designed for success.' },
  { num: '02', title: 'Our Missions', desc: 'To empower your business with tailored strategies for lasting success.' },
];

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.container}>
        <div className={styles.visual}>
          <div className={styles.imgMain}>
            <Image src="/images/6.png" alt="Business consultants silhouette" fill sizes="(max-width: 768px) 100vw, 45vw" style={{ objectFit: 'cover' }} />
            <div className={styles.imgOverlay} />
          </div>
          <div className={styles.imgFloat}>
            <Image src="/images/2.png" alt="Career development steps" fill sizes="200px" style={{ objectFit: 'cover' }} />
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeNum}>10+</span>
            <span className={styles.badgeTxt}>Years Helping<br />Leaders Grow</span>
          </div>
        </div>

        <div className={styles.text}>
          <div className="sectionIntro sectionIntroLeft">
            <span className={`${styles.label} sectionEyebrow`}>About Us</span>
            <h2 className={`${styles.title} sectionTitle`}>
              Few Reson Why
              <br />
              <span className={`${styles.accent} sectionAccent`}>Should Choose Us.</span>
            </h2>
            <p className={`${styles.body} sectionBody`}>
              We are passionate about our work. Our designers stay ahead of the curve to provide engaging and user-friendly website designs to make your business stand out with your business pattern stay ahead.
            </p>
          </div>

          <div className={styles.steps}>
            {steps.map((step) => (
              <div key={step.num} className={styles.step}>
                <span className={styles.stepNum}>{step.num}</span>
                <div>
                  <h4 className={styles.stepTitle}>{step.title}</h4>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
