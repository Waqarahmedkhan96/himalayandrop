'use client';
// Home collection: five products in arched alcoves on one travertine shelf.
// Scroll-snap track with counter, arrows, drag (mouse) and a progress bar.
// One action per product: "Shop X", straight to its product page.
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from './LLink';
import ProductDetails from './ProductDetails';
import { useLang } from './LangProvider';
import { formatMoney } from '@/lib/shopify';

const ORDER = ['shilajit-gold-resin', 'shilajit-silver-resin', 'shilajit-gummies', 'shilajit-drops', 'shilajit-capsules'];

const T = {
  en: { eyebrow: 'Himalayan Drop', title: 'Shop our best sellers', sub: '', from: 'From', shopNow: 'Shop now', prev: 'Previous products', next: 'Next products', status: 'Showing {a} to {b} of {n}', shop: 'Shop {x}',
    names: ['Himalayan Shilajit', 'Skardu Shilajit', 'Aura Gummies', 'Élan Drops', 'Vigor Capsules'],
    short: ['Himalayan Gold', 'Premium Skardu', 'Gummies', 'Drops', 'Capsules'],
    detail: ['Vitality · Drive · Stamina', 'Vitality · Energy · Sleep', 'Energy · Glow · Balance', 'Energy · Stamina · Drive', 'Energy · Strength · Focus'] },
  da: { eyebrow: 'Himalayan Drop', title: 'Køb vores bestsellere', sub: '', from: 'Fra', shopNow: 'Køb nu', prev: 'Forrige produkter', next: 'Næste produkter', status: 'Viser {a} til {b} af {n}', shop: 'Køb {x}',
    names: ['Himalaya-shilajit', 'Skardu-shilajit', 'Aura Vingummi', 'Élan Dråber', 'Vigor Kapsler'],
    short: ['Himalayan Gold', 'Premium Skardu', 'Vingummi', 'Dråber', 'Kapsler'],
    detail: ['Vitalitet · Driv · Udholdenhed', 'Vitalitet · Energi · Søvn', 'Energi · Glød · Balance', 'Energi · Udholdenhed · Drive', 'Energi · Styrke · Fokus'] },
  de: { eyebrow: 'Die Kollektion', title: 'Finde dein tägliches Ritual.', sub: 'Harz, Gummies, Tropfen und Kapseln.', prev: 'Vorherige Produkte', next: 'Nächste Produkte', status: '{a} bis {b} von {n}', shop: '{x} kaufen',
    names: ['Himalayan Gold Harz', 'Premium Skardu Harz', 'Aura Shilajit Gummies', 'Élan Shilajit Tropfen', 'Vigor Shilajit Kapseln'],
    short: ['Himalayan Gold Harz', 'Premium Skardu Harz', 'Gummies', 'Tropfen', 'Kapseln'],
    detail: ['Himalayan Gold Edition · 30 g', 'Premium Skardu · 30 g', 'Erdbeere · 60 Gummies', 'Holunder · 30 ml', 'Tägliche Formel · 60 Kapseln'] },
  fr: { eyebrow: 'La collection', title: 'Trouvez votre rituel quotidien.', sub: 'Résine, gommes, gouttes et gélules.', prev: 'Produits précédents', next: 'Produits suivants', status: '{a} à {b} sur {n}', shop: 'Acheter {x}',
    names: ['Résine Himalayan Gold', 'Résine Premium Skardu', 'Aura Gommes Shilajit', 'Élan Gouttes Shilajit', 'Vigor Gélules Shilajit'],
    short: ['la Résine Himalayan Gold', 'la Résine Premium Skardu', 'les gommes', 'les gouttes', 'les gélules'],
    detail: ['Himalayan Gold Edition · 30 g', 'Premium Skardu · 30 g', 'Fraise · 60 gommes', 'Sureau · 30 ml', 'Formule quotidienne · 60 gélules'] },
  es: { eyebrow: 'La colección', title: 'Encuentra tu ritual diario.', sub: 'Resina, gominolas, gotas y cápsulas.', prev: 'Productos anteriores', next: 'Productos siguientes', status: '{a} a {b} de {n}', shop: 'Comprar {x}',
    names: ['Resina Himalayan Gold', 'Resina Premium Skardu', 'Aura Gominolas Shilajit', 'Élan Gotas Shilajit', 'Vigor Cápsulas Shilajit'],
    short: ['Resina Himalayan Gold', 'Resina Premium Skardu', 'gominolas', 'gotas', 'cápsulas'],
    detail: ['Himalayan Gold Edition · 30 g', 'Premium Skardu · 30 g', 'Fresa · 60 gominolas', 'Saúco · 30 ml', 'Fórmula diaria · 60 cápsulas'] },
  ar: { eyebrow: 'المجموعة', title: 'اكتشف طقسك اليومي.', sub: 'راتنج وعلكات وقطرات وكبسولات.', prev: 'المنتجات السابقة', next: 'المنتجات التالية', status: '{a} إلى {b} من {n}', shop: 'تسوّق {x}',
    names: ['راتنج الهيمالايا الذهبي', 'راتنج سكردو الفاخر', 'علكات شيلاجيت Aura', 'قطرات شيلاجيت Élan', 'كبسولات شيلاجيت Vigor'],
    short: ['راتنج الهيمالايا الذهبي', 'راتنج سكردو الفاخر', 'العلكات', 'القطرات', 'الكبسولات'],
    detail: ['إصدار الهيمالايا الذهبي · 30 غ', 'سكردو الفاخر · 30 غ', 'فراولة · 60 علكة', 'بيلسان · 30 مل', 'تركيبة يومية · 60 كبسولة'] },
};

