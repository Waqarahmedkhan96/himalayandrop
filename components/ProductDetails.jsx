'use client';
// Product "Details" sheet shared by the compact and the shelf product views.
import { useEffect, useRef } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { formatMoney } from '@/lib/shopify';
import { Arrow } from './Arrow';

const IMG = ['resin-gold', 'resin-silver', 'gummies', 'drops', 'capsules'].map((n) => `/images/jars/${n}.webp`);
const HANDLES = ['shilajit-gold-resin', 'shilajit-silver-resin', 'shilajit-gummies', 'shilajit-drops', 'shilajit-capsules'];
// kind: 0 resin only, 1 advanced formulation, 2 daily wellness formula. fa = fulvic acid of the shilajit raw material.
const FACTS = [
  { fa: '71.7%', alt: 3500, kind: 0, size: ['30 g', '30 g'] },
  { fa: '83.1%', alt: 5000, kind: 0, size: ['30 g', '30 g'] },
  { fa: '83.1%', alt: 5000, kind: 1, size: ['60 gummies', '60 vingummi'] },
  { fa: '83.1%', alt: 5000, kind: 1, size: ['30 ml', '30 ml'] },
  { fa: '83.1%', alt: 5000, kind: 2, size: ['60 capsules', '60 kapsler'] },
];

const T = {
  en: {
    names: ['Himalayan Shilajit', 'Skardu Shilajit', 'Aura Gummies', 'Élan Drops', 'Vigor Capsules'],
    close: 'Close', source: 'Source', ingredients: 'Ingredients', fulvic: 'Fulvic acid', lab: 'Lab reports', labText: 'Independent lab reports for every batch', labLink: 'See lab results', size: 'Size', from2: 'From', cta: 'Shop', guarantee: '60-day money-back guarantee', note: 'Fulvic acid refers to the shilajit raw material and is confirmed on each batch report.',
    src: (i) => (i === 0 ? 'Harvested above 3,500 m in the Himalayas' : i === 1 ? 'Harvested above 5,000 m near Skardu, Pakistan' : 'Made with shilajit harvested above 5,000 m near Skardu'),
    ing: [['Pure shilajit resin only', 'One ingredient, nothing added.'], ['7-in-1 advanced formulation', 'Shilajit, L-citrulline, Panax ginseng, zinc, selenium, sea moss and black seed.'], ['7-in-1 daily wellness formula', 'Shilajit, L-citrulline, Panax ginseng, zinc, selenium, sea moss and black seed.']],
  },
  da: {
    names: ['Himalaya-shilajit', 'Skardu-shilajit', 'Aura Vingummi', 'Élan Dråber', 'Vigor Kapsler'],
    close: 'Luk', source: 'Oprindelse', ingredients: 'Ingredienser', fulvic: 'Fulvinsyre', lab: 'Lab-rapporter', labText: 'Uafhængige laboratorierapporter for hver batch', labLink: 'Se laboratorieresultater', size: 'Størrelse', from2: 'Fra', cta: 'Køb', guarantee: '60 dages pengene-tilbage-garanti', note: 'Fulvinsyre gælder shilajit-råmaterialet og bekræftes på hver batchrapport.',
    src: (i) => (i === 0 ? 'Høstet over 3.500 m i Himalaya' : i === 1 ? 'Høstet over 5.000 m nær Skardu i Pakistan' : 'Lavet med shilajit høstet over 5.000 m nær Skardu'),
    ing: [['Kun ren shilajit-resin', 'Én ingrediens, intet tilsat.'], ['7-i-1 avanceret formulering', 'Shilajit, L-citrullin, Panax ginseng, zink, selen, sea moss og sortkommen.'], ['7-i-1 daglig wellness-formel', 'Shilajit, L-citrullin, Panax ginseng, zink, selen, sea moss og sortkommen.']],
  },
};

export default function ProductDetails({ index, product, onClose }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const da = lang === 'da';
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
  const f = FACTS[index];
  const href = `/products/${HANDLES[index]}/`;
  const price = product.amount != null ? formatMoney(product.amount, product.currency) : product.price;
  const [ingTitle, ingText] = t.ing[f.kind];
  return (
    <div className="hpd-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="hpd" role="dialog" aria-modal="true" aria-labelledby="hpd-title" ref={ref}>
        <button type="button" className="hpd-x" onClick={onClose} aria-label={t.close}>×</button>
        <div className="hpd-media"><img src={IMG[index]} alt="" width="300" height="240" decoding="async" /></div>
        <div className="hpd-body">
          <p className="hpd-eyebrow">{product.subtitle}</p>
          <h3 id="hpd-title">{t.names[index]}</h3>
          <dl className="hpd-facts">
            <div><dt>{t.source}</dt><dd>{t.src(index)}</dd></div>
            <div><dt>{t.ingredients}</dt><dd><strong>{ingTitle}</strong><span className="hpd-sub">{ingText}</span></dd></div>
            <div><dt>{t.fulvic}</dt><dd><strong>{da ? f.fa.replace('.', ',').replace('%', ' %') : f.fa}</strong></dd></div>
            <div><dt>{t.lab}</dt><dd>{t.labText} <Link href="/lab-results/" className="hpd-link" onClick={onClose}>{t.labLink}</Link></dd></div>
            <div><dt>{t.size}</dt><dd>{f.size[da ? 1 : 0]} <span className="hpd-price">{t.from2} <strong>{price}</strong></span></dd></div>
          </dl>
          <Link href={href} className="btn gold hpd-cta" onClick={onClose}>{t.cta} {t.names[index]} <Arrow size={15} /></Link>
          <p className="hpd-guar">{t.guarantee}</p>
          <p className="hpd-note">{t.note}</p>
        </div>
      </div>
    </div>
  );
}
