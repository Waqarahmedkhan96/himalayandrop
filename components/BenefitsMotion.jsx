'use client';
// Preview of motion concepts for the "One mountain, every ritual" section.
// 1. Orbit: benefits circle the product on a flat dial that turns to the chosen one.
// 2. Orbit 3D: the same idea on a tilted ring with depth; icons pass behind the
//    product, the chosen one swings to the front, the stage leans with the cursor.
// 3. Constellation: benefits are stars around the product; a gold thread draws
//    from the product to the chosen star while dust drifts in the background.
// A small switcher on top compares them with the current design.
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import { getKinds, getBenefits } from '@/lib/benefits';
import KindTabs from './KindTabs';
import BenefitsExplorer from './BenefitsExplorer';
import { Arrow } from './Arrow';

const T = {
  en: { eyebrow: 'Benefits of shilajit', h: 'One mountain,', hg: 'every ritual.', p: 'Choose a format to see the benefits of shilajit and what makes ours different.', choose: 'Choose a product', discover: 'Discover', preview: 'Preview' },
  da: { eyebrow: 'Fordele ved shilajit', h: 'Ét bjerg,', hg: 'alle ritualer.', p: 'Vælg en form og se fordelene ved shilajit, og hvad der gør vores anderledes.', choose: 'Vælg et produkt', discover: 'Se', preview: 'Forhåndsvisning' },
};
const tr = (lang) => T[lang] || T.en;

const VARIANTS = [
  ['now', 'Current'],
  ['b', '1 · Orbit'],
  ['d', '2 · Orbit 3D'],
  ['e', '3 · Constellation'],
];
const DWELL = 3800;

const Ico = ({ it }) => <img src={it.img} alt="" loading="lazy" />;

// Shared timer: moves to the next benefit every few seconds unless paused.
function useCycle(n, hold) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (hold || prefersReducedMotion()) return undefined;
    const id = setTimeout(() => setI((v) => (v + 1) % n), DWELL);
    return () => clearTimeout(id);
  }, [i, hold, n]);
  return [i, setI];
}

// Big number, title, line and progress bars for the chosen benefit.
function Readout({ kind, b, i, setI, hold }) {
  const n = b.items.length;
  const it = b.items[i];
  return (
    <div className="bm-read" aria-live="polite">
      <span className="bm-count">{String(i + 1).padStart(2, '0')} <i>/ {String(n).padStart(2, '0')}</i></span>
      <div key={`${kind.key}-${i}`} className="bm-copy">
        <strong>{it.title}</strong>
        <p>{it.text}</p>
      </div>
      <div className="bm-bars">
        {b.items.map((x, k) => (
          <button key={x.title} type="button" className={k === i ? 'on' : k < i ? 'done' : ''} onClick={() => setI(k)} aria-label={x.title}>
            <i style={{ animationPlayState: hold ? 'paused' : 'running', animationDuration: `${DWELL}ms` }} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 1 · Orbit (flat dial) ---------------- */
function Orbit({ kind, b }) {
  const n = b.items.length;
  const [hold, setHold] = useState(false);
  const [i, setI] = useCycle(n, hold);
  const step = 360 / n;
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    setTurn((prev) => {
      let d = (-i * step - prev) % 360;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      return prev + d;
    });
  }, [i, step]);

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
            <button key={x.title} type="button" className={`bm-sat ${k === i ? 'on' : ''}`}
              style={{ '--a': `${k * step}deg`, '--c': `${-k * step - turn}deg` }} onClick={() => setI(k)} aria-label={x.title}>
              <span><Ico it={x} /></span>
            </button>
          ))}
        </div>
        <span className="bm-pointer" />
      </div>
      <Readout kind={kind} b={b} i={i} setI={setI} hold={hold} />
    </div>
  );
}

