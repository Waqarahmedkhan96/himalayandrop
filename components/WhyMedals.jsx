'use client';
// Home "Why Himalayan Drop", compact layout with heritage medallions. Styles: .why-medals in app/globals.css.
import { Fragment, useState } from 'react';
import LLink from './LLink';
import { useLang } from './LangProvider';
import { Arrow } from './Arrow';

const GOLD = '#eed9a6';
const SERIF = 'var(--display), serif';
const SANS = 'var(--sans), sans-serif';

const star = (x, y, r) => {
  let p = '';
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 ? r * 0.42 : r;
    p += `${k ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(2)} ${(y + rr * Math.sin(a)).toFixed(2)}`;
  }
  return `${p}Z`;
};
const BURST = (() => {
  let p = '';
  const n = 56;
  for (let k = 0; k < n * 2; k++) {
    const a = (k * Math.PI) / n;
    const r = k % 2 ? 55.6 : 58.6;
    p += `${k ? 'L' : 'M'}${(60 + r * Math.cos(a)).toFixed(2)} ${(60 + r * Math.sin(a)).toFixed(2)}`;
  }
  return `${p}Z`;
})();

// Engraved seal: scalloped gold edge, lettering round the rim, clean burgundy centre.
function Seal({ id, top, bottom, children }) {
  return (
    <svg className="md" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id={`sg${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf0c9" /><stop offset=".45" stopColor="#d9b46a" /><stop offset="1" stopColor="#8a6429" /></linearGradient>
        <linearGradient id={`sb${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eed9a6" /><stop offset="1" stopColor="#b88f4d" /></linearGradient>
        <radialGradient id={`sd${id}`} cx=".38" cy=".3" r=".95"><stop offset="0" stopColor="#7d1b2d" /><stop offset="1" stopColor="#2a0107" /></radialGradient>
        <path id={`ta${id}`} d="M19.5 60A40.5 40.5 0 0 1 100.5 60" />
        <path id={`tb${id}`} d="M12.5 60A47.5 47.5 0 0 0 107.5 60" />
      </defs>
      <path d={BURST} fill={`url(#sg${id})`} />
      <path d={BURST} fill="none" stroke="#6b4a1c" strokeWidth=".7" opacity=".55" />
      <circle cx="60" cy="60" r="50" fill={`url(#sb${id})`} stroke="#7a5420" strokeWidth=".8" />
      <circle cx="60" cy="60" r="36.5" fill="none" stroke="#7a5420" strokeWidth=".8" />
      <circle cx="60" cy="60" r="49" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth=".6" />
      <g style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 6.1, letterSpacing: '.17em', fill: '#3a0813' }}>
        <text textAnchor="middle"><textPath href={`#ta${id}`} startOffset="50%">{top}</textPath></text>
        <text textAnchor="middle"><textPath href={`#tb${id}`} startOffset="50%">{bottom}</textPath></text>
      </g>
      <path d={star(11.5, 60, 3.4)} fill="#3a0813" />
      <path d={star(108.5, 60, 3.4)} fill="#3a0813" />
      <circle cx="60" cy="60" r="35" fill={`url(#sd${id})`} />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#e2c487" strokeWidth=".8" opacity=".85" />
      <g fill="none" stroke={GOLD} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{children}</g>
    </svg>
  );
}
const T = ({ y, size, weight = 600, serif = true, ls = 0, children }) => (
  <text x="60" y={y} textAnchor="middle" fill={GOLD} stroke="none" style={{ fontFamily: serif ? SERIF : SANS, fontSize: size, fontWeight: serif ? weight : 700, letterSpacing: `${ls}em` }}>{children}</text>
);

