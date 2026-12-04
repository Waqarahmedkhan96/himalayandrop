// Ingredients page hero: deep burgundy, a fine gold mountain line, and a raw shilajit stone with
// Himalayan herbs along the bottom. Title on the left, one short paragraph on the right.
import { ridgePoints, toLine } from '@/lib/mountains';
import { tr } from '@/lib/i18n';

const COPY = {
  en: { eyebrow: 'Pure. Potent. Premium.', title: 'Every ingredient, openly listed', text: 'What is in each product and how much, in one place.' },
  da: { eyebrow: 'Ren. Kraftfuld. Premium.', title: 'Hver ingrediens, åbent oplistet', text: 'Hvad der er i hvert produkt, og hvor meget, samlet ét sted.' },
  de: { eyebrow: 'Rein. Kraftvoll. Premium.', title: 'Jeder Inhaltsstoff, offen aufgelistet', text: 'Was in jedem Produkt steckt und wie viel, an einem Ort.' },
  fr: { eyebrow: 'Pur. Puissant. Premium.', title: 'Chaque ingrédient, listé en toute transparence', text: 'Ce que contient chaque produit, et en quelle quantité, au même endroit.' },
  es: { eyebrow: 'Puro. Potente. Premium.', title: 'Cada ingrediente, a la vista', text: 'Qué lleva cada producto y en qué cantidad, en un solo lugar.' },
  ar: { eyebrow: 'نقي. فعّال. فاخر.', title: 'كل مكوّن، معروض بوضوح', text: 'ما يحتويه كل منتج وبأي كمية، في مكان واحد.' },
};

export default function IngredientsHero({ lang }) {
  const c = tr(COPY, lang);
  const lines = [toLine(ridgePoints(7, 170, 120, 5)), toLine(ridgePoints(19, 195, 85, 6))];
  return (
    <section className="ih">
      <div className="ih-card">
        <svg className="ih-lines" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
          {lines.map((d, i) => (
            <path key={i} d={d} pathLength="1" fill="none" stroke="#cca25e" strokeOpacity={i ? 0.35 : 0.85} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="ih-copy">
          <p className="ih-eyebrow">{c.eyebrow}</p>
          <h1>{c.title}</h1>
        </div>
        <p className="ih-text">{c.text}</p>
        <img className="ih-stone" src="/images/ingredients/hero-strip.webp" alt="" width="1895" height="330" decoding="async" fetchPriority="high" />
      </div>
    </section>
  );
}
