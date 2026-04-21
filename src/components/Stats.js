'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Stats.module.css';

const stats = [
  { value: 5000, suffix: '+', label: 'Professionals Coached' },
  { value: 94,   suffix: '%', label: 'Land Roles They Love' },
  { value: 3,    suffix: 'x', label: 'Average Salary Increase' },
  { value: 12,   suffix: '+', label: 'Years of Experience' },
];

function useCountUp(target, active, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

function StatItem({ stat, active }) {
  const count = useCountUp(stat.value, active);
  return (
    <div className={styles.stat}>
      <div className={styles.statValue}>
        <span className={styles.statNumber}>{count.toLocaleString()}</span>
        <span className={styles.statSuffix}>{stat.suffix}</span>
      </div>
      <p className={styles.statLabel}>{stat.label}</p>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section} id="results" ref={ref}>
      <div className={styles.container}>
        {stats.map((s) => <StatItem key={s.label} stat={s} active={active} />)}
      </div>
    </section>
  );
}
