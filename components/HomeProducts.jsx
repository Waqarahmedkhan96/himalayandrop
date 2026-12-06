'use client';
// Home "best sellers": five compact product cards in a swipeable row (five across on desktop).
// Each card: pack shot, name, three benefit words, "From" price, Shop now and Details.
import { useEffect, useRef, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { formatMoney } from '@/lib/shopify';
import { Arrow } from './Arrow';

const ITEMS = [
  { handle: 'shilajit-gold-resin', img: '/images/jars/resin-gold.webp' },
  { handle: 'shilajit-silver-resin', img: '/images/jars/resin-silver.webp' },
  { handle: 'shilajit-gummies', img: '/images/jars/gummies.webp' },
  { handle: 'shilajit-drops', img: '/images/jars/drops.webp' },
  { handle: 'shilajit-capsules', img: '/images/jars/capsules.webp' },
];

// Details sheet facts per product, in the same order as ITEMS. fa = fulvic acid of the shilajit raw material.
const FACTS = [
  { fa: '71.7%', alt: 3500, size: ['30 g', '30 g'] },
  { fa: '83.1%', alt: 5000, size: ['30 g', '30 g'] },
  { fa: '83.1%', alt: 5000, size: ['60 gummies', '60 vingummi'] },
  { fa: '83.1%', alt: 5000, size: ['30 ml', '30 ml'] },
  { fa: '83.1%', alt: 5000, size: ['60 capsules', '60 kapsler'] },
];

const T = {
  en: {
    eyebrow: 'Himalayan Drop', title: 'Shop our best sellers', from: 'From', shop: 'Shop now', details: 'Details', label: 'Best sellers',
    close: 'Close', source: 'Source', fulvic: 'Fulvic acid', lab: 'Lab reports', labText: 'Independent lab reports for every batch', labLink: 'See lab results', size: 'Size', from2: 'From', cta: 'Shop', guarantee: '60-day money-back guarantee', note: 'Fulvic acid refers to the shilajit raw material and is confirmed on each batch report.',
    src: (a, i) => (i < 2 && a === 3500 ? 'Harvested above 3,500 m in the Himalayas' : i === 1 ? 'Harvested above 5,000 m near Skardu, Pakistan' : 'Made with shilajit harvested above 5,000 m near Skardu'),
    names: ['Himalayan Shilajit', 'Skardu Shilajit', 'Aura Gummies', 'Élan Drops', 'Vigor Capsules'],
    benefits: ['Vitality · Drive · Stamina', 'Vitality · Energy · Sleep', 'Energy · Glow · Balance', 'Energy · Stamina · Drive', 'Energy · Strength · Focus'],
  },
  da: {
    eyebrow: 'Himalayan Drop', title: 'Køb vores bestsellere', from: 'Fra', shop: 'Køb nu', details: 'Detaljer', label: 'Bestsellere',
    close: 'Luk', source: 'Oprindelse', fulvic: 'Fulvinsyre', lab: 'Lab-rapporter', labText: 'Uafhængige laboratorierapporter for hver batch', labLink: 'Se laboratorieresultater', size: 'Størrelse', from2: 'Fra', cta: 'Køb', guarantee: '60 dages pengene-tilbage-garanti', note: 'Fulvinsyre gælder shilajit-råmaterialet og bekræftes på hver batchrapport.',
    src: (a, i) => (i === 0 ? 'Høstet over 3.500 m i Himalaya' : i === 1 ? 'Høstet over 5.000 m nær Skardu i Pakistan' : 'Lavet med shilajit høstet over 5.000 m nær Skardu'),
    names: ['Himalaya-shilajit', 'Skardu-shilajit', 'Aura Vingummi', 'Élan Dråber', 'Vigor Kapsler'],
    benefits: ['Vitalitet · Driv · Udholdenhed', 'Vitalitet · Energi · Søvn', 'Energi · Glød · Balance', 'Energi · Udholdenhed · Drive', 'Energi · Styrke · Fokus'],
  },
};

function DetailsSheet({ item, product, t, lang, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const html = document.documentElement;
    const old = html.style.overflow;
    html.style.overflow = 'hidden';
    ref.current?.querySelector('button')?.focus();
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = [...ref.current.querySelectorAll('a[href],button')];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); html.style.overflow = old; prev?.focus?.(); };
  }, [onClose]);
  const f = FACTS[item.i];
  const href = `/products/${item.handle}/`;
  const price = product.amount != null ? formatMoney(product.amount, product.currency) : product.price;
  return (
    <div className="hpd-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="hpd" role="dialog" aria-modal="true" aria-labelledby="hpd-title" ref={ref}>
        <button type="button" className="hpd-x" onClick={onClose} aria-label={t.close}>×</button>
        <div className="hpd-media"><img src={item.img} alt="" width="300" height="240" decoding="async" /></div>
        <div className="hpd-body">
          <p className="hpd-eyebrow">{product.subtitle}</p>
          <h3 id="hpd-title">{t.names[item.i]}</h3>
          <dl className="hpd-facts">
            <div><dt>{t.source}</dt><dd>{t.src(f.alt, item.i)}</dd></div>
            <div><dt>{t.fulvic}</dt><dd><strong>{lang === 'da' ? f.fa.replace('.', ',').replace('%', ' %') : f.fa}</strong></dd></div>
            <div><dt>{t.lab}</dt><dd>{t.labText} <Link href="/lab-results/" className="hpd-link" onClick={onClose}>{t.labLink}</Link></dd></div>
            <div><dt>{t.size}</dt><dd>{f.size[lang === 'da' ? 1 : 0]} <span className="hpd-price">{t.from2} <strong>{price}</strong></span></dd></div>
          </dl>
          <Link href={href} className="btn gold hpd-cta" onClick={onClose}>{t.cta} {t.names[item.i]} <Arrow size={15} /></Link>
          <p className="hpd-guar">{t.guarantee}</p>
          <p className="hpd-note">{t.note}</p>
        </div>
      </div>
    </div>
  );
}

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
      {openItem && <DetailsSheet item={{ ...ITEMS[open], i: open }} product={openItem} t={t} lang={lang} onClose={close} />}
    </section>
  );
}