// One alcove design repeated (burgundy for the flagship resin, ivory for the
// rest), one continuous travertine shelf, and the real pack cut-outs standing
// on it at a shared baseline. w = pack width as a share of the alcove plate,
// chosen so the packs read at matched heights.
const NICHE = { wine: '/images/shelf/niche-wine.webp', ivory: '/images/shelf/niche-ivory.webp' };
// Only the resin jars get a stone slab: burgundy slab in the burgundy alcove, travertine in the ivory one.
const SLAB = { wine: '/images/shelf/slab-wine.webp', stone: '/images/shelf/slab-stone.webp' };
// w = pack width as a share of the alcove plate (packs read at matched heights).
// Props that belong to each product, standing on the shelf in front: [image, centre x %, width %, bottom %]
const P = (n) => `/images/shelf/p-${n}.webp`;
const SCENE = {
  'shilajit-gold-resin': { niche: 'wine', base: 'wine', pack: '/images/shelf/gold.webp', w: 41, ar: '1006 / 872',
    props: [[P('rock'), 15, 27, 16.8], [P('bowl'), 85, 20, 17]] },
  'shilajit-silver-resin': { niche: 'ivory', base: 'stone', pack: '/images/shelf/silver.webp', w: 41, ar: '1002 / 864',
    props: [[P('blob'), 15, 21, 16.9], [P('rock2'), 85, 22, 16.8]] },
  'shilajit-gummies': { niche: 'ivory', pack: '/images/shelf/gummies.webp', w: 26.5, ar: '514 / 900',
    props: [[P('straw2'), 25, 14, 18], [P('straw'), 76, 18, 16.8]] },
  'shilajit-drops': { niche: 'ivory', pack: '/images/shelf/drops.webp', w: 18, ar: '497 / 1454',
    props: [[P('elder2'), 26, 21, 18], [P('elder'), 76, 31, 16.8]] },
  'shilajit-capsules': { niche: 'ivory', pack: '/images/shelf/capsules.webp', w: 22, ar: '414 / 847',
    props: [[P('caps'), 76, 40, 16.8]] },
};

const pad = (n) => String(n).padStart(2, '0');

