'use client';
// Right-hand panel of the Shop menu. Three versions to compare on this branch:
// A = live preview of the product the visitor points at,
// B = batch passport (origin, altitude, fulvic acid, lab report),
// C = bundle spotlight that rotates through the bundles.
// Pick one with ?panel=a|b|c in the address; the choice is kept for the visit.
import { useEffect, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { getDemoBundles } from '@/lib/bundles';
import { Arrow } from './Arrow';

const PREVIEW = {
  '/shop/': { img: '/images/collection-lineup.webp', wide: true },
  '/products/shilajit-gold-resin/': { img: '/images/pack-gold.webp', wide: true },
  '/products/shilajit-silver-resin/': { img: '/images/pdp/silver-resin/pack-front.webp' },
  '/products/shilajit-gummies/': { img: '/images/pdp/gummies/pack-front.webp' },
  '/products/shilajit-drops/': { img: '/images/pdp/drops/pack-front.webp' },
  '/products/shilajit-capsules/': { img: '/images/pdp/capsules/pack-front.webp' },
  '/bundles/': { img: '/images/bundles/summit-set.webp', wide: true },
};

const T = {
  en: {
    preview: {
      '/shop/': ['The collection', 'Five ways to take Skardu shilajit', 'Resin, gummies, drops and capsules, all from the same harvest above 5,000 m.', 'Shop all products'],
      '/products/shilajit-gold-resin/': ['Gold Edition · 30 g', 'Shilajit Resin Himalayan Gold Edition', 'One ingredient, one origin: Skardu, above 5,000 m.', 'Discover'],
      '/products/shilajit-silver-resin/': ['Premium Skardu · 30 g', 'Shilajit Resin Premium Skardu', 'The Skardu Collection, from the same high valleys.', 'Discover'],
      '/products/shilajit-gummies/': ['Gold Edition · Strawberry', 'Aura Gummies', 'Gold Edition shilajit in a strawberry gummy.', 'Discover'],
      '/products/shilajit-drops/': ['Elderberry · 30 ml', 'Élan Drops', 'A few drops in warm water, every morning.', 'Discover'],
      '/products/shilajit-capsules/': ['Daily formula · 60', 'Vigor Capsules', 'Our daily formula in an easy capsule.', 'Discover'],
      '/bundles/': ['Bundles', 'Build a ritual, pay less', 'Pair a resin with gummies, drops or capsules in one order.', 'See all bundles'],
    },
    pass: { k: 'Batch passport', h: 'What is in your jar', rows: [['Origin', 'Skardu, Gilgit-Baltistan'], ['Harvested', 'Above 5,000 m'], ['Fulvic acid', '83.1%*'], ['Lab tested', 'Every batch']], note: '*Measured on the raw material, confirmed on each batch report.', cta: 'See the lab report' },
    bund: { k: 'Bundle of the week', cta: 'Shop bundle', show: 'Show' },
  },
  da: {
    preview: {
      '/shop/': ['Kollektionen', 'Fem måder at tage shilajit fra Skardu', 'Resin, vingummi, dråber og kapsler, alle fra samme høst over 5.000 m.', 'Se alle produkter'],
      '/products/shilajit-gold-resin/': ['Gold Edition · 30 g', 'Shilajit Resin Himalayan Gold Edition', 'Én ingrediens, én oprindelse: Skardu, over 5.000 m.', 'Se mere'],
      '/products/shilajit-silver-resin/': ['Premium Skardu · 30 g', 'Shilajit Resin Premium Skardu', 'Skardu-kollektionen, fra de samme høje dale.', 'Se mere'],
      '/products/shilajit-gummies/': ['Gold Edition · Jordbær', 'Aura Vingummi', 'Gold Edition-shilajit i en vingummi med jordbær.', 'Se mere'],
      '/products/shilajit-drops/': ['Hyldebær · 30 ml', 'Élan Dråber', 'Et par dråber i varmt vand hver morgen.', 'Se mere'],
      '/products/shilajit-capsules/': ['Daglig formel · 60', 'Vigor Kapsler', 'Vores daglige formel i en nem kapsel.', 'Se mere'],
      '/bundles/': ['Sæt', 'Byg et ritual, betal mindre', 'Kombinér en resin med vingummi, dråber eller kapsler i én ordre.', 'Se alle sæt'],
    },
    pass: { k: 'Batchpas', h: 'Det er der i dit glas', rows: [['Oprindelse', 'Skardu, Gilgit-Baltistan'], ['Høstet', 'Over 5.000 m'], ['Fulvinsyre', '83,1 %*'], ['Laboratorietestet', 'Hver batch']], note: '*Målt på råvaren og bekræftet i hver batchrapport.', cta: 'Se laboratorierapporten' },
    bund: { k: 'Ugens sæt', cta: 'Køb sættet', show: 'Vis' },
  },
};

export function usePanelVariant() {
  const [v, setV] = useState('a');
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('panel');
      if (q && /^[abc]$/.test(q)) { sessionStorage.setItem('hd_panel', q); setV(q); return; }
      const s = sessionStorage.getItem('hd_panel');
      if (s && /^[abc]$/.test(s)) setV(s);
    } catch { /* storage blocked: keep A */ }
  }, []);
  return v;
}

