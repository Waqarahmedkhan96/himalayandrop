'use client';
import { isHimalayan, localizeOrigin } from '@/lib/origin';
import { useEffect, useRef, useState } from 'react';
import ImageLightbox from './ImageLightbox';
import Link from './LLink';
import { useT } from './LangProvider';

const T = {
  en: { step: 'Step', nothing: 'Nothing added', images: 'Product images', shop: 'Shop', soon: 'Launching soon', vat: 'incl. VAT', buy: 'Buy now', add: 'Add to cart', trust: ['Harvested above 5,000 m', 'Tested in Denmark', 'Lab report per batch'], ingredient: 'Ingredient', amount: 'Amount', how: 'How to use', storage: 'Storage', caution: 'Caution', lab: 'Lab results', labText: 'Each batch is tested by an independent lab for heavy metals, quality and fulvic acid. Look up your batch number on our Lab results page.' },
  da: { step: 'Trin', nothing: 'Intet tilsat', images: 'Produktbilleder', shop: 'Shop', soon: 'Lanceres snart', vat: 'inkl. moms', buy: 'Køb nu', add: 'Læg i kurv', trust: ['Høstet over 5.000 m', 'Testet i Danmark', 'Rapport for hver batch'], ingredient: 'Ingrediens', amount: 'Mængde', how: 'Sådan bruger du det', storage: 'Opbevaring', caution: 'Advarsler', lab: 'Laboratorieresultater', labText: 'Hver batch testes af et uafhængigt laboratorium for tungmetaller, kvalitet og fulvinsyre. Find dit batchnummer på siden Laboratorieresultater.' },
  de: { step: 'Schritt', nothing: 'Nichts zugesetzt', images: 'Produktbilder', shop: 'Shop', soon: 'Bald erhältlich', vat: 'inkl. MwSt.', buy: 'Jetzt kaufen', add: 'In den Warenkorb', trust: ['Geerntet über 5.000 m', 'In Dänemark getestet', 'Laborbericht je Charge'], ingredient: 'Zutat', amount: 'Menge', how: 'Anwendung', storage: 'Aufbewahrung', caution: 'Hinweise', lab: 'Laborergebnisse', labText: 'Jede Charge wird von einem unabhängigen Labor auf Schwermetalle, Qualität und Fulvinsäure geprüft. Gib deine Chargennummer auf unserer Seite Laborergebnisse ein.' },
  fr: { step: 'Étape', nothing: 'Rien d’ajouté', images: 'Images du produit', shop: 'Boutique', soon: 'Bientôt disponible', vat: 'TVA incluse', buy: 'Acheter', add: 'Ajouter au panier', trust: ['Récolté au-dessus de 5 000 m', 'Testé au Danemark', 'Rapport de labo par lot'], ingredient: 'Ingrédient', amount: 'Quantité', how: 'Utilisation', storage: 'Conservation', caution: 'Précautions', lab: 'Résultats de laboratoire', labText: 'Chaque lot est testé par un laboratoire indépendant : métaux lourds, qualité et acide fulvique. Consultez votre numéro de lot sur notre page Résultats de laboratoire.' },
  es: { step: 'Paso', nothing: 'Nada añadido', images: 'Imágenes del producto', shop: 'Tienda', soon: 'Próximamente', vat: 'IVA incluido', buy: 'Comprar ahora', add: 'Añadir al carrito', trust: ['Recolectado a más de 5.000 m', 'Analizado en Dinamarca', 'Informe de laboratorio por lote'], ingredient: 'Ingrediente', amount: 'Cantidad', how: 'Modo de uso', storage: 'Conservación', caution: 'Advertencias', lab: 'Resultados de laboratorio', labText: 'Cada lote lo analiza un laboratorio independiente: metales pesados, calidad y ácido fúlvico. Busca tu número de lote en nuestra página Resultados de laboratorio.' },
  ar: { step: 'الخطوة', nothing: 'لا شيء مضاف', images: 'صور المنتج', shop: 'المتجر', soon: 'قريباً', vat: 'شامل الضريبة', buy: 'اشترِ الآن', add: 'أضف إلى السلة', trust: ['يُجمع فوق 5000 متر', 'فُحص في الدنمارك', 'تقرير مخبري لكل دفعة'], ingredient: 'المكوّن', amount: 'الكمية', how: 'طريقة الاستخدام', storage: 'الحفظ', caution: 'تحذيرات', lab: 'نتائج المختبر', labText: 'يفحص مختبر مستقل كل دفعة للمعادن الثقيلة والجودة وحمض الفولفيك. ابحث عن رقم دفعتك في صفحة نتائج المختبر.' },
};
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { useCart } from '@/lib/cart';
import { formatMoney } from '@/lib/shopify';
import Accordion from './Accordion';
import PurchaseBox from './PurchaseBox';
import { SUBSCRIBE_PCT } from '@/lib/subscription';
import { Arrow } from './Arrow';
import { Icon } from './Icons';
import RealIcon from './RealIcon';
import Im8ProductExtras from './Im8ProductExtras';
import Im8Rating from './Im8Rating';
import RatingLine from './RatingLine';
import NutritionLabel from './NutritionLabel';
import { FORMULA_KEYS } from '@/lib/labdata';
import { howToSteps } from './HowToTabs';
import { kindOf } from '@/lib/benefits';
import { useLang } from './LangProvider';

