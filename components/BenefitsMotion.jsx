'use client';
// Preview of three motion concepts for the "One mountain, every ritual" section.
// A: The ascent — a trail draws up a mountain as you scroll, a gold drop climbs it.
// B: The orbit — benefits circle the product; the dial turns to the chosen one.
// C: The reel — the section pins and plays dawn to night, one benefit per step.
// A small switcher on top lets you compare them with the current design.
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import { getKinds, getBenefits } from '@/lib/benefits';
import KindTabs from './KindTabs';
import BenefitsExplorer from './BenefitsExplorer';
import { Arrow } from './Arrow';

const T = {
  en: { eyebrow: 'Benefits of shilajit', h: 'One mountain,', hg: 'every ritual.', p: 'Choose a format to see the benefits of shilajit and what makes ours different.', choose: 'Choose a product', discover: 'Discover', scroll: 'Scroll to climb', peak: 'Summit', base: 'Base camp', preview: 'Preview' },
  da: { eyebrow: 'Fordele ved shilajit', h: 'Ét bjerg,', hg: 'alle ritualer.', p: 'Vælg en form og se fordelene ved shilajit, og hvad der gør vores anderledes.', choose: 'Vælg et produkt', discover: 'Se', scroll: 'Scroll for at klatre', peak: 'Toppen', base: 'Basislejr', preview: 'Forhåndsvisning' },
};
const tr = (lang) => T[lang] || T.en;

const VARIANTS = [
  ['now', 'Current'],
  ['a', 'A · The ascent'],
  ['b', 'B · The orbit'],
  ['c', 'C · The reel'],
];

function Head({ t }) {
  return (
    <div className="section-head">
      <span className="eyebrow">{t.eyebrow}</span>
      <h2>{t.h} <em className="gold-text">{t.hg}</em></h2>
      <p>{t.p}</p>
    </div>
  );
}

const Ico = ({ it }) => <img src={it.img} alt="" loading="lazy" />;

/* ---------------- A · The ascent ---------------- */
const TRAIL = 'M70 392 C150 380 170 330 215 318 S300 300 290 262 S250 214 318 196 S410 170 380 138 S330 104 392 84 S438 66 430 44';

