// Ingredients page hero: deep burgundy, a fine gold mountain line, and a raw shilajit stone with
// Himalayan herbs along the bottom. Title on the left, one short paragraph on the right.
import { ridgePoints, toLine } from '@/lib/mountains';
import { tr } from '@/lib/i18n';

const COPY = {
  en: { eyebrow: 'Pure. Potent. Premium.', title: 'Trusted Ingredients, Thoughtfully Formulated', text: 'Our premium formulations bring together carefully selected ingredients, each listed in full with its amount.' },
  da: { eyebrow: 'Ren. Kraftfuld. Premium.', title: 'Pålidelige ingredienser, omhyggeligt sammensat', text: 'Vores premiumformuleringer samler nøje udvalgte ingredienser, hver især opført i sin helhed med mængde.' },
  de: { eyebrow: 'Rein. Kraftvoll. Premium.', title: 'Vertrauenswürdige Inhaltsstoffe, sorgfältig komponiert', text: 'Unsere Premium-Rezepturen vereinen sorgfältig ausgewählte Inhaltsstoffe, jeweils vollständig mit Menge aufgeführt.' },
  fr: { eyebrow: 'Pur. Puissant. Premium.', title: 'Des ingrédients de confiance, formulés avec soin', text: 'Nos formules premium réunissent des ingrédients soigneusement choisis, chacun listé en détail avec sa quantité.' },
  es: { eyebrow: 'Puro. Potente. Premium.', title: 'Ingredientes de confianza, formulados con cuidado', text: 'Nuestras formulaciones premium reúnen ingredientes cuidadosamente seleccionados, cada uno con su cantidad indicada.' },
  ar: { eyebrow: 'نقي. فعّال. فاخر.', title: 'مكونات موثوقة، مركّبة بعناية', text: 'تجمع تركيباتنا الفاخرة مكونات مختارة بعناية، يُذكر كل منها بالتفصيل مع كميته.' },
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