// Icon for each fact in the stats banner: minerals, fulvic acid, then size.
function factIcon(i, value, kind) {
  if (i === 0) return 'crystal';
  if (i === 1) return 'flask';
  if (/ml/.test(value)) return 'dropper';
  if (/\bg\b|\dg/.test(value)) return 'scale';
  return kind === 'capsules' ? 'capsule' : 'calendar';
}

// Product pages that open on an alcove display (same set as the home
// collection): each product's own arch, centred, on the travertine shelf.
const STAGE = {
  'shilajit-gold-resin': '/images/pdp/gold-resin/stage.webp',
  'shilajit-silver-resin': '/images/pdp/silver-resin/stage.webp',
  'shilajit-gummies': '/images/pdp/gummies/stage.webp',
  'shilajit-drops': '/images/pdp/drops/stage.webp',
  'shilajit-capsules': '/images/pdp/capsules/stage.webp',
};
// Position in the collection, shown on the Skardu strip ("N° 01 / 05").
const COLLECTION = ['shilajit-gold-resin', 'shilajit-silver-resin', 'shilajit-gummies', 'shilajit-drops', 'shilajit-capsules'];

// Gold engraved ridge that runs along the bottom of the Skardu strip.
function Ridge() {
  return (
    <svg className="sk-ridge" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="skg" x1="0" x2="1">
          <stop offset="0" stopColor="#cca25e" stopOpacity="0" />
          <stop offset=".18" stopColor="#cca25e" />
          <stop offset=".5" stopColor="#eed9a6" />
          <stop offset=".82" stopColor="#cca25e" />
          <stop offset="1" stopColor="#cca25e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 74 L120 62 L190 68 L300 44 L360 54 L470 30 L540 46 L620 38 L700 14 L760 30 L830 22 L920 44 L1000 36 L1090 54 L1170 42 L1260 60 L1340 56 L1440 70" fill="none" stroke="url(#skg)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <path d="M0 80 L160 72 L260 76 L380 62 L470 68 L580 56 L690 64 L800 52 L910 62 L1020 58 L1130 68 L1250 66 L1440 78" fill="none" stroke="url(#skg)" strokeWidth=".8" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
// Wrap the place name in the title so it can sit in gold italics.
const markSkardu = (txt) => {
  const m = txt.match(/(Skardu|Himalayan|Himalaya|الهيمالايا|سکردو|سكردو)/);
  if (!m) return txt;
  const i = m.index;
  return <>{txt.slice(0, i)}<em>{m[0]}</em>{txt.slice(i + m[0].length)}</>;
};
const ALC = {
  en: { eyebrow: 'The Skardu Collection', withSub: '{p} with Subscribe & Save', guarantee: '60-day money-back guarantee', place: 'Skardu, Pakistan · above 5,000 m', view: 'View the collection' },
  da: { eyebrow: 'Skardu-kollektionen', withSub: '{p} med Abonnér & Spar', guarantee: '60 dages penge-tilbage-garanti', place: 'Skardu, Pakistan · over 5.000 m', view: 'Se kollektionen' },
  de: { eyebrow: 'Die Skardu-Kollektion', withSub: '{p} mit Abo & Sparen', guarantee: '60 Tage Geld-zurück-Garantie', place: 'Skardu, Pakistan · über 5.000 m', view: 'Zur Kollektion' },
  fr: { eyebrow: 'La collection Skardu', withSub: '{p} avec l’abonnement', guarantee: 'Garantie satisfait ou remboursé 60 jours', place: 'Skardu, Pakistan · au-delà de 5 000 m', view: 'Voir la collection' },
  es: { eyebrow: 'La colección Skardu', withSub: '{p} con suscripción', guarantee: 'Garantía de devolución de 60 días', place: 'Skardu, Pakistán · más de 5.000 m', view: 'Ver la colección' },
  ar: { eyebrow: 'مجموعة سكردو', withSub: '{p} مع الاشتراك والتوفير', guarantee: 'ضمان استرداد المال لمدة 60 يوماً', place: 'سكردو، باكستان · فوق 5000 م', view: 'عرض المجموعة' },
};

// Small icon per formula row (same order as lib/products.js).
// How-to step icons: the measuring step shows the spoon.
const STEP_ICON = { jar: 'spoon' };
const GAL = {
  en: { prev: 'Previous image', next: 'Next image', zoom: 'Enlarge image', close: 'Close' },
  da: { prev: 'Forrige billede', next: 'Næste billede', zoom: 'Forstør billede', close: 'Luk' },
  de: { prev: 'Vorheriges Bild', next: 'Nächstes Bild', zoom: 'Bild vergrößern', close: 'Schließen' },
  fr: { prev: 'Image précédente', next: 'Image suivante', zoom: 'Agrandir l’image', close: 'Fermer' },
  es: { prev: 'Imagen anterior', next: 'Imagen siguiente', zoom: 'Ampliar imagen', close: 'Cerrar' },
  ar: { prev: 'الصورة السابقة', next: 'الصورة التالية', zoom: 'تكبير الصورة', close: 'إغلاق' },
};
const GUIDE = { en: 'See the full guide', da: 'Se hele vejledningen', de: 'Zur ganzen Anleitung', fr: 'Voir le guide complet', es: 'Ver la guía completa', ar: 'عرض الدليل الكامل' };

export default function ProductView({ product }) {
  const root = useRef(null);
  const { addItem, buyNow, busy } = useCart();
  const t0 = useT(T);
  const lang = useLang();
  const kind = kindOf(product.handle);
  const steps = howToSteps(lang, kind);

  // First slide is the clean packshot, then the packaging photos.
  const stage = STAGE[product.handle];
  const a0 = useT(ALC);
  const him = isHimalayan(product.handle);
  const t = him ? localizeOrigin(t0, lang) : t0;
  const a = him ? localizeOrigin(a0, lang) : a0;
  const slides = [
    stage ? { src: stage, alt: product.imageAlt, cutout: false } : { src: product.image, alt: product.imageAlt, cutout: product.cutout },
    ...(product.gallery || []).map((g) => ({ ...g, cutout: false })),
  ];
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const swipe = useRef(null);
  const strip = useRef(null);
  const [more, setMore] = useState(false);
  const [less, setLess] = useState(false);
  // Show a "next" arrow at the end of the thumbnail strip while more thumbnails are hidden.
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const check = () => {
      setMore(Math.abs(el.scrollLeft) + el.clientWidth < el.scrollWidth - 6);
      setLess(Math.abs(el.scrollLeft) > 6);
    };
    check();
    el.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => { el.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, [slides.length]);
  const g = useT(GAL);
  const slide = slides[index];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.3 } })
        .from('.pdp-media', { clipPath: 'inset(10% 10% 10% 10% round 60px)', duration: 1.4 })
        .from('.pdp-media img', { scale: 1.15, y: 30, duration: 1.8 }, '<')
        .from('.pdp-thumbs', { y: 16, opacity: 0, duration: 0.9 }, 0.5)
        .from('.pdp-info h1 .line > span', { yPercent: 115 }, 0.3)
        .from('.pdp-info > *:not(h1)', { y: 20, opacity: 0, stagger: 0.06 }, 0.45);
    },
    { scope: root }
  );

  const show = (i) => {
    if (i === index) return;
    setIndex(i);
    if (prefersReducedMotion()) return;
    requestAnimationFrame(() =>
      gsap.fromTo(root.current.querySelector('.pdp-media img'), { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out' })
    );
  };

  const details = [
    product.storage && { q: t.storage, a: product.storage },
    product.caution && { q: t.caution, a: product.caution },
    { q: t.lab, a: t.labText },
  ].filter(Boolean);

  const f = product.formula;

  // On the alcove layout the edition sits on its own line in gold italics,
  // e.g. "Shilajit Resin" / "Himalayan Gold Edition" (the edition is the first part of the subtitle).
  const edition = (product.subtitle || '').split(' · ')[0];
  const titleParts = stage && edition && product.title.endsWith(edition) && product.title.length > edition.length
    ? [product.title.slice(0, -edition.length).trim(), edition]
    : null;

  return (
    <section className={`pdp${stage ? ' pdp--alcove' : ''}`} ref={root}>
      {stage && (
        <div className="sk-strip">
          <span className="sk-no" dir="ltr">N° {String(COLLECTION.indexOf(product.handle) + 1).padStart(2, '0')}<i> / {String(COLLECTION.length).padStart(2, '0')}</i></span>
          <div className="sk-mid">
            <span className="sk-place">{a.place}</span>
            <p className="sk-title">{markSkardu(a.eyebrow)}</p>
          </div>
          <span aria-hidden="true" />
          <Ridge />
        </div>
      )}
      <div className="container pdp-grid">
        <div className="pdp-gallery">
          <div
            className={`pdp-media ${slide.cutout ? 'cutout' : 'photo'}${stage && index === 0 ? ' is-stage' : ''}`}
            onClick={() => setZoom(true)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoom(true); } }}
            role="button"
            tabIndex={0}
            aria-label={g.zoom}
            onTouchStart={(e) => { swipe.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (swipe.current == null || slides.length < 2) return;
              const dx = e.changedTouches[0].clientX - swipe.current;
              swipe.current = null;
              if (Math.abs(dx) > 45) show((index + (dx < 0 ? 1 : -1) + slides.length) % slides.length);
            }}
          >
            <img key={slide.src} src={slide.src} alt={slide.alt} width="1216" height="1200" decoding="async" fetchPriority="high" />
            {stage && (
              <span className="pdp-tag">
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 16 5v4.6c0 3.8-2.6 6.6-6 7.9-3.4-1.3-6-4.1-6-7.9V5z" /><path d="m7.2 10 2 2 3.8-4" /></svg>
                {a.guarantee}
              </span>
            )}
          </div>
          {slides.length > 1 && (
            <div className="pdp-thumbs-wrap">
            <div className="pdp-thumbs" role="tablist" aria-label={t.images} ref={strip}>
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={s.alt}
                  className={`${i === index ? 'on' : ''} ${s.cutout ? 'is-cut' : ''}`}
                  onClick={() => show(i)}
                >
                  <img src={s.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            {less && (
              <button type="button" className="pdp-thumbs-prev" aria-label={g.prev} onClick={() => strip.current?.scrollBy({ left: (document.dir === 'rtl' ? 1 : -1) * 160, behavior: 'smooth' })}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
              </button>
            )}
            {more && (
              <button type="button" className="pdp-thumbs-next" aria-label={g.next} onClick={() => strip.current?.scrollBy({ left: (document.dir === 'rtl' ? -1 : 1) * 160, behavior: 'smooth' })}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
              </button>
            )}
            </div>
          )}
          <div className="pdp-after">
            <NutritionLabel product={product} kind={kind} />
            <RatingLine className="pdp-rate-m" />
          </div>
        </div>
        <div className="pdp-info">
          <p className="crumb pdp-crumb-m">
            <Link href="/shop/">{t.shop}</Link> / {product.title}
          </p>
          <RatingLine className="pdp-rate-top" />
          <h1>
            <span className="line"><span>{titleParts ? <>{titleParts[0]} <em>{titleParts[1]}</em></> : product.title}</span></span>
          </h1>
          <div className="v-im8"><Im8Rating /></div>
          <p className="sub">{product.subtitle}</p>
          <p className="price">
            {product.amount != null ? formatMoney(product.amount, product.currency) : product.price || t.soon} <span className="vat">{t.vat}</span>
            {stage && product.amount != null && <span className="pdp-subtag">{a.withSub.replace('{p}', formatMoney(Math.round(product.amount * (1 - SUBSCRIBE_PCT / 100) * 100) / 100, product.currency))}</span>}
          </p>
          <p className="desc">{product.description}</p>
          {product.amount != null ? (
            <PurchaseBox product={product} />
          ) : (
            <div className="pdp-actions">
              <button className="btn gold block" onClick={() => buyNow(product.variantId)} disabled={busy}>
                {t.buy} <Arrow />
              </button>
              <button className="btn outline block" onClick={() => addItem(product.variantId)} disabled={busy}>
                {t.add}
              </button>
            </div>
          )}
          <Im8ProductExtras handle={product.handle} />
          <div className="pdp-trust">
            {t.trust.map((x) => <span key={x}>{x}</span>)}
          </div>
          {f && (
            <div className={`pdp-band pdp-ing ${f.rows.length === 1 ? 'single' : ''}`}>
              <div className="band-head">
                <span className="band-ico"><RealIcon name="leaf" size={26} /></span>
                <h2>{f.title}</h2>
                <span className="band-tag">{f.serving}</span>
              </div>
              {f.rows.length === 1 ? (
                <div className="ing-single">
                  <span className="ing-jar"><RealIcon name="jar" size={40} /></span>
                  <div>
                    <strong>{f.rows[0][0]}</strong>
                    <span>{t.nothing}</span>
                  </div>
                  <b><bdi>{f.rows[0][1]}</bdi></b>
                </div>
              ) : (
                <ul className="ing-list" aria-label={`${t.ingredient} / ${t.amount}`}>
                  {f.rows.map(([n, a], i) => (
                    <li key={n}>
                      <span className="ing-ico"><RealIcon name={(FORMULA_KEYS[kind] || [])[i] || 'leaf'} size={26} /></span>
                      <span className="ing-name">{n}</span>
                      <span className="ing-dots" aria-hidden="true" />
                      <b><bdi>{a}</bdi></b>
                    </li>
                  ))}
                </ul>
              )}
              {f.note && <p className="band-note">*{f.note}</p>}
            </div>
          )}
          {steps && (
            <div className="pdp-band pdp-how">
              <div className="band-head">
                <span className="band-ico"><RealIcon name="clock" size={26} /></span>
                <h2>{t.how}</h2>
              </div>
              <ol className="band-steps">
                {steps.map(([icon, title, text], i) => (
                  <li key={title}>
                    <span className="bs-ico"><RealIcon name={STEP_ICON[icon] || icon} size={32} /><i>{i + 1}</i></span>
                    <span className="bs-txt"><strong>{title}</strong><span>{text}</span></span>
                  </li>
                ))}
              </ol>
              {product.directions && <p className="band-note how-dir"><Icon name="shield" size={14} /> {product.directions}</p>}
              <div className="how-more"><Link href={`/how-to-use/#${kind}`} className="btn outline">{GUIDE[lang] || GUIDE.en} <Arrow /></Link></div>
            </div>
          )}
          <div className="faq-list">
            <Accordion items={details} idPrefix="pdp" />
          </div>
        </div>
      </div>
      {zoom && <ImageLightbox slides={slides} index={index} onIndex={setIndex} onClose={() => setZoom(false)} labels={g} />}
    </section>
  );
}
