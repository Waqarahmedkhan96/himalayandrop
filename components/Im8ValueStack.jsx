'use client';
// IM8-style "what you would pay separately" block for the flagship stack. Real
// prices from the bundle and its products, nothing invented.
import Link from './LLink';
import { useLang } from './LangProvider';
import { useCart } from '@/lib/cart';
import { formatMoney } from '@/lib/shopify';
import { localizeProduct, demoProducts } from '@/lib/products';
import { IM8C } from '@/lib/im8-home3';
import { nameOf } from '@/lib/im8-names';
import { Arrow } from './Arrow';

export default function Im8ValueStack({ bundle }) {
  const lang = useLang();
  const c = (IM8C[lang] || IM8C.en).stack;
  const { buyNow, busy } = useCart();
  if (!bundle || !(bundle.compareAt > bundle.amount)) return null;
  const money = (n) => formatMoney(n, bundle.currency || 'DKK');
  const items = bundle.items.map((h) => localizeProduct(demoProducts.find((p) => p.handle === h), lang)).filter(Boolean);
  return (
    <section className="im8-sec im8-stack" aria-labelledby="im8-stack-h">
      <header className="im8-head">
        <p className="im8-eyebrow">{c.eyebrow}</p>
        <h2 id="im8-stack-h">{c.title}</h2>
        <p>{c.sub}</p>
      </header>
      <div className="im8-stack-card">
        <ul>
          {items.map((p) => (
            <li key={p.handle}>
              <img src={p.image.replace('/images/pack-', '/images/thumbs/pack-')} alt="" loading="lazy" />
              <span>{p.title}</span>
              <s>{p.amount != null ? money(p.amount) : ''}</s>
            </li>
          ))}
        </ul>
        <dl>
          <div><dt>{c.total}</dt><dd><s>{money(bundle.compareAt)}</s></dd></div>
          <div className="price"><dt>{c.price}</dt><dd>{money(bundle.amount)}</dd></div>
          <div className="save"><dt>{c.save}</dt><dd>{money(bundle.compareAt - bundle.amount)}</dd></div>
        </dl>
        <div className="im8-stack-cta">
          <button type="button" className="im8-btn dark block" disabled={busy} onClick={() => buyNow(bundle.variantId, 1)}>{c.cta} {nameOf(bundle)} <Arrow size={14} /></button>
          <Link href={`/bundles/#${bundle.handle}`} className="im8-btn outl block">{nameOf(bundle)}</Link>
        </div>
      </div>
    </section>
  );
}
