'use client';
// Purchase box for products with a Subscribe & Save offer (set in lib/subscription.js → OFFERS).
//   1. Select Quantity: 1, 2 or 3 jars with size, supply and the multi-buy saving (no prices here).
//   2. Purchase Options: Subscribe & Save (first-order and repeat discount) or One-Time Purchase,
//      both priced for the chosen quantity. A subscription ships once the jars run out
//      (days per jar × jars).
// One-Time Purchase is selected by default: under EU/Danish consumer rules a
// subscription must be an active choice. Subscribe & Save can only be chosen
// once Shopify has a subscription plan for the product (a subscription app);
// until then it shows as "Coming soon".
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCart } from '@/lib/cart';
import { formatMoney } from '@/lib/shopify';
import { TIERS, FREE_SHIP, guaranteeDays } from '@/lib/subscription';
import { useLang } from './LangProvider';

const T = {
  en: {
    qty: 'Select Quantity', units: { jar: ['Jar', 'Jars'], tin: ['Tin', 'Tins'], bottle: ['Bottle', 'Bottles'] }, supply: '{d} servings', tierSave: 'Save {pct}%',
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
    trust: { back: '{d}-Day Money Back', shipSub: 'Free Shipping', shipOnce: 'Free delivery over {kr}\u00a0kr', cancel: 'Cancel Anytime' },
  },
  da: {
    qty: 'Vælg mængde', units: { jar: ['krukke', 'krukker'], tin: ['dåse', 'dåser'], bottle: ['flaske', 'flasker'] }, supply: '{d} portioner', tierSave: 'Spar {pct} %',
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
    trust: { back: '{d} dages pengene tilbage', shipSub: 'Fri fragt', shipOnce: 'Fri levering over {kr}\u00a0kr.', cancel: 'Opsig når som helst' },
  },
};

const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
const round2 = (n) => Math.round(n * 100) / 100;
const grams = (size, n) => { const m = String(size).match(/^([\d.,]+)\s*(.*)$/); return m ? `${Number(m[1].replace(',', '.')) * n} ${m[2]}`.trim() : size; };
// 1, 2 or 3 copies of the jar, overlapping like jars on a shelf (styles shared with PurchaseBox).
function Packs({ src, n, wide }) {
  return (
    <span className={`bx-packs n${n}${wide ? ' is-wide' : ''}`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => <img key={i} src={src} alt="" loading="lazy" decoding="async" style={{ '--i': i }} />)}
    </span>
  );
}
const JARS = { 'shilajit-gold-resin': '/images/jar-gold.webp', 'shilajit-silver-resin': '/images/jar-silver.webp' };

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

// Three promises under the lab card: money back (days follow the servings), delivery, cancel anytime.
// Rendered into the page right after the lab card (.pdp-lab), and it follows the chosen purchase option.
const TRUST_ICONS = {
  back: <path d="M12 3 19 6v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6z" />,
  ship: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></>,
  cancel: <><circle cx="12" cy="12" r="8.5" /><path d="M10 9v6M14 9v6" /></>,
};
function TrustRow({ items }) {
  return (
    <ul className="ob-trust">
      {items.map(([k, label]) => (
        <li key={k}>
          <span className="ob-trust-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{TRUST_ICONS[k]}</svg>
          </span>
          <span className="ob-trust-tx">{label}</span>
        </li>
      ))}
    </ul>
  );
}