const ICON = {
  days: () => (
    <Seal id="days" top="MONEY-BACK GUARANTEE" bottom="60 DAYS · REFUND">
      <path d="M32 76Q22 58 33 40M35 78Q26 58 37 38M38 79Q31 61 40 41" strokeWidth="1" /><path d="M88 76Q98 58 87 40M85 78Q94 58 83 38M82 79Q89 61 80 41" strokeWidth="1" />
      <T y="66" size={26}>60</T><T y="77" size={5.6} serif={false} ls={0.28}>DAYS</T>
    </Seal>
  ),
  gmp: () => (
    <Seal id="gmp" top="GOOD MANUFACTURING" bottom="PRACTICE · CERTIFIED">
      <T y="66" size={22} weight={700}>GMP</T><path d="M40 71h40" strokeWidth=".8" /><path d={star(60, 48, 3)} fill={GOLD} stroke="none" />
    </Seal>
  ),
  iso: (id, n, top) => (
    <Seal id={id} top={top} bottom="MANAGEMENT SYSTEM">
      <T y="52" size={7.5} serif={false} ls={0.3}>ISO</T><path d="M41 57h38" strokeWidth=".8" /><T y="75" size={n.length > 4 ? 19 : 23} weight={700}>{n}</T>
    </Seal>
  ),
  lab: () => (
    <Seal id="lab" top="INDEPENDENT LAB" bottom="TESTED · VERIFIED">
      <path d="M54 36h12M56 36v16L44 73a3.6 3.6 0 0 0 3.2 5.4h25.6A3.6 3.6 0 0 0 76 73L64 52V36" /><path d="M47.5 66h25" strokeWidth="1.2" />
      <path d="M50 70l3-1M54 72l3-1M58 70l3-1M62 72l3-1M66 70l3-1" strokeWidth=".8" /><path d="M52 55l5 4 9-9" strokeWidth="2.2" />
    </Seal>
  ),
  why: () => (
    <Seal id="why" top="AYURVEDIC TRADITION" bottom="3,000 YEARS">
      <path d="M32 78 51 48l9 12 11-22 17 40Z" /><path d="M56 50l5-9 6 11" strokeWidth="1.6" /><path d="M30 78h60" strokeWidth="1.2" />
      <path d="M60 30c-4 5-4 9 0 12 4-3 4-7 0-12Z" strokeWidth="1.2" />
    </Seal>
  ),
  pick: () => (
    <Seal id="pick" top="FOUR FORMS" bottom="TWO ORIGINS">
      <rect x="39" y="44" width="18" height="14" rx="3" /><circle cx="73" cy="51" r="7" /><rect x="39" y="64" width="18" height="14" rx="7" /><path d="M73 62c-5 6-5 10 0 13 5-3 5-7 0-13Z" />
    </Seal>
  ),
  dk: () => (
    <Seal id="dk" top="FORMULATED IN DENMARK" bottom="A DANISH BRAND">
      <clipPath id="fcdk"><rect x="36" y="46" width="48" height="32" rx="1.5" /></clipPath>
      <g clipPath="url(#fcdk)" stroke="none"><rect x="36" y="46" width="48" height="32" fill="#c8102e" /><rect x="50" y="46" width="8.5" height="32" fill="#fff" /><rect x="36" y="58" width="48" height="8.5" fill="#fff" /></g>
      <rect x="36" y="46" width="48" height="32" rx="1.5" strokeWidth="1.2" /><path d={star(60, 39, 3.2)} fill={GOLD} stroke="none" />
    </Seal>
  ),
  mt: () => (
    <Seal id="mt" top="HAND-HARVESTED" bottom="5,000 M · SKARDU">
      <path d="M32 78 51 48l9 12 11-22 17 40Z" /><path d="M43 62l8-11M40 68l11-15M46 71l14-18M54 74l12-16M62 76l12-18M70 77l9-14" strokeWidth=".8" /><path d="M56 50l5-9 6 11" strokeWidth="1.6" />
      <circle cx="82" cy="40" r="4" /><path d="M82 32v-2M82 50v2M90 40h2M72 40h-2M88 34l1.5-1.5M76 34l-1.5-1.5" strokeWidth=".9" /><path d="M30 78h60" strokeWidth="1.2" />
    </Seal>
  ),
};

