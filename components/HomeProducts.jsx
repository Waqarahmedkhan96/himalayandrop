'use client';
// Home "best sellers": five compact product cards in a swipeable row (five across on desktop).
// Each card: pack shot, name, three benefit words, "From" price, Shop now and Details.
import { useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { formatMoney } from '@/lib/shopify';
import { Arrow } from './Arrow';
import ProductDetails from './ProductDetails';

const ITEMS = [
  { handle: 'shilajit-gold-resin', img: '/images/jars/resin-gold.webp' },
  { handle: 'shilajit-silver-resin', img: '/images/jars/resin-silver.webp' },
  { handle: 'shilajit-gummies', img: '/images/jars/gummies.webp' },
  { handle: 'shilajit-drops', img: '/images/jars/drops.webp' },
  { handle: 'shilajit-capsules', img: '/images/jars/capsules.webp' },
];

const T = {
  en: {
    eyebrow: 'Himalayan Drop', title: 'Shop our best sellers', from: 'From', shop: 'Shop now', details: 'Details', label: 'Best sellers',
    names: ['Himalayan Shilajit', 'Skardu Shilajit', 'Aura Gummies', 'Élan Drops', 'Vigor Capsules'],
    benefits: ['Vitality · Drive · Stamina', 'Vitality · Energy · Sleep', 'Energy · Glow · Balance', 'Energy · Stamina · Drive', 'Energy · Strength · Focus'],
  },
  da: {
    eyebrow: 'Himalayan Drop', title: 'Køb vores bestsellere', from: 'Fra', shop: 'Køb nu', details: 'Detaljer', label: 'Bestsellere',
    names: ['Himalaya-shilajit', 'Skardu-shilajit', 'Aura Vingummi', 'Élan Dråber', 'Vigor Kapsler'],
    benefits: ['Vitalitet · Driv · Udholdenhed', 'Vitalitet · Energi · Søvn', 'Energi · Glød · Balance', 'Energi · Udholdenhed · Drive', 'Energi · Styrke · Fokus'],
  },
};

export default function HomeProducts({ products }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const [open, setOpen] = useState(null);
  const close = () => setOpen(null);
  const openItem = open != null ? products.find((x) => x.handle === ITEMS[open].handle) : null;
  return (
    <section id="collection" className="hp" aria-labelledby="hp-title">
      <div className="hp-in">
        <header className="hp-head">
          <span className="hp-eyebrow">{t.eyebrow}</span>
          <h2 id="hp-title">{t.title}</h2>
        </header>
        <ul className="hp-row" aria-label={t.label}>
          {ITEMS.map((it, i) => {
            const p = products.find((x) => x.handle === it.handle);
            if (!p) return null;
            const href = `/products/${it.handle}/`;
            const price = p.amount != null ? formatMoney(p.amount, p.currency) : p.price;
            return (
              <li className="hp-card" key={it.handle}>
                <Link href={href} className="hp-media" tabIndex={-1} aria-hidden="true">
                  <img src={it.img} alt="" width="300" height="240" loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
                </Link>
                <h3>{t.names[i]}</h3>
                <p className="hp-benefits">{t.benefits[i]}</p>
                <p className="hp-price"><span>{t.from}</span> <strong>{price}</strong></p>
                <div className="hp-btns">
                  <Link href={href} className="btn gold hp-shop">{t.shop} <Arrow size={15} /></Link>
                  <button type="button" className="btn outline hp-details" onClick={() => setOpen(i)} aria-haspopup="dialog">{t.details}</button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      {openItem && <ProductDetails index={open} product={openItem} onClose={close} />}
    </section>
  );
}
