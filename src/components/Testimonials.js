import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: 'Within 8 weeks I went from stuck in the same role for 3 years to receiving two competing offers, including one with a 40% salary jump. Bright Future Cornerstone changed everything.',
    name: 'Sarah M.',
    role: 'Senior Product Manager, FinTech',
    stars: 5,
    avatar: 'SM',
  },
  {
    quote: 'I had been applying for 6 months with zero responses. My coach completely repositioned my resume and LinkedIn. Within 3 weeks I had 5 interviews lined up.',
    name: 'James O.',
    role: 'Software Engineer, FAANG',
    stars: 5,
    avatar: 'JO',
  },
  {
    quote: 'The interview coaching alone is worth ten times the investment. I now walk into any room with absolute confidence. I got the VP role I was aiming for.',
    name: 'Priya K.',
    role: 'VP of Marketing, SaaS',
    stars: 5,
    avatar: 'PK',
  },
];

function Stars({ count }) {
  return (
    <div className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} aria-hidden="true">
          {'\u2605'}
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.container}>
        <div className={`${styles.header} sectionIntro sectionIntroCenter`}>
          <span className={`${styles.label} sectionEyebrow`}>Testimonials</span>
          <h2 className={`${styles.title} sectionTitle`}>
            Real People.
            <br />
            <span className={`${styles.accent} sectionAccent`}>Real Breakthroughs.</span>
          </h2>
          <p className={`${styles.body} sectionBody`}>
            Clients come to Bright Future Cornerstone for clarity, momentum, and measurable outcomes. These stories show what that support looks like in practice.
          </p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <blockquote key={testimonial.name} className={styles.card} style={{ animationDelay: `${index * 0.12}s` }}>
              <Stars count={testimonial.stars} />
              <p className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</p>
              <footer className={styles.author}>
                <div className={styles.avatar}>{testimonial.avatar}</div>
                <div>
                  <cite className={styles.name}>{testimonial.name}</cite>
                  <span className={styles.role}>{testimonial.role}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
