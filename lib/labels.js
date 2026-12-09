// Supplement facts exactly as printed on each label (en), with Danish versions.
// Applied to the product before the page renders (components/ProductView.jsx), so the
// nutrition label dialog, the ingredients band and the ingredient cards all use it.
// Row order matches FORMULA_KEYS in lib/labdata.js.
const EN_ROWS = (blackseed) => [
  ['Shilajit', '250mg'], ['L-Citrulline', '100mg'], ['Zinc', '2mg'], ['Selenium', '20mcg'],
  [blackseed, '50mg'], ['Sea Moss', '25mg'], ['Panax Ginsng Extract 5% ginsenocides', '50mg'],
];
const DA_ROWS = (blackseed) => [
  ['Shilajit', '250mg'], ['L-citrullin', '100mg'], ['Zink', '2mg'], ['Selen', '20mcg'],
  [blackseed, '50mg'], ['Sea moss', '25mg'], ['Panax ginseng-ekstrakt 5 % ginsenosider', '50mg'],
];
const EN = { title: 'Supplement Facts', colB: 'Amount Per Serving', ingLabel: 'Ingredients:' };
const DA = { title: 'Næringsdeklaration', colB: 'Mængde pr. portion', ingLabel: 'Ingredienser:' };

export const LABELS = {
  'shilajit-capsules': {
    en: { ...EN, serving: 'Serving Size: 2 Capsules', container: 'Serving per container: 30', colA: 'Each capsule contains', rows: EN_ROWS('Blackseed') },
    da: { ...DA, serving: 'Portionsstørrelse: 2 kapsler', container: 'Portioner pr. beholder: 30', colA: 'Hver kapsel indeholder', rows: DA_ROWS('Sortkommen') },
  },
  'shilajit-drops': {
    en: {
      ...EN, serving: 'Serving Size: 3-4 drops', container: 'Container contains: 30ml | 200 servings approx', colA: 'Each capsule contains', rows: EN_ROWS('Blackseed Extract'),
      ingredients: 'Shilajit, L-Citrulline, Zinc, Selenium, Blackseed Extract, Sea Moss, Ginseng Extract, Preservative (Sodium Benzoate E-211), Food Grade Liquid Base Distilled Water.',
    },
    da: {
      ...DA, serving: 'Portionsstørrelse: 3-4 dråber', container: 'Indhold: 30 ml | ca. 200 portioner', colA: 'Hver kapsel indeholder', rows: DA_ROWS('Sortkommenekstrakt'),
      ingredients: 'Shilajit, L-citrullin, zink, selen, sortkommenekstrakt, sea moss, ginsengekstrakt, konserveringsmiddel (natriumbenzoat E-211), flydende base af destilleret vand i fødevarekvalitet.',
    },
  },
  'shilajit-gummies': {
    en: {
      ...EN, serving: 'Serving Size: 2 Gummies', container: 'Serving per container: 30', colA: 'Each gummy contains', rows: EN_ROWS('Blackseed'),
      ingredients: 'Shilajit, L-Citrulline, Zinc, Selenium, Blackseed, Sea Moss, Ginseng Extract, Citric Acid E-330, Sodium Citrate E-331, Preservative (Sodium Benzoate E-211), Food Stablizer (Pectin E-440).',
    },
    da: {
      ...DA, serving: 'Portionsstørrelse: 2 vingummier', container: 'Portioner pr. beholder: 30', colA: 'Hver vingummi indeholder', rows: DA_ROWS('Sortkommen'),
      ingredients: 'Shilajit, L-citrullin, zink, selen, sortkommen, sea moss, ginsengekstrakt, citronsyre E-330, natriumcitrat E-331, konserveringsmiddel (natriumbenzoat E-211), stabilisator (pektin E-440).',
    },
  },
};

// Puts the label for this product and language on the product (other languages use English).
export function applyLabel(product, lang) {
  const l = LABELS[product?.handle];
  if (!l) return product;
  product.formula = { ...(l[lang] || l.en), note: product.formula?.note };
  return product;
}
