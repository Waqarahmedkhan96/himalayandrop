'use client';
// Right-hand card of the Science and Discover menus. It changes to match the link
// the visitor points at (short fade and lift); with nothing pointed at it shows the
// menu's usual card. One small gold line, a title, one short sentence and a visual.
import Link from './LLink';
import { useLang } from './LangProvider';

const ING = ['shilajit', 'citrulline', 'ginseng', 'zinc', 'selenium', 'seamoss', 'blackseed'];

const T = {
  en: {
    '/our-shilajit/': ['Our Shilajit', 'One origin', 'Skardu, above 5,000 m.'],
    '/process/': ['Our Process', 'Six patient steps', 'Up to 60 days in the sun.'],
    '/ingredients/': ['Our Ingredients', 'Seven, by design', 'Each one chosen with a reason.'],
    '/lab-results/': ['Lab results', 'Every batch tested', 'Independently, before it ships.'],
    '/how-to-use/': ['How to use', 'A small daily ritual', 'Ready in under a minute.'],
    '/faq/': ['FAQ', 'Questions, answered', 'Short, clear and honest.'],
    '/about/': ['About us', 'The people behind it', 'A Danish brand, rooted in Skardu.'],
    '/certificates/': ['Quality and Standards', 'Made to standards', 'We would trust ourselves.'],
    '/blog/': ['Journal', 'Stories from the mountain', 'Guides, research and rituals.'],
    '/reviews/': ['Reviews', 'Wall of Wellness', 'Real rituals, in their own words.'],
    '/distributors/': ['Distributors', 'Find us in 11 countries', 'Or bring us to your store.'],
    '/contact/': ['Contact', 'Write to us', 'We read every message.'],
    faq: ['How long does a jar last?', 'Is it lab tested?'],
  },
  da: {
    '/our-shilajit/': ['Vores shilajit', 'Én oprindelse', 'Skardu, over 5.000 m.'],
    '/process/': ['Vores proces', 'Seks tålmodige trin', 'Op til 60 dage i solen.'],
    '/ingredients/': ['Vores ingredienser', 'Syv, med vilje', 'Hver enkelt valgt med en grund.'],
    '/lab-results/': ['Laboratorieresultater', 'Hver batch testet', 'Uafhængigt, før den sendes.'],
    '/how-to-use/': ['Sådan bruger du det', 'Et lille dagligt ritual', 'Klar på under et minut.'],
    '/faq/': ['FAQ', 'Spørgsmål, besvaret', 'Kort, klart og ærligt.'],
    '/about/': ['Om os', 'Menneskene bag', 'Et dansk brand med rødder i Skardu.'],
    '/certificates/': ['Kvalitet og standarder', 'Lavet efter standarder', 'Vi selv ville stole på.'],
    '/blog/': ['Journal', 'Historier fra bjerget', 'Guides, forskning og ritualer.'],
    '/reviews/': ['Anmeldelser', 'Wall of Wellness', 'Ægte ritualer, med deres egne ord.'],
    '/distributors/': ['Forhandlere', 'Find os i 11 lande', 'Eller tag os ind i din butik.'],
    '/contact/': ['Kontakt', 'Skriv til os', 'Vi læser hver besked.'],
    faq: ['Hvor længe varer et glas?', 'Er det labtestet?'],
  },
};