function Ascent({ kind, b, t }) {
  const root = useRef(null);
  const [step, setStep] = useState(-1);
  const n = b.items.length;

  useEffect(() => {
    const el = root.current;
    const path = el.querySelector('.bm-trail');
    const drop = el.querySelector('.bm-drop');
    const len = path.getTotalLength();
    const stations = b.items.map((_, i) => path.getPointAtLength(len * ((i + 1) / (n + 0.6))));
    el.querySelectorAll('.bm-station').forEach((s, i) => {
      s.setAttribute('cx', stations[i].x);
      s.setAttribute('cy', stations[i].y);
    });
    const set = (p) => {
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len * (1 - p)}`;
      const pt = path.getPointAtLength(len * p);
      drop.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
      setStep(Math.min(n - 1, Math.floor(p * (n + 0.6)) - 1));
    };
    if (prefersReducedMotion()) { set(1); return undefined; }
    set(0);
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 65%',
      end: 'bottom 55%',
      scrub: 0.6,
      onUpdate: (self) => set(self.progress),
    });
    return () => st.kill();
  }, [kind.key, n, b.items]);

  return (
    <div className="bm-ascent" ref={root}>
      <div className="bm-mtn">
        <svg viewBox="0 0 500 420" aria-hidden="true">
          <defs>
            <linearGradient id="bmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8efe2" /><stop offset="1" stopColor="#f1e3d0" /></linearGradient>
            <linearGradient id="bmRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a1626" /><stop offset="1" stopColor="#3e0510" /></linearGradient>
            <linearGradient id="bmRock2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a23a48" stopOpacity=".55" /><stop offset="1" stopColor="#6d1020" stopOpacity=".2" /></linearGradient>
            <linearGradient id="bmGoldLine" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#b88f4d" /><stop offset="1" stopColor="#f3dca4" /></linearGradient>
            <radialGradient id="bmSun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#f6dfae" /><stop offset="1" stopColor="#f6dfae" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="500" height="420" fill="url(#bmSky)" />
          <circle className="bm-sun" cx="420" cy="70" r="90" fill="url(#bmSun)" />
          <path d="M0 420 L0 300 L60 250 L110 280 L170 200 L215 230 L260 160 L300 190 L330 150 L360 110 L400 60 L430 40 L455 70 L480 100 L500 120 L500 420Z" fill="url(#bmRock2)" />
          <path d="M0 420 L0 360 L70 330 L140 300 L200 280 L250 230 L300 210 L340 160 L380 120 L430 40 L470 110 L500 150 L500 420Z" fill="url(#bmRock)" />
          <path d="M430 40 L412 70 L422 66 L430 78 L440 64 L452 72Z" fill="#f7f1e8" opacity=".9" />
          <path d={TRAIL} fill="none" stroke="rgba(247,241,232,.18)" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
          <path className="bm-trail" d={TRAIL} fill="none" stroke="url(#bmGoldLine)" strokeWidth="3.5" strokeLinecap="round" />
          {b.items.map((it, i) => (
            <circle key={it.title} className={`bm-station ${i <= step ? 'on' : ''}`} r="7" />
          ))}
          <g className="bm-drop">
            <circle r="15" fill="#e2c487" opacity=".25" />
            <path d="M0 -11 C5 -4 8 0 8 4 A8 8 0 0 1 -8 4 C-8 0 -5 -4 0 -11Z" fill="#f3dca4" stroke="#9c7434" strokeWidth="1.2" />
          </g>
        </svg>
        <img className={`bm-summit ${step >= n - 1 ? 'on' : ''}`} src={kind.image} alt={b.title} loading="lazy" />
        <span className="bm-hint">{t.scroll}</span>
      </div>
      <ol className="bm-steps">
        {b.items.map((it, i) => (
          <li key={it.title} className={i <= step ? 'on' : ''}>
            <span className="bm-ic"><Ico it={it} /></span>
            <span className="bm-tx"><strong>{it.title}</strong><span>{it.text}</span></span>
            <span className="bm-alt">{String(i + 1).padStart(2, '0')}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------- B · The orbit ---------------- */
function Orbit({ kind, b }) {
  const n = b.items.length;
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const step = 360 / n;
  useEffect(() => setI(0), [kind.key]);
  useEffect(() => {
    if (hold || prefersReducedMotion()) return undefined;
    const id = setTimeout(() => setI((v) => (v + 1) % n), 3800);
    return () => clearTimeout(id);
  }, [i, hold, n]);
  // turn the dial the short way round
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    setTurn((prev) => {
      const target = -i * step;
      let d = (target - prev) % 360;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      return prev + d;
    });
  }, [i, step]);
  const it = b.items[i];

  return (
    <div className="bm-orbit" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="bm-dial">
        <span className="bm-ring r1" />
        <span className="bm-ring r2" />
        <div className="bm-core">
          <span className="bm-halo" />
          <img key={kind.key} src={kind.image} alt={b.title} loading="lazy" />
        </div>
        <div className="bm-wheel" style={{ transform: `rotate(${turn}deg)` }}>
          {b.items.map((x, k) => (
            <button
              key={x.title}
              type="button"
              className={`bm-sat ${k === i ? 'on' : ''}`}
              style={{ '--a': `${k * step}deg`, '--c': `${-k * step - turn}deg` }}
              onClick={() => setI(k)}
              aria-label={x.title}
            >
              <span><Ico it={x} /></span>
            </button>
          ))}
        </div>
        <span className="bm-pointer" />
      </div>
      <div className="bm-read" aria-live="polite">
        <span className="bm-count">{String(i + 1).padStart(2, '0')} <i>/ {String(n).padStart(2, '0')}</i></span>
        <div key={`${kind.key}-${i}`} className="bm-copy">
          <strong>{it.title}</strong>
          <p>{it.text}</p>
        </div>
        <div className="bm-bars">
          {b.items.map((x, k) => (
            <button key={x.title} type="button" className={k === i ? 'on' : k < i ? 'done' : ''} onClick={() => setI(k)} aria-label={x.title}>
              <i style={{ animationPlayState: hold ? 'paused' : 'running' }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- C · The reel ---------------- */
const SKIES = [
  ['#f6e6d2', '#efcfb3'],
  ['#f8efe2', '#f1dcc0'],
  ['#f3dcc0', '#e3b48c'],
  ['#c98a6e', '#7a2a35'],
  ['#5a1422', '#22050b'],
  ['#3a0b15', '#14030a'],
];

function Reel({ kind, b }) {
  const root = useRef(null);
  const [i, setI] = useState(0);
  const n = b.items.length;

  // Phones: no pinning, the reel plays by itself (tap a dot to jump).
  const [auto, setAuto] = useState(false);
  useEffect(() => { setAuto(window.innerWidth < 760 && !prefersReducedMotion()); }, []);
  useEffect(() => {
    if (!auto) return undefined;
    const id = setTimeout(() => setI((v) => (v + 1) % n), 3200);
    return () => clearTimeout(id);
  }, [auto, i, n]);

  useEffect(() => {
    const el = root.current;
    if (prefersReducedMotion() || window.innerWidth < 760) return undefined;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top+=70',
      end: () => `+=${n * 70}%`,
      pin: true,
      pinSpacing: true,
      scrub: true,
      snap: { snapTo: 1 / (n - 1), duration: 0.4, ease: 'power2.inOut' },
      onUpdate: (self) => {
        const p = self.progress;
        setI(Math.round(p * (n - 1)));
        el.style.setProperty('--p', p.toFixed(3));
      },
    });
    ScrollTrigger.refresh();
    return () => st.kill(true);
  }, [kind.key, n]);

  const sky = SKIES[Math.min(SKIES.length - 1, Math.round((i / Math.max(1, n - 1)) * (SKIES.length - 1)))];
  const dark = i / Math.max(1, n - 1) > 0.6;

  return (
    <div className={`bm-reel ${dark ? 'dark' : ''}`} ref={root} style={{ '--sky1': sky[0], '--sky2': sky[1] }}>
      <span className="bm-orb" style={{ '--q': i / Math.max(1, n - 1) }} />
      <svg className="bm-ridge" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 200 L0 120 L120 80 L240 120 L360 50 L470 100 L560 30 L680 110 L800 60 L930 120 L1050 70 L1200 110 L1200 200Z" />
      </svg>
      <div className="bm-reel-in">
        <div className="bm-reel-prod">
          <img key={kind.key} src={kind.image} alt={b.title} loading="lazy" />
        </div>
        <div className="bm-reel-slides">
          {b.items.map((it, k) => (
            <article key={it.title} className={`bm-slide ${k === i ? 'on' : k < i ? 'past' : ''}`}>
              <span className="bm-slide-ic"><Ico it={it} /></span>
              <span className="bm-slide-n">{String(k + 1).padStart(2, '0')}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
        <ol className="bm-rail">
          {b.items.map((it, k) => (
            <li key={it.title} className={k === i ? 'on' : k < i ? 'done' : ''}><button type="button" onClick={() => setI(k)} aria-label={it.title} /></li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function BenefitsMotion() {
  const lang = useLang();
  const t = tr(lang);
  const kinds = getKinds(lang);
  const benefits = getBenefits(lang);
  const [v, setV] = useState('a');
  const [active, setActive] = useState('resin');
  const kind = useMemo(() => kinds.find((k) => k.key === active), [kinds, active]);
  const b = benefits[active];

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('bm');
    if (q && VARIANTS.some(([k]) => k === q)) setV(q);
  }, []);
  useEffect(() => { requestAnimationFrame(() => ScrollTrigger.refresh()); }, [v, active]);

  const pick = (k) => {
    setV(k);
    const u = new URL(window.location.href);
    u.searchParams.set('bm', k);
    window.history.replaceState(null, '', u);
  };

  return (
    <>
      <div className="bm-switch-wrap">
        <div className="bm-switch" role="tablist" aria-label={t.preview}>
          <span>{t.preview}</span>
          {VARIANTS.map(([k, label]) => (
            <button key={k} type="button" role="tab" aria-selected={v === k} className={v === k ? 'on' : ''} onClick={() => pick(k)}>{label}</button>
          ))}
        </div>
      </div>
      {v === 'now' ? (
        <BenefitsExplorer />
      ) : (
        <section id="benefits" className={`section bm-section bm-v-${v}`}>
          <div className="container">
            <Head t={t} />
            <KindTabs active={active} onChange={setActive} label={t.choose} />
            {v === 'a' && <Ascent key={`a-${active}`} kind={kind} b={b} t={t} />}
            {v === 'b' && <Orbit key={`b-${active}`} kind={kind} b={b} />}
            {v === 'c' && <Reel key={`c-${active}`} kind={kind} b={b} />}
            <div className="bx-cta">
              <Link href={kind.href} className="btn">{t.discover} {b.title} <Arrow /></Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
