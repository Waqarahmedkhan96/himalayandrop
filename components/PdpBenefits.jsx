'use client';
// Product page: the product in a cream disc with its benefit topics around it (text labels on a ring
// on phones, with the icon tabs below),
// and one detail card that changes with the topic. Wording comes from lib/benefit-items.js:
// shilajit lines are "traditionally used" or "early research", zinc and selenium lines follow the
// EU authorised claims. Do not make these flat promises; check any change with a regulatory adviser.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from './LangProvider';
import { pdpBenefitItems } from '@/lib/benefit-items';

const T = {
  en: {
    eyebrow: 'Why people choose it', h: 'One ritual,', hg: 'many reasons.',
    p: 'What shilajit is traditionally used for, and what early research has looked at. Choose a topic to read more.',
    tabs: 'Benefit topics', note: 'Food supplement. No health claim is authorised for shilajit itself, so these lines describe traditional use and early research. Zinc and selenium lines follow EU authorised claims. Not a substitute for a varied, balanced diet.',
  },
  da: {
    eyebrow: 'Derfor vælger man den', h: 'Ét ritual,', hg: 'mange grunde.',
    p: 'Hvad shilajit traditionelt bruges til, og hvad tidlig forskning har set på. Vælg et emne for at læse mere.',
    tabs: 'Emner', note: 'Kosttilskud. Der er ikke godkendt nogen sundhedsanprisning for shilajit selv, så teksterne beskriver traditionel brug og tidlig forskning. Linjer om zink og selen følger EU-godkendte anprisninger. Erstatter ikke en varieret, afbalanceret kost.',
  },
};

const PN = {
  'shilajit-gold-resin': { en: 'Himalayan Gold Edition' },
  'shilajit-silver-resin': { en: 'Premium Skardu' },
  'shilajit-gummies': { en: 'Gold Edition Gummies' },
  'shilajit-drops': { en: 'Elderberry Drops', da: 'Drops med hyldebær' },
  'shilajit-capsules': { en: 'Daily Capsules', da: 'Daglige kapsler' },
};

// Product shown in the disc: the labelled jar, tin or bottle, front first. Where a back label exists,
// desktop hover turns the product round to show it.
const PACK = {
  'shilajit-gold-resin': { front: '/images/pdp/gold-resin/pack-front.webp' },
  'shilajit-silver-resin': { front: '/images/pdp/silver-resin/pack-front.webp' },
  'shilajit-gummies': { front: '/images/pdp/gummies/pack-front.webp', back: '/images/pdp/gummies/pack-back.webp' },
  'shilajit-drops': { front: '/images/pdp/drops/pack-front.webp', back: '/images/pdp/drops/pack-back.webp' },
  'shilajit-capsules': { front: '/images/pdp/capsules/pack-front.webp', back: '/images/pdp/capsules/pack-back.webp' },
};

// Phones: the topics sit on a circle around the disc, clockwise from the top left (in % of the
// stage), each label centred on the circle like a clock face.
const ANG8 = [-124, -56, -18, 18, 56, 124, 162, 198];
function ring(n) {
  const angs = n === 8 ? ANG8 : Array.from({ length: n }, (_, i) => -90 - 180 / n + (360 / n) * i);
  return angs.map((d) => {
    const a = (d * Math.PI) / 180;
    return { x: 50 + 34 * Math.cos(a), y: 50 + 39 * Math.sin(a) };
  });
}

// Stage geometry (viewBox 1000 x 500): disc in the middle, topics on an ellipse around it.
const CX = 500, CY = 250, DISC = 142, RX = 262, RY = 190, SPAN = 54;

function place(n) {
  const left = Math.ceil(n / 2);
  const right = n - left;
  const side = (m, dir) => Array.from({ length: m }, (_, k) => {
    const a = m === 1 ? 0 : ((-SPAN + (2 * SPAN * k) / (m - 1)) * Math.PI) / 180;
    return { x: CX + dir * RX * Math.cos(a), y: CY + RY * Math.sin(a), dir };
  });
  return [...side(left, -1), ...side(right, 1)];
}