export default function CollectionGallery({ products }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const rtl = lang === 'ar';
  const track = useRef(null);
  const drag = useRef(null);
  const [view, setView] = useState({ first: 0, per: 3 });
  const [detail, setDetail] = useState(null);

  const items = ORDER.map((h, i) => {
    const p = products.find((x) => x.handle === h);
    return p ? { ...p, i } : null;
  }).filter(Boolean);
  const n = items.length;

  const measure = useCallback(() => {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const w = el.firstElementChild.getBoundingClientRect().width;
    const per = Math.max(1, Math.round(el.clientWidth / w));
    const first = Math.min(n - per, Math.max(0, Math.round(Math.abs(el.scrollLeft) / w)));
    setView((v) => (v.first === first && v.per === per ? v : { first, per }));
  }, [n]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  // Step one card from where the track is heading, so fast clicks never
  // leave it between two cards.
  const aim = useRef(null);
  const go = (dir) => {
    const el = track.current;
    const w = el.firstElementChild.getBoundingClientRect().width;
    const per = Math.max(1, Math.round(el.clientWidth / w));
    const from = aim.current ?? Math.round(Math.abs(el.scrollLeft) / w);
    const to = Math.min(n - per, Math.max(0, from + dir));
    aim.current = to;
    clearTimeout(aim.t);
    aim.t = setTimeout(() => { aim.current = null; }, 700);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: to * w, behavior: reduce ? 'auto' : 'smooth' });
  };

  // Mouse drag (touch already scrolls natively).
  const onDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      track.current.classList.add('is-drag');
    }
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    const el = track.current;
    const w = el.firstElementChild.getBoundingClientRect().width;
    const sign = el.scrollLeft < 0 ? -1 : 1;
    const target = Math.round(Math.abs(el.scrollLeft) / w) * w * sign;
    el.classList.remove('is-drag');
    el.scrollTo({ left: target, behavior: 'smooth' });
    // Swallow the click that ends a drag so it doesn't open a product.
    el.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
  };

  const last = Math.min(n, view.first + view.per);
  const atStart = view.first <= 0;
  const atEnd = last >= n;
  const status = t.status.replace('{a}', view.first + 1).replace('{b}', last).replace('{n}', n);

  return (
    <section id="collection" className={`cg${atStart && atEnd ? ' is-all' : ''}`} aria-labelledby="cg-title">
      <div className="cg-in">
        <header className="cg-head">
          <div className="cg-titles">
            <span className="cg-eyebrow">{t.eyebrow}</span>
            <h2 id="cg-title">{t.title}</h2>
            {t.sub ? <p>{t.sub}</p> : null}
          </div>
          <div className="cg-controls" dir="ltr">
            <span className="cg-count" aria-hidden="true">
              <span dir="ltr">{view.per > 1 ? `${pad(view.first + 1)} — ${pad(last)}` : pad(view.first + 1)} / {pad(n)}</span>
            </span>
            <button type="button" className="cg-arrow cg-prev" onClick={() => go(-1)} disabled={atStart} aria-label={t.prev}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6" /></svg>
            </button>
            <button type="button" className="cg-arrow cg-next" onClick={() => go(1)} disabled={atEnd} aria-label={t.next}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" /></svg>
            </button>
          </div>
        </header>

        <div
          className="cg-track"
          dir="ltr"
          ref={track}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onDragStart={(e) => e.preventDefault()}
        >
          {items.map((p) => {
            const s = SCENE[p.handle] || {};
            const href = `/products/${p.handle}/`;
            const price = p.amount != null ? formatMoney(p.amount, p.currency) : p.price;
            return (
              <article className={`cg-card${p.i >= view.first && p.i < view.first + view.per ? ' is-on' : ''}`} key={p.handle} aria-labelledby={`cg-${p.handle}`}>
                <Link href={href} className={`cg-scene${s.niche === 'wine' ? ' is-wine' : ''}${s.base ? '' : ' no-base'}`} tabIndex={-1} aria-hidden="true" style={{ '--pw': `${s.w}%` }}>
                  <img className="cg-niche" src={NICHE[s.niche] || NICHE.ivory} alt="" width="1800" height="2280" loading={p.i < 3 ? 'eager' : 'lazy'} draggable="false" />
                  {s.base && <span className="cg-pshadow" />}
                  {s.base && <img className="cg-plinth" src={SLAB[s.base]} alt="" width="600" height="104" loading={p.i < 3 ? 'eager' : 'lazy'} draggable="false" />}
                  <span className="cg-shadow" />
                  <img className="cg-pack" src={s.pack} alt="" style={{ aspectRatio: s.ar }} loading={p.i < 3 ? 'eager' : 'lazy'} draggable="false" />
                  {(s.props || []).map(([src, x, w, b]) => (
                    <img key={src} className="cg-prop" src={src} alt="" style={{ left: `${x}%`, width: `${w}%`, bottom: `${b}%` }} loading={p.i < 3 ? 'eager' : 'lazy'} draggable="false" />
                  ))}
                </Link>
                <div className="cg-info" dir={rtl ? 'rtl' : undefined}>
                  <h3 id={`cg-${p.handle}`}>{t.names[p.i]}</h3>
                  <p>{t.detail[p.i]}</p>
                  <b className="cg-price">{t.from ? `${t.from} ${price}` : price}</b>
                  <Link href={href} className="cg-shop">
                    {t.shopNow || t.shop.replace('{x}', t.short[p.i])}
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>
                  </Link>
                  <button type="button" className="cg-details" onClick={() => setDetail(p.i)} aria-haspopup="dialog">{t.detailsLabel || (lang === 'da' ? 'Detaljer' : 'Details')}</button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="cg-progress" dir="ltr" aria-hidden="true">
          <span style={{ '--w': `${100 / Math.max(1, n - view.per + 1)}%`, '--x': `${view.first * 100}%` }} />
        </div>
        <p className="sr-only" aria-live="polite">{status}</p>
      </div>
      {detail != null && items[detail] && <ProductDetails index={detail} product={items[detail]} onClose={() => setDetail(null)} />}
    </section>
  );
}
