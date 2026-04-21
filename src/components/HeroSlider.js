'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import styles from './HeroSlider.module.css';

const slides = [
  {
    videoSrc: '/images/video1.mp4',
    accent: '#1a68f0',
    accentLight: '#e8f0fe',
    badge: 'Career Strategy',
    note: 'Career coaching for ambitious professionals',
    headline: ['Grow Into Your', 'Brightest Career'],
    sub: 'Turn ambition into achievement with a coach who has walked the path before you.',
    cta: 'Book Free Session',
  },
  {
    videoSrc: '/images/video2.mp4',
    accent: '#0ea5a0',
    accentLight: '#e0f7f6',
    badge: 'Salary Growth',
    note: 'Salary growth strategies with real positioning support',
    headline: ['Invest In', 'Your Future'],
    sub: 'The right guidance pays dividends that compound throughout your entire career.',
    cta: 'Explore Services',
  },
  {
    videoSrc: '/images/video1.mp4',
    accent: '#1a7a3c',
    accentLight: '#e8f5ec',
    badge: 'Career Coaching',
    note: 'Structured coaching with a practical execution plan',
    headline: ['The Time to', 'Act Is Now'],
    sub: 'Step-by-step strategy built specifically around your goals, skills, and timeline.',
    cta: 'Start Today',
  },
];

const SLIDE_DURATION = 12000;
const VIDEO_PLAYBACK_RATE = 0.65;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [busy, setBusy] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const timerRef = useRef(null);
  const progressRef = useRef(null);
  const startRef = useRef(null);
  const elapsed = useRef(0);
  const videoRefs = useRef([]);

  const slide = slides[current];

  const goTo = useCallback((idx) => {
    if (busy || idx === current) return;
    setBusy(true);
    setPrev(current);
    setCurrent(idx);
    elapsed.current = 0;
    setProgress(0);
    setTimeout(() => {
      setPrev(null);
      setBusy(false);
    }, 1200);
  }, [busy, current]);

  const startProgress = useCallback(() => {
    cancelAnimationFrame(progressRef.current);
    startRef.current = performance.now() - elapsed.current;

    const tick = (now) => {
      const pct = Math.min(((now - startRef.current) / SLIDE_DURATION) * 100, 100);
      setProgress(pct);
      elapsed.current = (pct / 100) * SLIDE_DURATION;

      if (pct < 100) {
        progressRef.current = requestAnimationFrame(tick);
      }
    };

    progressRef.current = requestAnimationFrame(tick);
  }, []);

  const stopProgress = useCallback(() => {
    cancelAnimationFrame(progressRef.current);
  }, []);

  useEffect(() => {
    if (!playing) {
      stopProgress();
      clearTimeout(timerRef.current);
      return;
    }

    startProgress();
    const remaining = SLIDE_DURATION - elapsed.current;
    timerRef.current = setTimeout(() => {
      goTo((current + 1) % slides.length);
    }, remaining);

    return () => {
      clearTimeout(timerRef.current);
      stopProgress();
    };
  }, [current, playing, goTo, startProgress, stopProgress]);

  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (!video) return;
      video.playbackRate = VIDEO_PLAYBACK_RATE;
      video.defaultPlaybackRate = VIDEO_PLAYBACK_RATE;
    });
  }, []);

  return (
    <section className={styles.hero} aria-label="Hero slideshow">
      <div className={styles.imgPane}>
        {slides.map((item, index) => (
          <div
            key={`${item.videoSrc}-${index}`}
            className={[
              styles.slide,
              index === current ? styles.slideActive : '',
              index === prev ? styles.slidePrev : '',
            ].filter(Boolean).join(' ')}
            aria-hidden={index !== current}
          >
            <div className={styles.mediaFrame}>
              <video
                className={styles.video}
                autoPlay
                muted
                loop
                playsInline
                preload={index === 0 ? 'auto' : 'metadata'}
                aria-hidden="true"
                ref={(element) => {
                  videoRefs.current[index] = element;
                }}
              >
                <source src={item.videoSrc} type="video/mp4" />
              </video>
            </div>
            <div className={styles.fadeLeft} />
            <div className={styles.fadeBottom} />
          </div>
        ))}
      </div>

      <div className={styles.textPane}>
        <div
          key={current}
          className={styles.textCard}
          style={{ '--accent': slide.accent, '--accent-light': slide.accentLight }}
        >
          <div className={`${styles.intro} sectionIntro sectionIntroLeft`}>
            <span
              className={`${styles.badge} sectionEyebrow`}
              style={{ background: slide.accentLight, color: slide.accent }}
            >
              {slide.badge}
            </span>
            <p className={styles.note}>{slide.note}</p>
            <h1 className={`${styles.headline} sectionTitle`}>
              {slide.headline.map((line, index) => (
                <span
                  key={line}
                  className={index === 1 ? styles.headlineAccent : ''}
                  style={index === 1 ? { color: slide.accent } : undefined}
                >
                  {line}
                  {index < slide.headline.length - 1 ? <br /> : null}
                </span>
              ))}
            </h1>
            <p className={`${styles.sub} sectionBody`}>{slide.sub}</p>
          </div>

          <div className={styles.ctas}>
            <a
              href="#contact"
              className={styles.ctaPrimary}
              style={{ background: slide.accent }}
              id="hero-cta-primary"
            >
              {slide.cta}
            </a>
            <a href="#services" className={styles.ctaSecondary} id="hero-cta-secondary">
              Learn More
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%`, background: slide.accent }}
          />
        </div>

        <div className={styles.controlsInner}>
          <div className={styles.dots} role="tablist" aria-label="Slide navigation">
            {slides.map((item, index) => (
              <button
                key={`${item.videoSrc}-dot-${index}`}
                role="tab"
                aria-selected={index === current}
                aria-label={`Go to slide ${index + 1}`}
                className={[styles.dot, index === current ? styles.dotActive : ''].join(' ')}
                style={index === current ? { background: slide.accent, boxShadow: `0 0 0 3px ${slide.accentLight}` } : undefined}
                onClick={() => goTo(index)}
                id={`hero-dot-${index}`}
              />
            ))}
          </div>

          <button
            className={styles.playPause}
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            id="hero-play-pause"
            style={{ borderColor: slide.accent, color: slide.accent }}
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
