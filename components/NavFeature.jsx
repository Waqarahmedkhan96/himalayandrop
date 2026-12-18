'use client';
// Right-hand panel of the Shop menu: a live preview of the product the visitor
// points at on the left (the Gold Edition when nothing is pointed at).
import Link from './LLink';
import { useLang } from './LangProvider';

const PREVIEW = {
  '/shop/': { img: '/images/nav/all-jars.webp', wide: true },
  '/products/shilajit-gold-resin/': { img: '/images/pdp/gold-resin/pack-front.webp', jar: true },
  '/products/shilajit-silver-resin/': { img: '/images/pdp/silver-resin/pack-front.webp', jar: true },
  '/products/shilajit-gummies/': { img: '/images/pdp/gummies/pack-front.webp' },
  '/products/shilajit-drops/': { img: '/images/pdp/drops/pack-front.webp' },
  '/products/shilajit-capsules/': { img: '/images/pdp/capsules/pack-front.webp' },
  '/bundles/': { img: '/images/bundles/viking-box.webp', photo: true },
};

// [small gold line, name, one short line]
const T = {
  en: {
    '/shop/': ['The Collection', 'Himalayan Drop', 'Five rituals. One origin: Skardu.'],
    '/products/shilajit-gold-resin/': ['Gold Edition · 30 g', 'Himalayan Shilajit', 'Nature’s rare mineral resin, refined into a daily ritual.'],
    '/products/shilajit-silver-resin/': ['Premium Edition · 30 g', 'Skardu Shilajit', 'From the heights of Skardu, in its purest form.'],
    '/products/shilajit-gummies/': ['7-in-1 Formula · 60 Gummies', 'Aura Gummies', 'Seven ingredients. One strawberry gummy.'],
    '/products/shilajit-drops/': ['7-in-1 Formula · 30 ml', 'Élan Drops', 'A refined liquid ritual, with elderberry.'],
    '/products/shilajit-capsules/': ['7-in-1 Formula · 60 Capsules', 'Vigor Capsules', 'Seven ingredients. One purposeful capsule.'],
    '/bundles/': ['Curated Collections', 'Himalayan Drop Bundles', 'Your essentials, thoughtfully paired.'],
  },
  da: {
    '/shop/': ['Kollektionen', 'Himalayan Drop', 'Fem ritualer. Én oprindelse: Skardu.'],
    '/products/shilajit-gold-resin/': ['Gold Edition · 30 g', 'Himalaya-shilajit', 'Naturens sjældne mineralresin, forfinet til et dagligt ritual.'],
    '/products/shilajit-silver-resin/': ['Premium Edition · 30 g', 'Skardu-shilajit', 'Fra Skardus højder, i sin reneste form.'],
    '/products/shilajit-gummies/': ['7-i-1-formel · 60 vingummier', 'Aura Vingummi', 'Syv ingredienser. Én vingummi med jordbær.'],
    '/products/shilajit-drops/': ['7-i-1-formel · 30 ml', 'Élan Dråber', 'Et forfinet flydende ritual med hyldebær.'],
    '/products/shilajit-capsules/': ['7-i-1-formel · 60 kapsler', 'Vigor Kapsler', 'Syv ingredienser. Én målrettet kapsel.'],
    '/bundles/': ['Kuraterede kollektioner', 'Himalayan Drop-sæt', 'Dine favoritter, omhyggeligt samlet.'],
  },
};

function Preview({ t, hover }) {
  const key = PREVIEW[hover] ? hover : '/products/shilajit-gold-resin/';
  const [k, h, s] = t[key];
  const p = PREVIEW[key];
  return (
    <Link href={key} className="nav-feature nfx nfx-a">
      <span className={`nfx-stage ${p.wide ? 'wide' : ''} ${p.jar ? 'jar' : ''} ${p.photo ? 'photo' : ''}`} key={key}>
        <img src={p.img} alt="" />
      </span>
      <span className="nfx-in" key={key + 't'}>
        <small>{k}</small>
        <strong>{h}</strong>
        <span>{s}</span>
      </span>
    </Link>
  );
}

export default function NavFeature({ hover }) {
  const lang = useLang();
  return <Preview t={T[lang] || T.en} hover={hover} />;
}
