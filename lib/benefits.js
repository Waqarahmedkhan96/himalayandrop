// Benefits + "vs the market" content for each product family.
// Wording note: in the EU (incl. Denmark), food supplements may only make
// health claims that are authorised, and shilajit has none. The English and
// Danish cards below were rewritten to name the benefits of shilajit, using
// only "traditionally used", "studied for" and "early research". That is
// still health wording next to a product, so have it checked by a regulatory
// adviser before it goes live. The other languages (benefits-i18n.js) still
// describe the product, its origin and its quality, and keep their old icons.

import { benefitText } from './benefits-i18n';
import { benefitItems } from './benefit-items';

// Icons the other languages keep, in item order (their text has not changed).
const legacyIcons = {
  resin: ['pin', 'mountain', 'jar', 'flask', 'sun'],
  gummies: ['berry', 'leaf', 'flask', 'box', 'shield'],
  drops: ['berry', 'drop', 'leaf', 'sun', 'shield'],
  capsules: ['capsule', 'flask', 'leaf', 'box', 'shield'],
};

export const kinds = [
  { key: 'resin', label: 'Resin', thumb: '/images/thumbs/pack-gold.webp', image: '/images/pack-gold.webp', href: '/products/shilajit-gold-resin/' },
  { key: 'gummies', label: 'Gummies', thumb: '/images/thumbs/pack-gummies.webp', image: '/images/pack-gummies.webp', href: '/products/shilajit-gummies/' },
  { key: 'drops', label: 'Drops', thumb: '/images/thumbs/pack-drops.webp', image: '/images/pack-drops.webp', href: '/products/shilajit-drops/' },
  { key: 'capsules', label: 'Capsules', thumb: '/images/thumbs/pack-capsules.webp', image: '/images/pack-capsules.webp', href: '/products/shilajit-capsules/' },
];

// The four benefits of shilajit shown on every product, then one benefit
// that is specific to the format. Each states what shilajit is traditionally
// used for or what research has looked at, never a promise.
const shilajitBenefits = [
  { icon: 'bolt', title: 'Energy and stamina', text: 'Traditionally used to support vitality. Studied for muscle fatigue.' },
  { icon: 'user', title: 'Male vitality', text: 'Early studies looked at testosterone levels in healthy men.' },
  { icon: 'bone', title: 'Bone health', text: 'Studied for slowing bone density loss after menopause.' },
  { icon: 'brain', title: 'Mental clarity', text: 'Early research on fulvic acid and the ageing brain.' },
];

export const benefits = {
  resin: {
    title: 'Shilajit Resin',
    tagline: 'One ingredient. One origin.',
    items: [
      ...shilajitBenefits,
      { icon: 'flask', title: 'Pure resin, fully measured', text: 'Fulvic acid and 85+ minerals, measured on every batch.' },
    ],
  },
  gummies: {
    title: 'Shilajit Gummies',
    tagline: 'Himalayan Gold Edition, ready to go.',
    items: [
      ...shilajitBenefits,
      { icon: 'berry', title: 'Easy to take daily', text: '500 mg of shilajit per serving of two strawberry gummies.' },
    ],
  },
  drops: {
    title: 'Shilajit Drops',
    tagline: 'Three drops, in a moment.',
    items: [
      ...shilajitBenefits,
      { icon: 'drop', title: 'Measured in three drops', text: 'A gold glass dropper, with a light elderberry flavour.' },
    ],
  },
  capsules: {
    title: 'Shilajit Capsules',
    tagline: 'Daily Wellness Formula.',
    items: [
      ...shilajitBenefits,
      { icon: 'capsule', title: 'No taste, no fuss', text: '500 mg of shilajit in two capsules, taken with water.' },
    ],
  },
};

