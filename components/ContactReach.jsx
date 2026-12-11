'use client';
// Contact page: the other ways to reach us (beside the form) and quick answers (below it).
import { useState } from 'react';
import LLink from './LLink';
import { useLang } from './LangProvider';
import { SOCIAL, SUPPORT } from '@/lib/site';

const T = {
  en: {
    other: 'Other ways to reach us',
    email: 'Email', copy: 'Copy', copied: 'Copied',
    wa: 'WhatsApp', waText: 'Chat with our team', open: 'Open chat',
    hours: 'Hours', hoursText: 'Monday to Friday', hoursTime: '9:00–17:00 CET',
    social: 'Message us on social media', socialText: 'You can also write to us on Instagram, Facebook or TikTok.',
    qEyebrow: 'Quick answers', qTitle: 'Your answer might already be here.', qAll: 'All questions & answers', more: 'Read more',
    q: [
      ['box', 'Where is my order?', 'We email you the tracking number as soon as your order ships.', '/policies/shipping-policy/'],
      ['shield', '60-day money-back guarantee', 'How it works and how fast refunds arrive.', '/policies/refund-policy/'],
      ['drop', 'How to use', 'Daily amount and storage for every product.', '/how-to-use/'],
      ['flask', 'Lab tests & certificates', 'GMP, ISO 22000 and ISO 9001, and a lab report for every batch.', '/lab-results/'],
    ],
  },
  da: {
    other: 'Andre måder at kontakte os på',
    email: 'E-mail', copy: 'Kopiér', copied: 'Kopieret',
    wa: 'WhatsApp', waText: 'Skriv med vores team', open: 'Åbn chat',
    hours: 'Åbningstider', hoursText: 'Mandag til fredag', hoursTime: '9.00–17.00',
    social: 'Skriv til os på sociale medier', socialText: 'Du kan også skrive til os på Instagram, Facebook eller TikTok.',
    qEyebrow: 'Hurtige svar', qTitle: 'Måske står dit svar allerede her.', qAll: 'Alle spørgsmål og svar', more: 'Læs mere',
    q: [
      ['box', 'Hvor er min ordre?', 'Vi sender dig sporingsnummeret på e-mail, så snart din ordre er afsendt.', '/policies/shipping-policy/'],
      ['shield', '60 dages penge-tilbage-garanti', 'Sådan virker den, og hvornår du får pengene.', '/policies/refund-policy/'],
      ['drop', 'Sådan bruger du det', 'Daglig mængde og opbevaring for hvert produkt.', '/how-to-use/'],
      ['flask', 'Laboratorietests og certifikater', 'GMP, ISO 22000 og ISO 9001, og en laboratorierapport for hver batch.', '/lab-results/'],
    ],
  },
};

const ICON = {
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  chat: 'M4 5h16v11H9l-5 4zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  box: 'M12 3 4 7v10l8 4 8-4V7zM4 7l8 4 8-4M12 11v10',
  shield: 'M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6zM9 12l2 2 4-4',
  drop: 'M12 3c3.5 4.2 6 7.4 6 10.5a6 6 0 0 1-12 0C6 10.4 8.5 7.2 12 3z',
  flask: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9',
};
const Ic = ({ name, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICON[name]} /></svg>
);

const BRAND = {
  instagram: [<rect key="r" x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />, <circle key="c" cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />, <circle key="d" cx="17.3" cy="6.7" r="1.1" fill="currentColor" />],
  facebook: [<path key="p" fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21Z" />],
  tiktok: [<path key="p" fill="currentColor" d="M16.6 3c.3 2.3 1.6 3.8 3.9 4v2.6a6.8 6.8 0 0 1-3.8-1.2v5.9c0 3.6-2.6 6.2-6.1 6.2a6 6 0 0 1-6.1-6c0-3.6 3-6.3 6.8-5.9v2.8c-1.9-.3-3.9.8-3.9 3.1 0 1.8 1.4 3.1 3.1 3.1 1.9 0 3.2-1.3 3.2-3.6V3Z" />],
  whatsapp: [<path key="p" fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.2 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.3-.4Z" />],
};

export function ReachAside() {
  const t = T[useLang()] || T.en;
  const [copied, setCopied] = useState(false);
  const copy = () => {
    try {
      navigator.clipboard.writeText(SUPPORT.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
    } catch (e) { /* clipboard not available */ }
  };
  return (
    <aside className="contact-aside ctr-aside" data-reveal="stagger">
      <div className="ctr-card">
        <h2>{t.other}</h2>
        <div className="ctr-row">
          <span className="ctr-ic"><Ic name="mail" /></span>
          <div className="ctr-txt"><span className="ctr-lab">{t.email}</span><a className="ctr-val" href={`mailto:${SUPPORT.email}`}>{SUPPORT.email}</a></div>
          <button type="button" className="ctr-btn" onClick={copy}><Ic name="copy" size={16} />{copied ? t.copied : t.copy}</button>
        </div>
        <div className="ctr-row">
          <span className="ctr-ic"><Ic name="chat" /></span>
          <div className="ctr-txt"><span className="ctr-lab">{t.wa}</span><span className="ctr-val">{t.waText}</span></div>
          <a className="ctr-btn" href={SUPPORT.whatsapp} target="_blank" rel="noopener noreferrer"><Ic name="arrow" size={16} />{t.open}</a>
        </div>
        <div className="ctr-row">
          <span className="ctr-ic"><Ic name="clock" /></span>
          <div className="ctr-txt"><span className="ctr-lab">{t.hours}</span><span className="ctr-val">{t.hoursText}</span><span className="ctr-sub">{t.hoursTime}</span></div>
        </div>
      </div>
      <div className="ctr-card ctr-social">
        <h3>{t.social}</h3>
        <p>{t.socialText}</p>
        <div className="ctr-icons">
          {SOCIAL.map((x) => (
            <a key={x.key} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{BRAND[x.key]}</svg>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}

export function QuickAnswers() {
  const t = T[useLang()] || T.en;
  return (
    <section className="section ctr-quick">
      <div className="container">
        <div className="ctr-qhead">
          <div>
            <span className="eyebrow">{t.qEyebrow}</span>
            <h2>{t.qTitle}</h2>
          </div>
          <LLink className="btn gold" href="/faq/">{t.qAll} <Ic name="arrow" size={16} /></LLink>
        </div>
        <div className="ctr-qgrid">
          {t.q.map(([ic, h, p, href]) => (
            <LLink className="ctr-q" href={href} key={h}>
              <span className="ctr-ic"><Ic name={ic} /></span>
              <h3>{h}</h3>
              <p>{p}</p>
              <span className="ctr-more">{t.more} <Ic name="arrow" size={15} /></span>
            </LLink>
          ))}
        </div>
      </div>
    </section>
  );
}
