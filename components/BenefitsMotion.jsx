'use client';
// Preview of motion concepts for the "One mountain, every ritual" section.
// 1. Orbit: benefits circle the product on a flat dial that turns to the chosen one.
// 2. Constellation: benefits are stars around the product; a gold thread draws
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
  ['e', '2 · Constellation'],
];
const DWELL = 3800;

// Container-only jar photos for the centre of the dial.
const JAR = {
  resin: '/images/pdp/gold-resin/pack-front.webp',
  gummies: '/images/pdp/gummies/pack-front.webp',
  drops: '/images/pdp/drops/pack-front.webp',
  capsules: '/images/pdp/capsules/pack-front.webp',
};

const Ico = ({ it }) => <img src={it.img} alt="" loading="lazy" draggable="false" />;
const e_isTouch = () => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

// Slowly turning engraved text around the product.
function RingText({ id }) {
  const words = 'HIMALAYAN DROP · SKARDU · PAKISTAN · ONE MOUNTAIN · EVERY RITUAL · ';
  return (
    <svg className="bm-ringtext" viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id={id} d="M100 100 m-86 0 a86 86 0 1 1 172 0 a86 86 0 1 1 -172 0" /></defs>
      <text><textPath href={`#${id}`} textLength="535">{words}</textPath></text>
    </svg>
  );
}

// Gold flash and sparkles round the product disc each time the benefit changes.
function Glint({ tick }) {
  if (!tick) return null;
  return (
    <span key={tick} className="bm-glint" aria-hidden="true">
      <span className="bm-glint-ring" />
      {Array.from({ length: 12 }, (_, k) => <i key={k} style={{ '--k': k }} />)}
    </span>
  );
}

// Counts every change after the first, so the glint plays on each new benefit.
function useTick(i, kindKey) {
  const [t, setT] = useState(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setT((x) => x + 1);
  }, [i, kindKey]);
  return t;
}

// Product follows the cursor a little.
function useParallax() {
  const ref = useRef(null);
  const onMove = (e) => {
    if (prefersReducedMotion() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const onOut = () => { ref.current?.style.setProperty('--mx', 0); ref.current?.style.setProperty('--my', 0); };
  return [ref, onMove, onOut];
}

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
  const it = b.items[i];
  return (
    <div className="bm-read" aria-live="polite">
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
  const [drag, setDrag] = useState(false);
  const tick = useTick(i, kind.key);
  const dial = useRef(null);
  const g = useRef(null);

  useEffect(() => {
    setTurn((prev) => {
      let d = (-i * step - prev) % 360;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      return prev + d;
    });
  }, [i, step]);

  // Drag (mouse or finger) turns the dial; letting go settles on the nearest benefit.
  const ang = (e) => {
    const r = dial.current.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };
  const down = (e) => { g.current = { a: ang(e), t: turn, x: e.clientX, y: e.clientY, moved: false, id: e.pointerId }; setHold(true); };
  const move = (e) => {
    const s0 = g.current;
    if (!s0) return;
    if (!s0.moved && Math.hypot(e.clientX - s0.x, e.clientY - s0.y) < 6) return;
    if (!s0.moved) { s0.moved = true; setDrag(true); dial.current.setPointerCapture?.(s0.id); }
    let d = ang(e) - s0.a;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    s0.a += d;
    s0.t += d;
    setTurn(s0.t);
  };
  const up = () => {
    const s0 = g.current;
    g.current = null;
    if (!s0) return;
    if (s0.moved) {
      setDrag(false);
      const k = ((Math.round(-s0.t / step) % n) + n) % n;
      setTurn(-Math.round(-s0.t / step) * step);
      setI(k);
    }
    if (e_isTouch()) setHold(false);
  };

  const [ref, onMove, onOut] = useParallax();
  return (
    <div className="bm-orbit" ref={ref} onMouseMove={onMove} onMouseEnter={() => setHold(true)} onMouseLeave={() => { setHold(false); onOut(); }}>
      <div className={`bm-dial ${drag ? 'dragging' : ''}`} ref={dial} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <span className="bm-ring r1" />
        <span className="bm-ring r2" />
        <RingText id={`bm-rt-${kind.key}`} />
        <div className="bm-core">
          <span className="bm-halo" />
          <img key={kind.key} className={kind.key === 'resin' ? '' : 'tall'} src={JAR[kind.key] || kind.image} alt={b.title} loading="lazy" draggable="false" />
          <span key={`s-${i}`} className="bm-sheen" />
        </div>
        <Glint tick={tick} />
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

/* ---------------- 2 · Constellation ---------------- */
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

  const tick = useTick(i, kind.key);
  // Swipe or drag sideways to move to the next or previous star.
  const sw = useRef(null);
  const down = (e) => { sw.current = { x: e.clientX, y: e.clientY }; };
  const up = (e) => {
    const s0 = sw.current;
    sw.current = null;
    if (!s0) return;
    const dx = e.clientX - s0.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s0.y)) setI((v) => (v + (dx < 0 ? 1 : -1) + n) % n);
  };

  const [ref, onMove, onOut] = useParallax();
  return (
    <div className="bm-orbit bm-con" ref={ref} onMouseMove={onMove} onMouseEnter={() => setHold(true)} onMouseLeave={() => { setHold(false); onOut(); }}
      onPointerDown={down} onPointerUp={up} onPointerCancel={() => { sw.current = null; }}>
      <svg className="bm-topo" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 9 }, (_, k) => (
          <path key={k} d={`M-50 ${120 + k * 52} C 120 ${60 + k * 50}, 260 ${200 + k * 44}, 420 ${130 + k * 50} S 700 ${60 + k * 56}, 860 ${150 + k * 46}`} />
        ))}
      </svg>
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
          <img key={kind.key} className={kind.key === 'resin' ? '' : 'tall'} src={JAR[kind.key] || kind.image} alt={b.title} loading="lazy" draggable="false" />
          <span key={`s-${i}`} className="bm-sheen" />
        </div>
        <Glint tick={tick} />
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