const COPY = {
  en: {
    eyebrow: 'Why Himalayan Drop', h: 'Trust, ', em: 'layer by layer.',
    sub: 'What sets us apart, which product fits you, and the proof behind every jar.',
    rows: [
      { k: 'Why us', t: 'What makes Himalayan Drop different?', n: 'Why', p: 'Most shilajit brands sell one resin and leave the rest to you. We offer four forms from two high-altitude origins, shaped by a team of specialists in Ayurvedic and South Asian traditional medicine, a practice followed for over 3,000 years. The same careful process sits behind every product.', m: 'Explore our shilajit' },
      { k: 'Your pick', t: 'Which product should I choose?', n: 'Choose', p: 'Choose the form that fits your day. Resin is the traditional form, drops and gummies are easy to take, and capsules go anywhere. Himalayan Shilajit and Skardu Shilajit differ by origin and altitude. Every form follows the same formulation and the same testing.', m: 'Shop all products' },
      { k: 'The standard', t: 'Quality standards', n: 'GMP', p: 'Produced under GMP and ISO food-safety standards (ISO 22000 and ISO 9001). The certificates are on our Quality and Standards page for anyone to read.', m: 'See our standards' },
      { k: 'The proof', t: 'Independent lab testing', n: 'Lab', p: 'Each product is tested by an independent laboratory for heavy metals. The results are published on our lab results page.', m: 'Read the lab results' },
      { k: 'The promise', t: 'Up to 60 days guarantee', n: '60', p: 'Try it for up to 60 days, depending on the product. If it is not for you, send it back and we refund you.', m: 'How the guarantee works' },
    ],
  },
  da: {
    eyebrow: 'Hvorfor Himalayan Drop', h: 'Tillid, ', em: 'lag for lag.',
    sub: 'Hvad der gør os anderledes, hvilket produkt der passer dig, og beviset bag hver krukke.',
    rows: [
      { k: 'Hvorfor os', t: 'Hvad gør Himalayan Drop anderledes?', n: 'Hvorfor', p: 'De fleste shilajit-mærker sælger én harpiks og overlader resten til dig. Vi tilbyder fire former fra to oprindelser i stor højde, udviklet af et team af specialister i ayurvedisk og sydasiatisk traditionel medicin, en praksis der har været fulgt i over 3.000 år. Den samme omhyggelige proces ligger bag alle produkter.', m: 'Udforsk vores shilajit' },
      { k: 'Dit valg', t: 'Hvilket produkt skal jeg vælge?', n: 'Vælg', p: 'Vælg den form, der passer til din hverdag. Harpiks er den traditionelle form, dråber og vingummi er lette at tage, og kapsler kan tages med overalt. Himalaya-shilajit og Skardu-shilajit adskiller sig på oprindelse og højde. Alle former følger samme formulering og samme test.', m: 'Se alle produkter' },
      { k: 'Standarden', t: 'Kvalitetsstandarder', n: 'GMP', p: 'Produceret efter GMP og ISO-fødevaresikkerhedsstandarder (ISO 22000 og ISO 9001). Certifikaterne ligger på vores side om kvalitet og standarder, så alle kan læse dem.', m: 'Se vores standarder' },
      { k: 'Beviset', t: 'Uafhængig labtest', n: 'Lab', p: 'Hvert produkt testes af et uafhængigt laboratorium for tungmetaller. Resultaterne er offentliggjort på vores side med laboratorieresultater.', m: 'Læs laboratorieresultaterne' },
      { k: 'Løftet', t: 'Op til 60 dages garanti', n: '60', p: 'Prøv det i op til 60 dage, afhængigt af produktet. Passer det ikke til dig, sender du det tilbage, og vi refunderer dig.', m: 'Sådan virker garantien' },
    ],
  },
};
const META = [
  { href: '/our-shilajit/', icon: () => ICON.why() },
  { href: '/shop/', icon: () => ICON.pick() },
  { href: '/certificates/', multi: true, icon: () => [ICON.gmp(), ICON.iso('i22', '22000', 'FOOD SAFETY'), ICON.iso('i90', '9001', 'QUALITY')] },
  { href: '/lab-results/', icon: () => ICON.lab() },
  { href: '/policies/refund-policy/', icon: () => ICON.days() },
];
const L = COPY.en.rows;

// seeded wave so the strata edges are identical on every load (no hydration mismatch)
let seed = 11;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const WAVES = L.map(() => Array.from({ length: 17 }, (_, i) => [(i / 16) * 100, 2 + rnd() * 9]));

export default function WhyMedals() {
  const [open, setOpen] = useState(-1);
  const lang = useLang();
  const C = COPY[lang] || COPY.en;
  const rows = C.rows.map((r, i) => ({ ...r, ...META[i] }));
  return (
    <section className="why-medals">
      <div className="wrap">
        <div className="head">
          <div><span className="eyebrow">{C.eyebrow}</span><h2>{C.h}<em>{C.em}</em></h2></div>
          <p className="sub">{C.sub}</p>
        </div>
        <div className="stack">
          {rows.map((c, i) => {
            const w = WAVES[i];
            const clip = i ? `polygon(${w.map((p) => `${p[0]}% ${p[1]}px`).join(',')},100% 100%,0 100%)` : 'none';
            const isOpen = open === i;
            return (
              <div key={c.k} className={`slab${isOpen ? ' open' : ''}`} style={{ '--z': i + 1 }}>
                <div className={`rock l${i + 1} ${i >= 2 ? 'dk' : 'light'}`} style={{ '--clip': clip, '--pt': `${i ? 12 : 6}px` }}>
                  {i > 0 && (
                    <svg className="edge" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><polyline points={w.map((p) => `${p[0]},${p[1]}`).join(' ')} /></svg>
                  )}
                  <button type="button" className="row" id={`wm-h${i}`} aria-expanded={isOpen} aria-controls={`wm-p${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="num">{c.n}</span>
                    <span className="lab"><small>{c.k}</small><b>{c.t}</b></span>
                    {c.multi ? <span className="mds">{c.icon().map((el, j) => <Fragment key={j}>{el}</Fragment>)}</span> : c.icon()}
                    <span className="plus" aria-hidden="true" />
                  </button>
                  <div className="body" id={`wm-p${i}`} role="region" aria-labelledby={`wm-h${i}`}>
                    <div className="inner">
                      <div className="txt">
                        <p>{c.p}</p>
                        <LLink className="more" href={c.href}>{c.m}&nbsp;<Arrow size={13} /></LLink>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
