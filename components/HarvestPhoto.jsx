'use client';
// Product page (resins only): one calm photograph with the harvest altitude and place on it.
// Photos: public/images/authentic. No testing or purification claims here, by design.
import { useLang } from './LangProvider';

const T = {
  en: {
    label: 'Harvest altitude', line: 'Hand-collected from high mountain rock.',
    skardu: { num: '5,000', place: 'Skardu, Pakistan', alt: 'Karakoram peaks lit by the morning sun above Skardu' },
    himalaya: { num: '3,500', place: 'The Himalayas', alt: 'Mountain ridges at sunset in the Himalayas' },
  },
  da: {
    label: 'Høsthøjde', line: 'Samlet i hånden fra højtliggende bjergklipper.',
    skardu: { num: '5.000', place: 'Skardu, Pakistan', alt: 'Karakoram-tinder i morgensol over Skardu' },
    himalaya: { num: '3.500', place: 'Himalaya', alt: 'Bjergrygge ved solnedgang i Himalaya' },
  },
};

export default function HarvestPhoto({ handle }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const hi = handle === 'shilajit-gold-resin';
  const d = hi ? t.himalaya : t.skardu;
  return (
    <section className="hvp" aria-label={`${t.label}: ${d.num} m, ${d.place}`}>
      <figure className="hvp-card">
        <img className="hvp-img" src={hi ? '/images/authentic/himalaya.webp' : '/images/authentic/skardu.webp'} alt={d.alt} width="1536" height="1024" loading="lazy" decoding="async" />
        <figcaption className="hvp-cap">
          <span className="hvp-label">{t.label}</span>
          <strong className="hvp-num"><bdi>{d.num}</bdi><small>m</small></strong>
          <span className="hvp-rule" aria-hidden="true" />
          <span className="hvp-place">{d.place}</span>
          <span className="hvp-line">{t.line}</span>
        </figcaption>
      </figure>
    </section>
  );
}