/* ---------------- 2 · Orbit 3D (tilted ring with depth) ---------------- */
function Orbit3D({ kind, b }) {
  const n = b.items.length;
  const [hold, setHold] = useState(false);
  const [i, setI] = useCycle(n, hold);
  const step = (Math.PI * 2) / n;
  const stage = useRef(null);
  const angle = useRef(0);
  const [, force] = useState(0);

  // Ease the ring round so the chosen benefit lands at the front (bottom centre).
  useEffect(() => {
    let d = (-i * step - angle.current) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    const from = angle.current;
    const target = from + d;
    if (prefersReducedMotion()) { angle.current = target; force((x) => x + 1); return undefined; }
    const t0 = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 1100);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      angle.current = from + (target - from) * e;
      force((x) => x + 1);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [i, step]);

  // Lean the stage toward the cursor.
  const onMove = (e) => {
    if (prefersReducedMotion()) return;
    const r = stage.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    stage.current.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
  };
  const onLeave = () => {
    setHold(false);
    stage.current.style.setProperty('--rx', '0deg');
    stage.current.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="bm-orbit bm-o3" onMouseEnter={() => setHold(true)} onMouseLeave={onLeave} onMouseMove={onMove}>
      <div className="bm-stage3" ref={stage}>
        <span className="bm-ellipse" />
        <span className="bm-ellipse e2" />
        <div className="bm-prod3">
          <span className="bm-beam" />
          <img key={kind.key} src={kind.image} alt={b.title} loading="lazy" />
        </div>
        {b.items.map((x, k) => {
          const a = angle.current + k * step;
          const depth = (Math.cos(a) + 1) / 2; // 1 = front, 0 = back
          const style = {
            left: `${50 + Math.sin(a) * 42}%`,
            top: `${56 + Math.cos(a) * 22}%`,
            transform: `translate(-50%, -50%) scale(${(0.6 + depth * 0.65).toFixed(3)})`,
            opacity: (0.35 + depth * 0.65).toFixed(3),
            zIndex: depth > 0.5 ? 3 : 1,
            filter: `blur(${((1 - depth) * 1.6).toFixed(2)}px)`,
          };
          return (
            <button key={x.title} type="button" className={`bm-node3 ${k === i ? 'on' : ''}`} style={style} onClick={() => setI(k)} aria-label={x.title}>
              <span><Ico it={x} /></span>
            </button>
          );
        })}
      </div>
      <Readout kind={kind} b={b} i={i} setI={setI} hold={hold} />
    </div>
  );
}

/* ---------------- 3 · Constellation ---------------- */
// Star positions around the product (percent of the stage), for up to 6 benefits.
const STARS = [[16, 20], [82, 16], [90, 58], [68, 88], [22, 84], [8, 52]];

function Constellation({ kind, b }) {
  const n = b.items.length;
  const [hold, setHold] = useState(false);
  const [i, setI] = useCycle(n, hold);
  const pts = STARS.slice(0, n);
  const dust = useMemo(() => Array.from({ length: 28 }, (_, k) => ({
    x: (k * 37 + 11) % 100, y: (k * 53 + 7) % 100, d: 6 + (k % 7) * 1.7, s: 1 + (k % 3),
  })), []);

  return (
    <div className="bm-orbit bm-con" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="bm-sky">
        {dust.map((p, k) => (
          <i key={k} style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, animationDuration: `${p.d}s`, animationDelay: `${-k * 0.7}s` }} />
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline className="bm-path" points={[...pts, pts[0]].map(([x, y]) => `${x},${y}`).join(' ')} />
          {pts.map(([x, y], k) => (
            <line key={`${k}-${k === i ? i : 'x'}`} className={`bm-thread ${k === i ? 'on' : ''}`} x1="50" y1="50" x2={x} y2={y} pathLength="1" />
          ))}
        </svg>
        <div className="bm-con-core">
          <img key={kind.key} src={kind.image} alt={b.title} loading="lazy" />
        </div>
        {b.items.map((x, k) => (
          <button key={x.title} type="button" className={`bm-star ${k === i ? 'on' : ''}`}
            style={{ left: `${pts[k][0]}%`, top: `${pts[k][1]}%` }} onClick={() => setI(k)} aria-label={x.title}>
            <span><Ico it={x} /></span>
          </button>
        ))}
      </div>
      <Readout kind={kind} b={b} i={i} setI={setI} hold={hold} />
    </div>
  );
}

export default function BenefitsMotion() {
  const lang = useLang();
  const t = tr(lang);
  const kinds = getKinds(lang);
  const benefits = getBenefits(lang);
  const [v, setV] = useState('b');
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
            <div className="section-head">
              <span className="eyebrow">{t.eyebrow}</span>
              <h2>{t.h} <em className="gold-text">{t.hg}</em></h2>
              <p>{t.p}</p>
            </div>
            <KindTabs active={active} onChange={setActive} label={t.choose} />
            {v === 'b' && <Orbit key={`b-${active}`} kind={kind} b={b} />}
            {v === 'd' && <Orbit3D key={`d-${active}`} kind={kind} b={b} />}
            {v === 'e' && <Constellation key={`e-${active}`} kind={kind} b={b} />}
            <div className="bx-cta">
              <Link href={kind.href} className="btn">{t.discover} {b.title} <Arrow /></Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
