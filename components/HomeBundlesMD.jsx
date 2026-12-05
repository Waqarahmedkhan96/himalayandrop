'use client';
// Home "Top 3 bundles": compact cards, brand name on top, one saving badge, link to all bundles.
import Link from './LLink';
import { useLang } from './LangProvider';
import { formatMoney } from '@/lib/shopify';
import { Arrow } from './Arrow';

const T = {
  en: { eyebrow: 'Himalayan Drop', title: 'Top 3 bundles', up: 'Save up to 33%', all: 'See all bundles', more: 'Learn more' },
  da: { eyebrow: 'Himalayan Drop', title: 'Top 3 sæt', up: 'Spar op til 33%', all: 'Se alle sæt', more: 'Læs mere' },
};

export default function HomeBundlesMD({ bundles }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  return (
    <section className="hm" id="bundles-top" aria-labelledby="hm-title">
      <div className="hm-in">
        <header className="hm-head">
          <span className="hm-eyebrow">{t.eyebrow}</span>
          <h2 id="hm-title">{t.title}</h2>
          <div className="hm-sub">
            <span className="hm-tag">{t.up}</span>
            <Link href="/bundles/" className="hm-all">{t.all} <Arrow size={15} /></Link>
          </div>
        </header>
        <ol className="hm-row">
          {bundles.map((b, i) => {
            const money = (n) => formatMoney(n, b.currency || 'DKK');
            const href = `/bundles/#${b.handle}`;
            return (
              <li className="hm-card" key={b.handle}>
                <span className="hm-num" aria-hidden="true">{i + 1}</span>
                {b.savePct > 0 && <span className="hm-pill">-{b.savePct}%</span>}
                <Link href={href} className="hm-media" tabIndex={-1} aria-hidden="true">
                  <img src={b.jars || b.image} alt="" width="320" height="220" loading="lazy" decoding="async" />
                </Link>
                <h3>{b.name}</h3>
                <p className="hm-contents">{b.tagline}</p>
                <p className="hm-price">
                  <strong>{b.amount != null ? money(b.amount) : ''}</strong>
                  {b.compareAt > b.amount && <s>{money(b.compareAt)}</s>}
                </p>
                <Link href={href} className="btn hm-btn">{t.more} <Arrow size={15} /></Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
