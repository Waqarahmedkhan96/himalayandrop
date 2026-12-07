'use client';
// Thin bar above the floating header: free delivery, the 33% offer, the 60-day guarantee.
// The header sits below it at the top of the page and slides up to its normal place as you scroll
// (the scroll position is passed to the CSS in --sy; see .header in app/globals.css).
import { useEffect, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';

const T = {
  en: [['Free delivery', 'nationwide on orders over 499 kr'], ['33% off', 'the entire collection until 31 December'], ['60-day', 'money-back guarantee']],
  da: [['Gratis levering', 'i hele Danmark ved køb over 499 kr.'], ['33% rabat', 'på hele kollektionen til og med 31. december'], ['60 dages', 'pengene-tilbage-garanti']],
  de: [['Kostenlose Lieferung', 'landesweit ab 499 kr Bestellwert'], ['33 % Rabatt', 'auf die gesamte Kollektion bis 31. Dezember'], ['60 Tage', 'Geld-zurück-Garantie']],
  fr: [['Livraison offerte', 'dans tout le pays dès 499 kr d’achat'], ['-33 %', 'sur toute la collection jusqu’au 31 décembre'], ['60 jours', 'satisfait ou remboursé']],
  es: [['Envío gratis', 'en todo el país en pedidos desde 499 kr'], ['33 % de descuento', 'en toda la colección hasta el 31 de diciembre'], ['60 días', 'garantía de devolución']],
  ar: [['توصيل مجاني', 'للطلبات التي تزيد عن 499 كرونة'], ['خصم 33%', 'على المجموعة كاملة حتى 31 ديسمبر'], ['60 يومًا', 'ضمان استرداد الأموال']],
};
const HREF = ['/policies/shipping-policy/', '/shop/', '/policies/refund-policy/'];
const ICON = [
  <path key="a" d="M3 6h11v10H3zM14 9h4l3 3v4h-7M7 18h.01M17 18h.01" />,
  <g key="b"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><path d="M7.5 7.5h.01" /></g>,
  <g key="c"><path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6Z" /><path d="m9 12 2 2 4-4" /></g>,
];

export default function AnnouncementBar() {
  const lang = useLang();
  const items = T[lang] || T.en;
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [paused, setPaused] = useState(false);
  // The three messages share one line and take turns, sliding up (paused while hovered or focused).
  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setCur((c) => { setPrev(c); return (c + 1) % items.length; }), 4200);
    return () => clearInterval(id);
  }, [items.length, paused]);
  // No countdown: the bar is one row (see :root[data-cd='off'] in app/announce.css).
  useEffect(() => { document.documentElement.setAttribute('data-cd', 'off'); }, []);
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const set = () => { raf = 0; root.style.setProperty('--sy', `${Math.round(window.scrollY)}px`); };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="abar">
      <ul onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        {items.map(([b, r], i) => (
          <li key={i} className={i === cur ? 'is-cur' : i === prev ? 'is-prev' : undefined} aria-hidden={i === cur ? undefined : 'true'}>
            <Link href={HREF[i]} tabIndex={i === cur ? undefined : -1}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICON[i]}</svg>
              <span><strong>{b}</strong> {r}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
