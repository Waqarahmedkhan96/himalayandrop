'use client';
// IM8-style Shop page: heading with collection links, product cards (kicker,
// title, short line, price, one button), the flagship stack with a "Best value"
// badge, then reviews and the newsletter. Same data as the current shop page.
import Link from './LLink';
import Newsletter from './Newsletter';
import Im8ReviewsTeaser from './Im8ReviewsTeaser';
import { useLang } from './LangProvider';
import { formatMoney } from '@/lib/shopify';
import { IM8 } from '@/lib/im8-i18n';
import { nameOf } from '@/lib/im8-names';

export default function Im8Shop({ hero, products, flagship, reviews, links }) {
  const lang = useLang();
  const t = IM8[lang] || IM8.en;
  const money = (n, c) => formatMoney(n, c || 'DKK');
  return (
    <div className="im8 im8-shop">
      <section className="im8-bhero">
        <p className="im8-eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title} <em>{hero.accent}</em></h1>
        <p className="im8-lead">{hero.lead}</p>
        <div className="im8-shop-links">
          <span className="on">{hero.eyebrow}</span>
          <Link href="/bundles/">{links.bundles}</Link>
          <Link href="/ingredients/">{links.ingredients}</Link>
        </div>
      </section>
      <section className="im8-sec">
        <div className="im8-cards shop">
          {flagship && (
            <article className="im8-card flagship">
              <span className="im8-badge">{t.sets.best}</span>
              <Link href={`/bundles/#${flagship.handle}`} className="im8-card-img" tabIndex={-1} aria-hidden="true">
                <img src={flagship.image || '/images/bundles/complete-collection.webp'} alt="" loading="lazy" />
              </Link>
              <p className="im8-kicker">{links.bundles}</p>
              <h3><Link href={`/bundles/#${flagship.handle}`}>{nameOf(flagship)}</Link></h3>
              <p className="im8-tag">{flagship.subtitle || flagship.tagline || ''}</p>
              <p className="im8-card-price">{flagship.amount != null ? money(flagship.amount, flagship.currency) : ''}{flagship.compareAt > flagship.amount && <s> {money(flagship.compareAt, flagship.currency)}</s>}</p>
              <div className="im8-card-cta"><Link href={`/bundles/#${flagship.handle}`} className="im8-btn dark block">{t.sets.shop}</Link></div>
            </article>
          )}
          {products.map((p) => (
            <article key={p.handle} className="im8-card">
              <Link href={`/products/${p.handle}/`} className="im8-card-img" tabIndex={-1} aria-hidden="true"><img src={p.image} alt="" loading="lazy" /></Link>
              <p className="im8-kicker">{p.tag}</p>
              <h3><Link href={`/products/${p.handle}/`}>{p.title}</Link></h3>
              <p className="im8-tag">{p.subtitle}</p>
              <p className="im8-card-price">{p.amount != null ? money(p.amount, p.currency) : p.price}</p>
              <div className="im8-card-cta"><Link href={`/products/${p.handle}/`} className="im8-btn dark block">{t.formats.shop}</Link></div>
            </article>
          ))}
        </div>
      </section>
      <Im8ReviewsTeaser reviews={reviews} />
      <div className="im8-news"><Newsletter /></div>
    </div>
  );
}
