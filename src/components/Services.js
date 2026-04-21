import Image from 'next/image';
import styles from './Services.module.css';

const services = [
  {
    icon: '01',
    title: 'Global Coaching',
    desc: 'Elevate your business with our world-class global coaching expertise.',
    img: '/images/4.png',
    alt: 'Career progression infographic',
  },
  {
    icon: '02',
    title: 'Success Report',
    desc: 'Unlock your path to success with insights from our comprehensive success reports.',
    img: '/images/1.png',
    alt: 'Business coaching session',
  },
  {
    icon: '03',
    title: 'Financial Analysis',
    desc: 'Make informed financial decisions with our expert financial analysis.',
    img: '/images/5.png',
    alt: 'Business consultants in a city',
  },
  {
    icon: '04',
    title: 'Investment Planning',
    desc: 'Secure your financial future with our strategic investment planning.',
    img: '/images/6.png',
    alt: 'Business consulting team',
  },
];

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.container}>
        <div className={`${styles.header} sectionIntro sectionIntroCenter`}>
          <span className={`${styles.label} sectionEyebrow`}>What We Do</span>
          <h2 className={`${styles.title} sectionTitle`}>
            Services Built for
            <br />
            <span className={`${styles.accent} sectionAccent`}>Business Growth</span>
          </h2>
          <p className={`${styles.tagline} sectionBody`}>
            Practical services designed to move your business forward with clarity and confidence.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <article key={service.title} className={styles.card} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className={styles.cardImg}>
                <Image src={service.img} alt={service.alt} fill sizes="(max-width: 768px) 100vw, 25vw" style={{ objectFit: 'cover' }} />
                <div className={styles.cardImgOverlay} />
                <span className={styles.cardIcon}>{service.icon}</span>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.desc}</p>
                <a href="#contact" className={styles.cardLink} id={`service-link-${index}`}>
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