// Buy bar at the bottom of the screen.
// Phone: shows while the real Add to cart button is off screen.
// Computer (1024 px and up): always there, like a shop counter, until the footer.
// Left: the product; right: the quantity drop-down and Add to cart.
function StickyBar({ product, mode, setMode, canSub, subTag, modePrice, t, qty, setQty, options, onAdd, busy }) {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState(null);
  const bar = useRef(null);
  useEffect(() => setHost(document.body), []);
  useEffect(() => {
    const cta = document.querySelector('.bx-cta');
    const foot = document.querySelector('footer');
    if (!cta) return undefined;
    const wide = window.matchMedia('(min-width: 1024px)');
    let ctaIn = false;
    let atFoot = false;
    const update = () => setShow(!atFoot && (wide.matches || !ctaIn));
    const a = new IntersectionObserver(([e]) => { ctaIn = e.isIntersecting; update(); });
    a.observe(cta);
    const b = foot && new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; update(); });
    if (foot) b.observe(foot);
    wide.addEventListener('change', update);
    return () => { a.disconnect(); b?.disconnect(); wide.removeEventListener('change', update); };
  }, []);
  useEffect(() => { if (!show) setOpen(false); document.body.classList.toggle('sbar-on', show); return () => document.body.classList.remove('sbar-on'); }, [show]);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (bar.current && !bar.current.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  if (!host) return null;
  const cur = options.find((o) => o.n === qty) || options[0];
  return createPortal(
    <div className={`bx-sbar ob-sbar${show ? ' on' : ''}`} aria-hidden={!show} inert={!show} ref={bar}>
      <div className="ob-sbar-in">
        <div className="ob-sbar-prod">
          {product.image && <img src={product.image} alt="" width="64" height="64" loading="lazy" decoding="async" />}
          <span>
            <strong>{product.title}</strong>
            <em>{mode === 'sub' ? t.sub : t.once}</em>
          </span>
        </div>
        <div className="ob-sbar-pickwrap">
          {open && (
            <ul className="bx-sbar-list" aria-label={t.type}>
              <li className="ob-sbar-head" aria-hidden="true">{t.type}</li>
              {[['sub', t.sub, canSub ? subTag : t.soon], ...(product.requiresPlan ? [] : [['once', t.once, '']])].map(([m, name, tag]) => (
                <li key={m} role="option" aria-selected={mode === m} aria-disabled={m === 'sub' && !canSub}>
                  <button type="button" disabled={m === 'sub' && !canSub} onClick={() => { setMode(m); setOpen(false); }}>
                    <span><strong>{name}</strong>{tag && <em>{tag}</em>}</span>
                    <b>{modePrice(m)}</b>
                  </button>
                </li>
              ))}
              <li className="ob-sbar-head" aria-hidden="true">{t.qty}</li>
              {options.map((o) => (
                <li key={o.n} role="option" aria-selected={o.n === qty}>
                  <button type="button" onClick={() => { setQty(o.n); setOpen(false); }}>
                    <span><strong>{o.line}</strong>{o.tag && <em>{o.tag}</em>}</span>
                    <b>{o.price}</b>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <button type="button" className="bx-sbar-pick" aria-haspopup="listbox" aria-expanded={open} aria-label={t.qty} onClick={() => setOpen((x) => !x)}>
            <span className="bx-sbar-txt"><strong>{mode === 'sub' ? t.sub : t.once}</strong><small>{cur.line} · {cur.price}</small></span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
          </button>
        </div>
        <button type="button" className="bx-sbar-add" onClick={onAdd} disabled={busy}>
          <span className="ob-sbar-short">{t.addShort}</span>
          <span className="ob-sbar-long">{mode === 'sub' ? t.subAdd : t.add}</span>
        </button>
      </div>
    </div>,
    host,
  );
}

export default function OfferBox({ product, offer }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const { addItem, busy } = useCart();
  const plans = (product.plans || []).filter((p) => p.id);
  const canSub = plans.length > 0;
  const [mode, setMode] = useState(product.requiresPlan && canSub ? 'sub' : 'once');
  const [qty, setQty] = useState(1);
  const box = useRef(null);
  const [trustHost, setTrustHost] = useState(null);
  useEffect(() => {
    const lab = document.querySelector('.pdp-lab');
    if (!lab) return undefined;
    const host = document.createElement('div');
    host.className = 'ob-trust-host';
    lab.after(host);
    setTrustHost(host);
    return () => host.remove();
  }, []);

  const base = product.amount;
  if (base == null) return null;
  const cur = product.currency || 'DKK';
  const money = (n) => formatMoney(round2(n), cur);
  const tierPct = (n) => TIERS.find((x) => x.qty === n)?.pct || 0;
  const maxTier = Math.max(...TIERS.map((x) => x.qty));
  // Every price follows the chosen quantity: jars × price × multi-buy saving × subscription saving.
  const full = base * qty;
  const once = full * (1 - tierPct(qty) / 100);
  const first = once * (1 - offer.firstPct / 100);
  const next = once * (1 - offer.nextPct / 100);
  const days = offer.days * qty;
  const servings = offer.servings * qty;
  const total = mode === 'sub' ? first : once;
  const img = JARS[product.handle] || product.image;
  const wide = /pack-(drops|capsules)/.test(img || '');
  const size = typeof offer.size === 'object' ? offer.size[lang] || offer.size.en : offer.size;
  const unit = t.units[offer.unit] || t.units.jar;
  const packs = (n) => `${n} ${n === 1 ? unit[0] : unit[1]}`;
  // The Shopify plan whose interval matches the supply; otherwise the closest one.
  const plan = plans.find((p) => p.days === days) || [...plans].sort((a, b) => Math.abs((a.days || 0) - days) - Math.abs((b.days || 0) - days))[0] || null;

  const add = () => addItem(product.variantId, qty, mode === 'sub' ? plan?.id || null : null);
  const supplyOf = (n) => fill(t.supply, { s: grams(size, n), d: offer.servings * n });
  // Choices for the buy bar: each quantity with its price for the chosen purchase option.
  const priceFor = (n) => {
    const o = base * n * (1 - tierPct(n) / 100);
    return mode === 'sub' ? o * (1 - offer.firstPct / 100) : o;
  };
  const barOptions = TIERS.map(({ qty: n, pct }) => ({
    n,
    line: `${packs(n)} · ${supplyOf(n)}`,
    sub: `${money(priceFor(n))} · ${fill(t.perServing, { p: money(priceFor(n) / (offer.servings * n)) })}`,
    price: money(priceFor(n)),
    tag: pct > 0 ? fill(t.tierSave, { pct }) : '',
  }));

  const trust = [
    ['back', fill(t.trust.back, { d: guaranteeDays(product.handle) })],
    ['ship', mode === 'sub' ? t.trust.shipSub : fill(t.trust.shipOnce, { kr: FREE_SHIP })],
    ['cancel', t.trust.cancel],
  ];

  return (
    <div className="bx ob" data-mode={mode} ref={box}>
      {trustHost && createPortal(<TrustRow items={trust} />, trustHost)}
      <StickyBar product={product} mode={mode} setMode={setMode} canSub={canSub} subTag={fill(t.save, { pct: offer.firstPct })} modePrice={(m) => money(m === 'sub' ? first : once)} t={t} qty={qty} setQty={setQty} options={barOptions} onAdd={add} busy={busy} />

      <p className="bx-label" id="ob-qty">{t.qty}</p>
      <div className="bx-qtys ob-qtys" role="radiogroup" aria-labelledby="ob-qty">
        {TIERS.map(({ qty: n, pct }) => (
          <button type="button" role="radio" key={n} aria-checked={qty === n} className="bx-qty" onClick={() => setQty(n)}>
            {pct > 0 && <span className={`bx-tag${n === maxTier ? ' is-best' : ''}`}>{fill(t.tierSave, { pct })}</span>}
            {img && <Packs src={img} n={n} wide={wide} />}
            <span className="bx-qty-name">{packs(n)}</span>
            <span className="bx-qty-supply">{supplyOf(n)}</span>
          </button>
        ))}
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
              <s>{money(full)}</s>
            </span>
          </button>
          <div className="ob-meta">
            <span>{fill(t.ships, { d: days })}</span>
            <b>{fill(t.perServing, { p: money(first / servings) })}</b>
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
              <span className="ob-price">
                <strong>{money(once)}</strong>
                {once < full - 0.005 && <s>{money(full)}</s>}
              </span>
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
