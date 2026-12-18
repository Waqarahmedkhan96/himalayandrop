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
    how: ['Scoop', 'Dissolve', 'Daily'],
    faqs: ['Product', 'Quality', 'Delivery'],
    sample: 'Sample',
    talk: [['Sofie L.', 'Five quiet minutes a day.'], ['Amir K.', 'Love the batch number.']],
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
    how: ['Tag', 'Opløs', 'Dagligt'],
    faqs: ['Produkt', 'Kvalitet', 'Levering'],
    sample: 'Eksempel',
    talk: [['Sofie L.', 'Fem rolige minutter.'], ['Amir K.', 'Godt med batchnummer.']],
  },
};

const Ring = ({ children, label }) => (
  <span className="nfi-ic">
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" fill="url(#nfiFill)" stroke="url(#nfiGold)" strokeWidth="1.3" />
      {children}
    </svg>
    <b>{label}</b>
  </span>
);

// Shared gold gradient for the menu icons, drawn once.
const GoldDefs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <linearGradient id="nfiGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3dca4" /><stop offset=".55" stopColor="#cca25e" /><stop offset="1" stopColor="#9c7434" /></linearGradient>
      <radialGradient id="nfiFill" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#6e1020" /><stop offset="1" stopColor="#2c0007" /></radialGradient>
      <radialGradient id="nfiResin" cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#5a3420" /><stop offset="1" stopColor="#1a0a05" /></radialGradient>
    </defs>
  </svg>
);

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
      return (
        <span className="nfi-v nfi-icons">
          <GoldDefs />
          <Ring label={t.how[0]}>
            <path d="M12 30 C12 25 17 22 22 23 C26 24 27 28 25 31 C22 35 14 35 12 30Z" fill="none" stroke="url(#nfiGold)" strokeWidth="1.4" />
            <path d="M25 27 L37 17" stroke="url(#nfiGold)" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M14 28 C15 25 19 24 22 25.5 C21 28 17 29.5 14 28Z" fill="url(#nfiResin)" />
          </Ring>
          <Ring label={t.how[1]}>
            <path d="M16 19 L18 35 C18.3 36.6 19.4 37.5 21 37.5 L27 37.5 C28.6 37.5 29.7 36.6 30 35 L32 19Z" fill="none" stroke="url(#nfiGold)" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M17.6 27 L30.4 27 L29.4 35 C29.2 36 28.4 36.6 27.4 36.6 L20.6 36.6 C19.6 36.6 18.8 36 18.6 35Z" fill="#b5762f" opacity=".85" />
            <path d="M27 31 L33 11" stroke="url(#nfiGold)" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M13 23 C18 20.5 30 20.5 35 23" fill="none" stroke="url(#nfiGold)" strokeWidth=".9" strokeDasharray="2 2" />
          </Ring>
          <Ring label={t.how[2]}>
            <rect x="13" y="15" width="22" height="20" rx="3" fill="none" stroke="url(#nfiGold)" strokeWidth="1.4" />
            <path d="M13 20.5 H35 M18 12.5 V17 M30 12.5 V17" stroke="url(#nfiGold)" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M19 27.5 L22.5 31 L29.5 24" fill="none" stroke="url(#nfiGold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </Ring>
        </span>
      );
    case '/faq/':
      return (
        <span className="nfi-v nfi-icons nfi-faqset">
          <GoldDefs />
          <svg className="nfi-bubbles" viewBox="0 0 56 30" aria-hidden="true">
            <path d="M4 4 H30 a3 3 0 0 1 3 3 V17 a3 3 0 0 1 -3 3 H14 L8 25 V20 H4 a3 3 0 0 1 -3 -3 V7 a3 3 0 0 1 3 -3Z" fill="none" stroke="url(#nfiGold)" strokeWidth="1.3" />
            <text x="17" y="16.5" textAnchor="middle" fontSize="12" fontFamily="Georgia, serif" fill="#e2c487">?</text>
            <path d="M38 10 H52 a3 3 0 0 1 3 3 V20 a3 3 0 0 1 -3 3 H50 V27 L45 23 H38 a3 3 0 0 1 -3 -3" fill="none" stroke="url(#nfiGold)" strokeWidth="1.3" />
            <circle cx="42" cy="16.5" r="1.1" fill="#e2c487" /><circle cx="46" cy="16.5" r="1.1" fill="#e2c487" /><circle cx="50" cy="16.5" r="1.1" fill="#e2c487" />
          </svg>
          <span className="nfi-row">
            <Ring label={t.faqs[0]}>
              <path d="M24 17 C20 14.5 15.5 14.5 12 15.5 V33 C15.5 32 20 32 24 34.5 C28 32 32.5 32 36 33 V15.5 C32.5 14.5 28 14.5 24 17Z M24 17 V34.5" fill="none" stroke="url(#nfiGold)" strokeWidth="1.4" strokeLinejoin="round" />
            </Ring>
            <Ring label={t.faqs[1]}>
              <path d="M24 12 L34 16 V23.5 C34 29.5 29.8 34 24 36 C18.2 34 14 29.5 14 23.5 V16Z" fill="none" stroke="url(#nfiGold)" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M19.5 24 L22.8 27.3 L28.8 21" fill="none" stroke="url(#nfiGold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </Ring>
            <Ring label={t.faqs[2]}>
              <path d="M24 13 L35 18.5 V30.5 L24 36 L13 30.5 V18.5Z M13 18.5 L24 24 L35 18.5 M24 24 V36 M18.5 15.7 L29.5 21.2" fill="none" stroke="url(#nfiGold)" strokeWidth="1.3" strokeLinejoin="round" />
            </Ring>
          </span>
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
      return <span className="nfi-v nfi-photo nfi-journal"><img src="/images/nav/journal-peaks.webp" alt="" /></span>;
    case '/reviews/':
      return (
        <span className="nfi-v nfi-talk">
          {t.talk.map(([n, line], i) => (
            <span key={n} className={`nfi-msg m${i}`}>
              <i className="nfi-av" aria-hidden="true">{n[0]}</i>
              <span className="nfi-bub"><b>{n}</b><span>{line}</span></span>
            </span>
          ))}
          <em className="nfi-sample">{t.sample}</em>
        </span>
      );
    case '/distributors/':
      return <span className="nfi-v nfi-map"><img src="/images/world-dots.svg" alt="" /></span>;
    case '/contact/':
      return (
        <span className="nfi-v nfi-photo nfi-letter">
          <img src="/images/nav/contact-envelope.webp" alt="" />
          <span className="nfi-ways" aria-hidden="true">
            <i className="w-dark">
              <svg viewBox="0 0 24 24"><path d="M7.2 3.5 9.6 3c.5-.1 1 .2 1.2.7l1.1 2.9c.2.5 0 1-.4 1.3L10 9c.9 2 2.6 3.7 4.6 4.6l1.1-1.5c.3-.4.8-.6 1.3-.4l2.9 1.1c.5.2.8.7.7 1.2l-.5 2.4c-.1.6-.6 1-1.2 1C11.6 17.4 6.6 12.4 6.2 4.7c0-.6.4-1.1 1-1.2Z" /></svg>
            </i>
            <i className="w-light">
              <svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2" fill="none" strokeWidth="1.6" /><path d="M4 7l8 6 8-6" fill="none" strokeWidth="1.6" strokeLinejoin="round" /></svg>
            </i>
            <i className="w-dark">
              <svg viewBox="0 0 24 24"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.6 20.4l4.2-1.1A8.5 8.5 0 1 0 12 3.5Z" fill="none" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9.3 8.2c.3-.1.6 0 .7.3l.6 1.4c.1.3 0 .5-.2.7l-.4.5c.6 1.1 1.5 2 2.6 2.6l.5-.4c.2-.2.5-.2.7-.1l1.4.6c.3.1.4.4.3.7l-.2.8c-.1.4-.5.6-.9.6-3 0-5.8-2.8-5.8-5.8 0-.4.3-.8.7-.9Z" /></svg>
            </i>
          </span>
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