// "Ours vs the market". Market column describes common practices, hedged
// with "often", never a named competitor.
export const comparison = {
  resin: [
    ['Origin', 'Harvested in Skardu, Pakistan, above 5,000 m', 'Region and altitude rarely named'],
    ['Fulvic acid', '83.1 % fulvic acid, measured on every batch', '20–75 % where stated, often not listed'],
    ['Ingredients', '100 % shilajit resin, nothing added', 'Fillers or carriers are sometimes added'],
    ['Purification', 'Dissolved in pure water and filtered several times', 'Purification method rarely explained'],
    ['Drying', 'Sun-dried slowly, for up to 60 days', 'Often dried quickly with heat'],
    ['Testing', 'Every batch lab-tested: heavy metals, quality, fulvic acid %', 'Testing vague, or results not shared'],
    ['Transparency', 'Batch number on every box, report on request', 'Batch traceability often missing'],
  ],
  gummies: [
    ['Shilajit', '500 mg of Skardu shilajit in every 2 gummies', '150–400 mg, origin often not named'],
    ['Fulvic acid', '83.1 % fulvic acid in the shilajit we use', '20–75 % where stated, often not listed'],
    ['L-citrulline', '200 mg in every serving', 'Rarely included'],
    ['Panax ginseng', '100 mg, standardised to 5 % ginsenosides', 'Rarely included'],
    ['Black seed', '100 mg in every serving', 'Rarely included'],
    ['Sea moss', '50 mg in every serving', 'Rarely included'],
    ['Zinc', '4 mg in every serving, 40 % NRV', 'Sometimes, about 3 mg'],
    ['Selenium', '40 mcg in every serving, 72 % NRV', 'Rarely included'],
  ],
  drops: [
    ['Shilajit', '250 mg of Skardu shilajit in every 3–4 drops', 'Varies; amount per drop often not stated'],
    ['Fulvic acid', '83.1 % fulvic acid in the shilajit we use', '20–75 % where stated, often not listed'],
    ['L-citrulline', '100 mg in every serving', 'Rarely included'],
    ['Panax ginseng', '50 mg, standardised to 5 % ginsenosides', 'Rarely included'],
    ['Black seed extract', '50 mg in every serving', 'Rarely included'],
    ['Sea moss', '25 mg in every serving', 'Rarely included'],
    ['Zinc', '2 mg in every serving, 20 % NRV', 'Rarely included'],
    ['Selenium', '20 mcg in every serving, 36 % NRV', 'Rarely included'],
  ],
  capsules: [
    ['Shilajit', '500 mg of Skardu shilajit in every 2 capsules', '250–1,000 mg, origin often not named'],
    ['Fulvic acid', '83.1 % fulvic acid in the shilajit we use', '20–75 % where stated, often not listed'],
    ['L-citrulline', '200 mg in every serving', 'Rarely included'],
    ['Panax ginseng', '100 mg, standardised to 5 % ginsenosides', 'Rarely included'],
    ['Black seed', '100 mg in every serving', 'Rarely included'],
    ['Sea moss', '50 mg in every serving', 'Rarely included'],
    ['Zinc', '4 mg in every serving, 40 % NRV', 'Rarely included'],
    ['Selenium', '40 mcg in every serving, 72 % NRV', 'Rarely included'],
  ],
};

export function kindOf(handle = '') {
  if (handle.includes('gumm')) return 'gummies';
  if (handle.includes('drop')) return 'drops';
  if (handle.includes('caps')) return 'capsules';
  return 'resin';
}

// ───────── Danish ─────────
const kindLabelsDa = { resin: 'Resin', gummies: 'Vingummi', drops: 'Dråber', capsules: 'Kapsler' };

const shilajitBenefitsDa = [
  { icon: 'bolt', title: 'Energi og udholdenhed', text: 'Traditionelt brugt til at understøtte vitalitet. Undersøgt for muskeltræthed.' },
  { icon: 'user', title: 'Mandlig vitalitet', text: 'Tidlige studier har set på testosteronniveauet hos raske mænd.' },
  { icon: 'bone', title: 'Knoglesundhed', text: 'Undersøgt for at bremse tab af knogletæthed efter overgangsalderen.' },
  { icon: 'brain', title: 'Mental klarhed', text: 'Tidlig forskning i fulvinsyre og hjernens aldring.' },
];

const benefitsDa = {
  resin: {
    title: 'Shilajit Resin',
    tagline: 'Én ingrediens. Én oprindelse.',
    items: [
      ...shilajitBenefitsDa,
      { icon: 'flask', title: 'Ren resin, fuldt målt', text: 'Fulvinsyre og 85+ mineraler måles i hver batch.' },
    ],
  },
  gummies: {
    title: 'Shilajit Gummies',
    tagline: 'Himalayan Gold Edition, klar til at tage med.',
    items: [
      ...shilajitBenefitsDa,
      { icon: 'berry', title: 'Nem at tage hver dag', text: '500 mg shilajit pr. portion á to vingummi med jordbærsmag.' },
    ],
  },
  drops: {
    title: 'Shilajit Drops',
    tagline: 'Tre dråber, på et øjeblik.',
    items: [
      ...shilajitBenefitsDa,
      { icon: 'drop', title: 'Afmålt i tre dråber', text: 'En pipette i guld og glas, med mild hyldebærsmag.' },
    ],
  },
  capsules: {
    title: 'Shilajit Capsules',
    tagline: 'Daily Wellness Formula.',
    items: [
      ...shilajitBenefitsDa,
      { icon: 'capsule', title: 'Ingen smag, ingen besvær', text: '500 mg shilajit i to kapsler, taget med vand.' },
    ],
  },
};

