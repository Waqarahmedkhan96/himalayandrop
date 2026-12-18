'use client';
// Right-hand panel of the Shop menu: a live preview of the product the visitor
// points at on the left (the Gold Edition when nothing is pointed at).
import Link from './LLink';
import { useLang } from './LangProvider';
import { Arrow } from './Arrow';

const PREVIEW = {
  '/shop/': { img: '/images/collection-lineup.webp', wide: true },
  '/products/shilajit-gold-resin/': { img: '/images/pack-gold.webp', wide: true },
  '/products/shilajit-silver-resin/': { img: '/images/pdp/silver-resin/pack-front.webp' },
  '/products/shilajit-gummies/': { img: '/images/pdp/gummies/pack-front.webp' },
  '/products/shilajit-drops/': { img: '/images/pdp/drops/pack-front.webp' },
  '/products/shilajit-capsules/': { img: '/images/pdp/capsules/pack-front.webp' },
  '/bundles/': { img: '/images/bundles/summit-set.webp', wide: true },
};

const T = {
  en: {
    preview: {
      '/shop/': ['The collection', 'The full collection', 'Resin, gummies, drops and capsules from Skardu.', 'Shop all products'],
      '/products/shilajit-gold-resin/': ['Gold Edition · 30 g', 'Shilajit Resin Himalayan Gold Edition', 'One ingredient, one origin: Skardu, above 5,000 m.', 'Discover'],
      '/products/shilajit-silver-resin/': ['Premium Skardu · 30 g', 'Shilajit Resin Premium Skardu', 'The Skardu Collection, from the same high valleys.', 'Discover'],
      '/products/shilajit-gummies/': ['Gold Edition · Strawberry', 'Aura Gummies', 'Gold Edition shilajit in a strawberry gummy.', 'Discover'],
      '/products/shilajit-drops/': ['Elderberry · 30 ml', 'Élan Drops', 'A few drops in warm water, every morning.', 'Discover'],
      '/products/shilajit-capsules/': ['Daily formula · 60', 'Vigor Capsules', 'Our daily formula in an easy capsule.', 'Discover'],
      '/bundles/': ['Bundles', 'Build a ritual, pay less', 'Pair a resin with gummies, drops or capsules.', 'See all bundles'],
    },
  },
  da: {
    preview: {
      '/shop/': ['Kollektionen', 'Hele kollektionen', 'Resin, vingummi, dråber og kapsler fra Skardu.', 'Se alle produkter'],
      '/products/shilajit-gold-resin/': ['Gold Edition · 30 g', 'Shilajit Resin Himalayan Gold Edition', 'Én ingrediens, én oprindelse: Skardu, over 5.000 m.', 'Se mere'],
      '/products/shilajit-silver-resin/': ['Premium Skardu · 30 g', 'Shilajit Resin Premium Skardu', 'Skardu-kollektionen, fra de samme høje dale.', 'Se mere'],
      '/products/shilajit-gummies/': ['Gold Edition · Jordbær', 'Aura Vingummi', 'Gold Edition-shilajit i en vingummi med jordbær.', 'Se mere'],
      '/products/shilajit-drops/': ['Hyldebær · 30 ml', 'Élan Dråber', 'Et par dråber i varmt vand hver morgen.', 'Se mere'],
      '/products/shilajit-capsules/': ['Daglig formel · 60', 'Vigor Kapsler', 'Vores daglige formel i en nem kapsel.', 'Se mere'],
      '/bundles/': ['Sæt', 'Byg et ritual, betal mindre', 'Kombinér resin med vingummi, dråber eller kapsler.', 'Se alle sæt'],
    },
  },
};

function Preview({ t, hover }) {
  const key = PREVIEW[hover] ? hover : '/products/shilajit-gold-resin/';
  const [k, h, s, cta] = t.preview[key];
  const p = PREVIEW[key];
  return (
    <Link href={key} className="nav-feature nfx nfx-a">
      <span className={`nfx-stage ${p.wide ? 'wide' : ''}`} key={key}>
        <img src={p.img} alt="" />
      </span>
      <span className="nfx-in" key={key + 't'}>
        <small>{k}</small>
        <strong>{h}</strong>
        <span>{s}</span>
      </span>
      <em>{cta} <Arrow size={12} /></em>
    </Link>
  );
}

export default function NavFeature({ hover }) {
  const lang = useLang();
  return <Preview t={T[lang] || T.en} hover={hover} />;
}
