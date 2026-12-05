'use client';
// Home strip "What's inside every jar": four numbers on a burgundy band with a gold ridge line.
// The fulvic acid cell is the gold one. Numbers count up once when the strip scrolls into view.
import { useEffect, useRef, useState } from 'react';
import { useLang } from './LangProvider';

const STATS = [
  { to: 85, dec: 0, suffix: '+' },
  { to: 71.7, dec: 1, suffix: '%', hero: true },
  { to: 8, dec: 0, prefix: '6–', suffix: '×' },
  { to: 2, dec: 0, suffix: '×' },
];

const T = {
  en: { eyebrow: 'Himalayan Drop', title: 'What’s inside every jar', labels: ['Minerals', 'Fulvic acid', 'Filtrations', 'Heavy-metal tests'], subs: ['Naturally present', 'In our shilajit', 'Water-washed by hand', 'By independent labs'] },
  da: { eyebrow: 'Himalayan Drop', title: 'Hvad der er i hver krukke', labels: ['Mineraler', 'Fulvinsyre', 'Filtreringer', 'Tungmetaltests'], subs: ['Naturligt til stede', 'I vores shilajit', 'Vandvasket i hånden', 'Af uafhængige labs'] },
};

function Num({ s, p }) {
  const v = s.to * p;
  const txt = s.dec ? v.toFixed(s.dec) : String(Math.round(v));
  return <>{s.prefix || ''}{txt}<small>{s.suffix}</small></>;
}

export default function InsideJar() {
  const lang = useLang();
  const t = T[lang] || T.en;
  const ref = useRef(null);
  const [p, setP] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    setP(0);
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / 1400);
        setP(1 - Math.pow(1 - k, 3));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="ij" aria-labelledby="ij-title" ref={ref}>
      <div className="ij-in">
        <header className="ij-head">
          <span className="ij-eyebrow">{t.eyebrow}</span>
          <h2 id="ij-title">{t.title}</h2>
        </header>
        <ul className="ij-band">
          {STATS.map((s, i) => (
            <li key={i} className={s.hero ? 'is-hero' : undefined}>
              <b aria-label={`${s.prefix || ''}${s.dec ? s.to.toFixed(s.dec) : s.to}${s.suffix} ${t.labels[i]}`}><span aria-hidden="true"><Num s={s} p={p} /></span></b>
              <strong>{t.labels[i]}</strong>
              <em>{t.subs[i]}</em>
            </li>
          ))}
          <svg className="ij-ridge" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 40 L30 24 L52 31 L92 8 L120 26 L150 16 L190 34 L224 14 L262 30 L300 10 L338 28 L372 18 L400 30" fill="none" stroke="#cca25e" strokeWidth="1.1" vectorEffect="non-scaling-stroke" opacity=".55" />
          </svg>
        </ul>
      </div>
    </section>
  );
}
