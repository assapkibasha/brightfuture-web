'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const resetTimerRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    return () => clearTimeout(resetTimerRef.current);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    clearTimeout(resetTimerRef.current);
    setSubmitted(true);

    const form = e.currentTarget;
    resetTimerRef.current = setTimeout(() => {
      setSubmitted(false);
      form.reset();
    }, 3000);
  }

  return (
    <section className={styles.section} id="contact">
      <div className={styles.container}>
        <div className={styles.info}>
          <div className="sectionIntro sectionIntroLeft">
            <span className={`${styles.label} sectionEyebrow`}>Get Started</span>
            <h2 className={`${styles.title} sectionTitle`}>
              Your Bright Future
              <br />
              <span className={`${styles.accent} sectionAccent`}>Starts Here</span>
            </h2>
            <p className={`${styles.body} sectionBody`}>
              Book your complimentary 30-minute discovery call. No pressure. No scripts. Just an honest conversation about where you are and where you want to be.
            </p>
          </div>

          <ul className={styles.perks}>
            {['100% free, no obligation', 'Personalised to your situation', 'Expert coach, not a sales rep', 'Actionable insights, same day'].map((perk) => (
              <li key={perk} className={styles.perk}>
                <span className={styles.perkIcon} aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Contact form">
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="contact-name" className={styles.fieldLabel}>Full Name</label>
              <input id="contact-name" name="name" type="text" className={styles.input} placeholder="Alex Johnson" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-email" className={styles.fieldLabel}>Email Address</label>
              <input id="contact-email" name="email" type="email" className={styles.input} placeholder="alex@email.com" required />
            </div>
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-goal" className={styles.fieldLabel}>My Biggest Career Challenge</label>
            <select id="contact-goal" name="goal" className={styles.input}>
              <option value="">Select your situation...</option>
              <option>Landing a new role</option>
              <option>Getting promoted</option>
              <option>Switching industries</option>
              <option>Building executive presence</option>
              <option>Negotiating salary</option>
              <option>Something else</option>
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-message" className={styles.fieldLabel}>Tell us more (optional)</label>
            <textarea id="contact-message" name="message" className={styles.textarea} placeholder="Share a bit about your current situation..." rows={4} />
          </div>
          <button
            type="submit"
            className={[styles.submit, submitted ? styles.submitSuccess : ''].filter(Boolean).join(' ')}
            id="contact-submit"
          >
            {submitted ? 'Message Sent' : 'Book My Free Session'}
          </button>
          <p className={styles.privacy}>Your information is private. No spam, ever.</p>
        </form>
      </div>
    </section>
  );
}