function Visual({ k, t }) {
  switch (k) {
    case '/our-shilajit/':
      return (
        <span className="nfi-v nfi-origin">
          <img src="/images/stones/t1.webp" alt="" className="nfi-stone" />
          <img src="/images/pdp/gold-resin/pack-front.webp" alt="" className="nfi-jar" />
        </span>
      );
    case '/process/':
      return (
        <span className="nfi-v nfi-steps">
          <img src="/images/cut-resin-box.webp" alt="" />
          <span className="nfi-dots">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ animationDelay: `${i * 0.18}s` }} />)}</span>
        </span>
      );
    case '/ingredients/':
      return (
        <span className="nfi-v nfi-ring">
          <img src="/images/logo-mark.png" alt="" className="nfi-core" />
          {ING.map((n, i) => <img key={n} src={`/images/ingredients/real/${n}.webp`} alt="" style={{ '--a': `${(360 / ING.length) * i - 90}deg` }} />)}
        </span>
      );
    case '/lab-results/':
      return (
        <span className="nfi-v nfi-lab">
          <img src="/images/certs/lab-report-sample.webp" alt="" className="nfi-report" />
          <img src="/images/certs/lab-tested.webp" alt="" className="nfi-seal" />
        </span>
      );
    case '/how-to-use/':
      return <span className="nfi-v nfi-photo"><img src="/images/authentic/dissolve.webp" alt="" /></span>;
    case '/faq/':
      return (
        <span className="nfi-v nfi-faq">
          <svg viewBox="0 0 60 76" width="44" height="56" aria-hidden="true"><path d="M30 2C20 20 6 34 6 50a24 24 0 0 0 48 0C54 34 40 20 30 2Z" fill="#cca25e" /><text x="30" y="60" textAnchor="middle" fontSize="30" fontFamily="Georgia, serif" fill="#40010a">?</text></svg>
          <span className="nfi-chips">{t.faq.map((q) => <b key={q}>{q}</b>)}</span>
        </span>
      );
    case '/about/':
      return (
        <span className="nfi-v nfi-people">
          <span><img src="/images/about/waqar.webp" alt="" /><b>Waqar</b></span>
          <span><img src="/images/about/haroon-desk.webp" alt="" /><b>Haroon</b></span>
        </span>
      );
    case '/certificates/':
      return (
        <span className="nfi-v nfi-badges">
          {['gmp', 'iso9001', 'iso22000'].map((b) => <img key={b} src={`/images/certs/${b}.webp`} alt="" />)}
        </span>
      );
    case '/blog/':
      return <span className="nfi-v nfi-photo"><img src="/images/blog-gummies.webp" alt="" /></span>;
    case '/reviews/':
      return (
        <span className="nfi-v nfi-wall">
          {['/images/products/gold-resin/02.webp', '/images/products/gummies/02.webp', '/images/products/drops/02.webp'].map((s, i) => (
            <span key={s} className={`nfi-card c${i}`}><img src={s} alt="" /><i aria-hidden="true" /></span>
          ))}
        </span>
      );
    case '/distributors/':
      return <span className="nfi-v nfi-map"><img src="/images/world-dots.svg" alt="" /></span>;
    case '/contact/':
      return (
        <span className="nfi-v nfi-env">
          <svg viewBox="0 0 140 92" width="140" height="92" aria-hidden="true">
            <rect x="2" y="2" width="136" height="88" rx="8" fill="#f7f1e8" />
            <path d="M4 6 L70 54 L136 6" fill="none" stroke="#cca25e" strokeWidth="1.4" />
            <circle cx="70" cy="52" r="15" fill="#7a1424" />
          </svg>
          <img src="/images/logo-mark.png" alt="" className="nfi-seal-logo" />
        </span>
      );
    default:
      return null;
  }
}

export default function NavInfo({ group, hover }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const inGroup = group.items.some((it) => it.href === hover) && t[hover];
  if (!inGroup) {
    const f = group.feature;
    return (
      <Link href={f.href} className="nav-feature">
        <span className="nav-feature-img"><img src={f.img} alt="" loading="lazy" /></span>
        <strong>{f.title}</strong>
        <span>{f.text}</span>
      </Link>
    );
  }
  const [k, h, s] = t[hover];
  return (
    <Link href={hover} className="nav-feature nfi">
      <span className="nfi-stage" key={hover}><Visual k={hover} t={t} /></span>
      <span className="nfi-in" key={hover + 't'}>
        <small>{k}</small>
        <strong>{h}</strong>
        <span>{s}</span>
      </span>
    </Link>
  );
}