const comparisonDa = {
  resin: [
    ['Oprindelse', 'Høstet i Skardu, Pakistan, over 5.000 m', 'Område og højde nævnes sjældent'],
    ['Fulvinsyre', '83,1 % fulvinsyre, målt i hver batch', '20–75 %, hvor det står, ofte ikke oplyst'],
    ['Ingredienser', '100 % shilajit resin, intet tilsat', 'Fyldstoffer eller bærestoffer tilsættes nogle gange'],
    ['Rensning', 'Opløst i rent vand og filtreret flere gange', 'Rensningsmetoden forklares sjældent'],
    ['Tørring', 'Langsomt soltørret i op til 60 dage', 'Tørres ofte hurtigt med varme'],
    ['Test', 'Hver batch testes: tungmetaller, kvalitet, fulvinsyre', 'Uklar test, eller resultater deles ikke'],
    ['Gennemsigtighed', 'Batchnummer på hver æske, rapport på forespørgsel', 'Sporbarhed mangler ofte'],
  ],
  gummies: [
    ['Shilajit', '500 mg Skardu-shilajit pr. 2 vingummier', '150–400 mg, oprindelsen nævnes ofte ikke'],
    ['Fulvinsyre', '83,1 % fulvinsyre i den shilajit, vi bruger', '20–75 %, hvor det står, ofte ikke oplyst'],
    ['L-citrullin', '200 mg i hver portion', 'Sjældent med'],
    ['Panax ginseng', '100 mg, standardiseret til 5 % ginsenosider', 'Sjældent med'],
    ['Sortkommen', '100 mg i hver portion', 'Sjældent med'],
    ['Sea moss', '50 mg i hver portion', 'Sjældent med'],
    ['Zink', '4 mg i hver portion, 40 % NRV', 'Nogle gange, ca. 3 mg'],
    ['Selen', '40 mcg i hver portion, 72 % NRV', 'Sjældent med'],
  ],
  drops: [
    ['Shilajit', '250 mg Skardu-shilajit pr. 3–4 dråber', 'Varierer; mængden pr. dråbe står ofte ikke'],
    ['Fulvinsyre', '83,1 % fulvinsyre i den shilajit, vi bruger', '20–75 %, hvor det står, ofte ikke oplyst'],
    ['L-citrullin', '100 mg i hver portion', 'Sjældent med'],
    ['Panax ginseng', '50 mg, standardiseret til 5 % ginsenosider', 'Sjældent med'],
    ['Sortkommenekstrakt', '50 mg i hver portion', 'Sjældent med'],
    ['Sea moss', '25 mg i hver portion', 'Sjældent med'],
    ['Zink', '2 mg i hver portion, 20 % NRV', 'Sjældent med'],
    ['Selen', '20 mcg i hver portion, 36 % NRV', 'Sjældent med'],
  ],
  capsules: [
    ['Shilajit', '500 mg Skardu-shilajit pr. 2 kapsler', '250–1.000 mg, oprindelsen nævnes ofte ikke'],
    ['Fulvinsyre', '83,1 % fulvinsyre i den shilajit, vi bruger', '20–75 %, hvor det står, ofte ikke oplyst'],
    ['L-citrullin', '200 mg i hver portion', 'Sjældent med'],
    ['Panax ginseng', '100 mg, standardiseret til 5 % ginsenosider', 'Sjældent med'],
    ['Sortkommen', '100 mg i hver portion', 'Sjældent med'],
    ['Sea moss', '50 mg i hver portion', 'Sjældent med'],
    ['Zink', '4 mg i hver portion, 40 % NRV', 'Sjældent med'],
    ['Selen', '40 mcg i hver portion, 72 % NRV', 'Sjældent med'],
  ],
};

// Other languages: same icons, new words (benefits-i18n.js).
const KEYS = ['resin', 'gummies', 'drops', 'capsules'];
function fromText(lang) {
  const t = benefitText[lang];
  if (!t) return null;
  return {
    kinds: kinds.map((k, i) => ({ ...k, label: t.labels[i] })),
    benefits: Object.fromEntries(KEYS.map((k) => [k, { ...t.benefits[k], items: t.benefits[k].items.map((it, i) => ({ icon: legacyIcons[k][i], title: it[0], text: it[1] })) }])),
    comparison: t.comparison,
  };
}

export function getKinds(lang) {
  if (lang === 'da') return kinds.map((k) => ({ ...k, label: kindLabelsDa[k.key] }));
  return fromText(lang)?.kinds || kinds;
}
export function getBenefits(lang) {
  const base = lang === 'da' ? benefitsDa : fromText(lang)?.benefits || benefits;
  // Cards (icon, title, line) come from benefit-items.js in every language.
  return Object.fromEntries(KEYS.map((k) => [k, { ...base[k], items: benefitItems(k, lang) }]));
}
export function getComparison(lang) {
  if (lang === 'da') return comparisonDa;
  return fromText(lang)?.comparison || comparison;
}
