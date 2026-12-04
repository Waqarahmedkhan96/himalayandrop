// Ingredients page hero: deep burgundy, a fine gold mountain line, and a raw shilajit stone with
// Himalayan herbs along the bottom. Title on the left, one short paragraph on the right.
import { ridgePoints, toLine } from '@/lib/mountains';
import { tr } from '@/lib/i18n';

const COPY = {
  en: { eyebrow: 'Pure. Potent. Premium.', title: 'Trusted Ingredients, Thoughtfully Formulated for Everyday Wellness', text: 'Our premium formulations are developed with Ayurvedic expertise, bringing together carefully selected ingredients to support your daily wellness and mindful routine.' },
  da: { eyebrow: 'Ren. Kraftfuld. Premium.', title: 'Pålidelige ingredienser, omhyggeligt sammensat til hverdagens velvære', text: 'Vores premiumformuleringer er udviklet med ayurvedisk ekspertise og samler nøje udvalgte ingredienser, der støtter dit daglige velvære og din bevidste rutine.' },
  de: { eyebrow: 'Rein. Kraftvoll. Premium.', title: 'Vertrauenswürdige Inhaltsstoffe, sorgfältig komponiert für das tägliche Wohlbefinden', text: 'Unsere Premium-Rezepturen entstehen mit ayurvedischem Fachwissen und vereinen sorgfältig ausgewählte Inhaltsstoffe, die dein tägliches Wohlbefinden und deine achtsame Routine unterstützen.' },
  fr: { eyebrow: 'Pur. Puissant. Premium.', title: 'Des ingrédients de confiance, formulés avec soin pour le bien-être au quotidien', text: 'Nos formules premium sont développées avec une expertise ayurvédique et réunissent des ingrédients soigneusement choisis pour accompagner votre bien-être quotidien et votre routine consciente.' },
  es: { eyebrow: 'Puro. Potente. Premium.', title: 'Ingredientes de confianza, formulados con cuidado para el bienestar diario', text: 'Nuestras formulaciones premium se desarrollan con experiencia ayurvédica y reúnen ingredientes cuidadosamente seleccionados para acompañar tu bienestar diario y tu rutina consciente.' },
  ar: { eyebrow: 'نقي. فعّال. فاخر.', title: 'مكونات موثوقة، مركّبة بعناية من أجل العافية اليومية', text: 'تم تطوير تركيباتنا الفاخرة بخبرة أيورفيدية، لتجمع مكونات مختارة بعناية تدعم عافيتك اليومية وروتينك الواعي.' },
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
