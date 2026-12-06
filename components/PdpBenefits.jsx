'use client';
// Product page: the product in a cream disc with its benefit topics around it (tabs on phones),
// and one detail card that changes with the topic. Wording comes from lib/benefit-items.js:
// shilajit lines are "traditionally used" or "early research", zinc and selenium lines follow the
// EU authorised claims. Do not make these flat promises; check any change with a regulatory adviser.
import { useMemo, useState } from 'react';
import { useLang } from './LangProvider';
import { benefitItems } from '@/lib/benefit-items';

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
  const items = useMemo(() => {
    const list = benefitItems(kind, lang);
    // Every format carries shilajit, so the traditional-use energy line (same wording as the drops) leads.
    return kind === 'gummies' || kind === 'capsules' ? [benefitItems('drops', lang)[0], ...list] : list;
  }, [kind, lang]);
  const pts = useMemo(() => place(items.length), [items.length]);
  const [on, setOn] = useState(0);
  const cur = items[on] || items[0];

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
          <div className="pbx-disc">
            <img src={product.image} alt="" width="300" height="300" loading="lazy" decoding="async" />
          </div>
          <ul className="pbx-pills">
            {items.map((it, i) => (
              <li key={it.title} style={{ left: `${pts[i].x / 10}%`, top: `${(pts[i].y / 500) * 100}%` }} data-side={pts[i].dir < 0 ? 'l' : 'r'}>
                <button type="button" className="pbx-pill" aria-pressed={i === on} aria-controls="pbx-detail" onClick={() => setOn(i)}>
                  <span className="pbx-ic"><img src={it.img} alt="" width="28" height="28" loading="lazy" /></span>
                  <span>{it.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="pbx-tabs" role="tablist" aria-label={t.tabs}>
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
