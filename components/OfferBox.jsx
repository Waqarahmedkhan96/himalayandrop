'use client';
// Purchase box for products with a single-jar offer (set in lib/subscription.js → OFFERS).
//   1. Select Quantity: one card, the jar with its size and how long it lasts.
//   2. Purchase Options: Subscribe & Save (first-order and repeat discount) or One-Time Purchase.
// One-Time Purchase is selected by default: under EU/Danish consumer rules a
// subscription must be an active choice. Subscribe & Save can only be chosen
// once Shopify has a subscription plan for the product (a subscription app);
// until then it shows as "Coming soon".
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCart } from '@/lib/cart';
import { formatMoney } from '@/lib/shopify';
import { useLang } from './LangProvider';

const T = {
  en: {
    qty: 'Select Quantity', jar: '1 Jar', supply: '{s} · {d}-day supply',
    type: 'Purchase Options',
    sub: 'Subscribe & Save', save: 'Save {pct}%', ships: 'Ships every {d} days', perServing: '{p} / serving', firstOrder: 'first order',
    perks: [
      '{first}% off your first order',
      '{next}% off every order after that',
      'Free delivery on every order',
      'A reminder 3 days before each shipment',
      'Pause, skip or cancel anytime',
    ],
    soon: 'Coming soon',
    once: 'One-Time Purchase',
    add: 'Add to cart', subAdd: 'Subscribe',
    terms: 'Your first order is {a}. After that, {b} every {d} days until you cancel. Pause, skip or cancel anytime in your account.',
    addShort: 'Add',
  },
  da: {
    qty: 'Vælg mængde', jar: '1 krukke', supply: '{s} · rækker {d} dage',
    type: 'Købsmuligheder',
    sub: 'Abonnér & Spar', save: 'Spar {pct} %', ships: 'Sendes hver {d}. dag', perServing: '{p} / portion', firstOrder: 'første ordre',
    perks: [
      '{first} % rabat på din første ordre',
      '{next} % rabat på alle ordrer derefter',
      'Altid fri levering',
      'En påmindelse 3 dage før hver forsendelse',
      'Sæt på pause, spring over eller opsig når som helst',
    ],
    soon: 'Kommer snart',
    once: 'Engangskøb',
    add: 'Læg i kurv', subAdd: 'Abonnér',
    terms: 'Din første ordre koster {a}. Derefter {b} hver {d}. dag, indtil du opsiger. Sæt på pause, spring over eller opsig når som helst på din konto.',
    addShort: 'Tilføj',
  },
};

const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
const round2 = (n) => Math.round(n * 100) / 100;
const JARS = { 'shilajit-gold-resin': '/images/jar-gold.webp', 'shilajit-silver-resin': '/images/jar-silver.webp' };

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

// Phone-only bar at the bottom while the real button is off screen.
function StickyBar({ line, price, label, onAdd, busy }) {
  const [show, setShow] = useState(false);
  const [host, setHost] = useState(null);
  useEffect(() => setHost(document.body), []);
  useEffect(() => {
    const cta = document.querySelector('.bx-cta');
    const foot = document.querySelector('footer');
    if (!cta) return;
    let ctaIn = false;
    let atFoot = false;
    const update = () => setShow(!ctaIn && !atFoot);
    const a = new IntersectionObserver(([e]) => { ctaIn = e.isIntersecting; update(); });
    a.observe(cta);
    const b = foot && new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; update(); });
    if (foot) b.observe(foot);
    return () => { a.disconnect(); b?.disconnect(); };
  }, []);
  useEffect(() => { document.body.classList.toggle('sbar-on', show); return () => document.body.classList.remove('sbar-on'); }, [show]);
  if (!host) return null;
  return createPortal(
    <div className={`bx-sbar ob-sbar${show ? ' on' : ''}`} aria-hidden={!show} inert={!show}>
      <button type="button" className="bx-sbar-pick" onClick={() => document.querySelector('.ob')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
        <span className="bx-sbar-txt"><strong>{line}</strong><small>{price}</small></span>
      </button>
      <button type="button" className="bx-sbar-add" onClick={onAdd} disabled={busy}>{label}</button>
    </div>,
    host,
  );
}