export default function PdpBenefits({ product, kind }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const items = useMemo(() => pdpBenefitItems(kind, lang), [kind, lang]);
  const pts = useMemo(() => place(items.length), [items.length]);
  const rpts = useMemo(() => ring(items.length), [items.length]);
  const pack = PACK[product.handle] || { front: product.image };
  const [on, setOn] = useState(0);
  const cur = items[on] || items[0];
  // When a topic is chosen, slide the tab row so that tab sits in front of the reader.
  const tabs = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const row = tabs.current;
    const tab = row?.children[on];
    if (!row || !tab) return;
    const left = tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [on]);

  return (
    <section className="pbx" aria-labelledby="pbx-title">
      <div className="pbx-in">
        <header className="pbx-head">
          <span className="pbx-eyebrow">{t.eyebrow}</span>
          <h2 id="pbx-title">{t.h} <em className="gold-text">{t.hg}</em></h2>
          <p>{t.p}</p>
        </header>

        <div className="pbx-stage">
          <svg className="pbx-lines" viewBox="0 0 1000 500" aria-hidden="true">
            <circle cx={CX} cy={CY} r={DISC + 38} fill="none" stroke="rgba(88,15,27,0.14)" strokeWidth="1.5" strokeDasharray="1 8" strokeLinecap="round" />
            <circle cx={CX} cy={CY} r={DISC + 12} fill="none" stroke="rgba(204,162,94,0.55)" strokeWidth="2" />
            {pts.map((p, i) => {
              const dx = p.x - CX, dy = p.y - CY, d = Math.hypot(dx, dy);
              const sx = CX + (dx / d) * (DISC + 12), sy = CY + (dy / d) * (DISC + 12);
              return <path key={i} className={i === on ? 'is-on' : ''} d={`M ${sx} ${sy} L ${p.x} ${p.y}`} stroke="rgba(88,15,27,0.32)" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" fill="none" />;
            })}
          </svg>
          <div className={`pbx-disc${pack.back ? ' has-back' : ''}`}>
            <div className="pbx-turn">
              <img className="pbx-front" src={pack.front} alt="" loading="lazy" decoding="async" />
              {pack.back && <img className="pbx-back" src={pack.back} alt="" loading="lazy" decoding="async" />}
            </div>
          </div>
          <ul className="pbx-pills">
            {items.map((it, i) => (
              <li key={it.title} style={{ '--dx': `${pts[i].x / 10}%`, '--dy': `${(pts[i].y / 500) * 100}%`, '--mx': `${rpts[i].x}%`, '--my': `${rpts[i].y}%` }} data-side={pts[i].dir < 0 ? 'l' : 'r'}>
                <button type="button" className="pbx-pill" aria-pressed={i === on} aria-controls="pbx-detail" onClick={() => setOn(i)}>
                  <span className="pbx-ic"><img src={it.img} alt="" width="28" height="28" loading="lazy" /></span>
                  <span className="pbx-pt">{it.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="pbx-tabs" role="tablist" aria-label={t.tabs} ref={tabs}>
          {items.map((it, i) => (
            <button key={it.title} type="button" role="tab" id={`pbx-t${i}`} className="pbx-tab" aria-selected={i === on} aria-controls="pbx-detail" onClick={() => setOn(i)}>
              <span className="pbx-ic"><img src={it.img} alt="" width="26" height="26" loading="lazy" /></span>
              <span className="pbx-tl">{it.title}</span>
            </button>
          ))}
        </div>

        <div className="pbx-detail" id="pbx-detail" role="tabpanel" aria-labelledby={`pbx-t${on}`} aria-live="polite">
          <div className="pbx-card" key={on}>
            <span className="pbx-dk">{PN[product.handle]?.[lang] || PN[product.handle]?.en || ''}</span>
            <h3>{cur.title}</h3>
            <p>{cur.text}</p>
          </div>
        </div>
        <p className="pbx-note">{t.note}</p>
      </div>
    </section>
  );
}