const kr = (n, lang) => `${Math.round(n).toLocaleString(lang === 'da' ? 'da-DK' : 'en-GB')} kr.`;

function Preview({ t, hover }) {
  const key = PREVIEW[hover] ? hover : '/products/shilajit-gold-resin/';
  const [k, h, s, cta] = t.preview[key];
  const p = PREVIEW[key];
  return (
    <Link href={key} className="nav-feature nfx nfx-a">
      <span className={`nfx-stage ${p.wide ? 'wide' : ''}`} key={key}>
        <img src={p.img} alt="" />
      </span>
      <span className="nfx-in" key={key + 't'}>
        <small>{k}</small>
        <strong>{h}</strong>
        <span>{s}</span>
      </span>
      <em>{cta} <Arrow size={12} /></em>
    </Link>
  );
}

function Passport({ t }) {
  const p = t.pass;
  return (
    <Link href="/lab-results/" className="nav-feature nfx nfx-b">
      <svg className="nfx-contour" viewBox="0 0 460 200" aria-hidden="true">
        <g fill="none" stroke="rgba(204,162,94,.22)" strokeWidth="1">
          <path d="M0 150 C60 120 100 60 170 70 S270 140 330 90 S420 40 460 60" />
          <path d="M0 170 C70 140 110 85 175 92 S265 160 335 112 S420 66 460 84" />
          <path d="M0 130 C50 100 95 38 165 48 S275 120 325 68 S420 14 460 36" />
        </g>
      </svg>
      <span className="nfx-top">
        <span><small>{p.k}</small><strong>{p.h}</strong></span>
        <img src="/images/pdp/gold-resin/pack-front.webp" alt="" />
      </span>
      <span className="nfx-rows">
        {p.rows.map(([a, b]) => <span key={a}><i>{a}</i><b>{b}</b></span>)}
      </span>
      <span className="nfx-note">{p.note}</span>
      <em>{p.cta} <Arrow size={12} /></em>
    </Link>
  );
}

function Bundles({ t, lang }) {
  const list = getDemoBundles(lang).filter((b) => b.savePct > 0).sort((a, b) => b.savePct - a.savePct).slice(0, 3);
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const id = setInterval(() => { if (!pause && !mq.matches) setI((x) => (x + 1) % list.length); }, 4000);
    return () => clearInterval(id);
  }, [pause, list.length]);
  const b = list[i] || list[0];
  if (!b) return null;
  return (
    <div className="nav-feature nfx nfx-c" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)} onFocus={() => setPause(true)} onBlur={() => setPause(false)}>
      <span className="nfx-chead"><small>{t.bund.k}</small><b>-{b.savePct}%</b></span>
      <Link href="/bundles/" className="nfx-clink">
        <span className="nfx-stage wide" key={b.handle}><img src={b.image} alt="" /></span>
        <span className="nfx-in" key={b.handle + 't'}>
          <strong>{b.name}</strong>
          <span>{b.tagline}</span>
          <span className="nfx-price"><b>{kr(b.amount, lang)}</b> <s>{kr(b.compareAt, lang)}</s></span>
        </span>
      </Link>
      <span className="nfx-cfoot">
        <Link href="/bundles/" className="nfx-go">{t.bund.cta} <Arrow size={12} /></Link>
        <span className="nfx-dots">
          {list.map((x, k) => (
            <button key={x.handle} type="button" aria-label={`${t.bund.show} ${x.name}`} aria-pressed={k === i} onClick={() => setI(k)}><i /></button>
          ))}
        </span>
      </span>
    </div>
  );
}

export default function NavFeature({ variant, hover }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  if (variant === 'b') return <Passport t={t} />;
  if (variant === 'c') return <Bundles t={t} lang={lang} />;
  return <Preview t={t} hover={hover} />;
}

// Small switcher shown only on this preview branch, so the three versions can be compared.
export function PanelSwitch({ variant }) {
  const go = (v) => { try { sessionStorage.setItem('hd_panel', v); } catch { /* ignore */ } window.location.search = `?panel=${v}`; };
  return (
    <div className="nfx-switch" role="group" aria-label="Menu panel version">
      <span>Menu panel</span>
      {['a', 'b', 'c'].map((v) => (
        <button key={v} type="button" aria-pressed={variant === v} onClick={() => go(v)}>{v.toUpperCase()}</button>
      ))}
    </div>
  );
}