export default function OfferBox({ product, offer }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const { addItem, busy } = useCart();
  const plan = (product.plans || []).find((p) => p.id) || null;
  const canSub = !!plan;
  const [mode, setMode] = useState(product.requiresPlan && canSub ? 'sub' : 'once');
  const box = useRef(null);

  const base = product.amount;
  if (base == null) return null;
  const cur = product.currency || 'DKK';
  const money = (n) => formatMoney(round2(n), cur);
  const first = base * (1 - offer.firstPct / 100);
  const next = base * (1 - offer.nextPct / 100);
  const days = offer.days;
  const total = mode === 'sub' ? first : base;
  const img = JARS[product.handle] || product.image;

  const add = () => addItem(product.variantId, 1, mode === 'sub' ? plan?.id || null : null);
  const jarLine = `${t.jar} · ${fill(t.supply, { s: offer.size, d: days })}`;

  return (
    <div className="bx ob" data-mode={mode} ref={box}>
      <StickyBar line={jarLine} price={money(total)} label={t.addShort} onAdd={add} busy={busy} />

      <p className="bx-label" id="ob-qty">{t.qty}</p>
      <div className="ob-qty" role="radiogroup" aria-labelledby="ob-qty">
        <div className="ob-jar" role="radio" aria-checked="true">
          {img && <span className="ob-jar-img" aria-hidden="true"><img src={img} alt="" loading="lazy" decoding="async" /></span>}
          <span className="ob-jar-txt">
            <strong>{t.jar}</strong>
            <span>{fill(t.supply, { s: offer.size, d: days })}</span>
          </span>
          <span className="bx-radio" aria-hidden="true" />
        </div>
      </div>

      <p className="bx-label" id="ob-type">{t.type}</p>
      <div className="ob-opts" role="radiogroup" aria-labelledby="ob-type">
        <div className={`ob-opt ob-sub${mode === 'sub' ? ' is-on' : ''}${canSub ? '' : ' is-soon'}`}>
          <span className="ob-flag">{canSub ? fill(t.save, { pct: offer.firstPct }) : t.soon}</span>
          <button type="button" role="radio" aria-checked={mode === 'sub'} aria-disabled={!canSub} className="ob-head" onClick={() => canSub && setMode('sub')}>
            <span className="bx-radio" aria-hidden="true" />
            <span className="ob-name">
              <strong>{t.sub}</strong>
              <span className="ob-pill">{fill(t.save, { pct: offer.firstPct })}</span>
            </span>
            <span className="ob-price">
              <strong>{money(first)}</strong>
              <s>{money(base)}</s>
            </span>
          </button>
          <div className="ob-meta">
            <span>{fill(t.ships, { d: days })}</span>
            <b>{fill(t.perServing, { p: money(first / offer.servings) })}</b>
          </div>
          <ul className="ob-perks">
            {t.perks.map((x) => <li key={x}><Check />{fill(x, { first: offer.firstPct, next: offer.nextPct })}</li>)}
          </ul>
        </div>

        {product.requiresPlan ? null : (
          <div className={`ob-opt ob-once${mode === 'once' ? ' is-on' : ''}`}>
            <button type="button" role="radio" aria-checked={mode === 'once'} className="ob-head" onClick={() => setMode('once')}>
              <span className="bx-radio" aria-hidden="true" />
              <span className="ob-name"><strong>{t.once}</strong></span>
            </button>
          </div>
        )}
      </div>

      <button className="btn block bx-cta" onClick={add} disabled={busy}>
        <span>{mode === 'sub' ? t.subAdd : t.add}</span>
        <span className="bx-cta-dot" aria-hidden="true">·</span>
        <span className="bx-cta-price">{money(total)}</span>
      </button>
      {mode === 'sub' && <p className="bx-terms ob-terms">{fill(t.terms, { a: money(first), b: money(next), d: days })}</p>}
    </div>
  );
}
