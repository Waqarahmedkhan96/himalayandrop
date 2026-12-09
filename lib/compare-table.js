// Ingredient-by-ingredient comparison table ("Himalayan Drop vs. the market").
// Our column: the amounts on our own labels (lib/labels.js), per serving.
// Market column: a summary of the printed labels of popular shilajit products
// sold in the EU and US, checked December 2026. Never a named brand.
// Row: [name, ours, oursNote, market, marketNote, mark, more]
//   mark: 'yes' = usually in typical products, 'no' = rarely or not included.
//   more: true shows the small "More" tag next to our amount.

const en = {
  resin: {
    market: 'Typical shilajit resin',
    unit: 'Per jar',
    rows: [
      ['Origin', 'Skardu, Pakistan', 'Harvested above 5,000 m', 'Region rarely named', 'Altitude often not stated', 'no'],
      ['Fulvic acid', '83.1 %', 'Measured on every batch', '20–75 % where stated', 'Often not stated at all', 'yes', true],
      ['Ingredients', '100 % shilajit resin', 'Nothing added', 'Carriers sometimes added', '', 'yes'],
      ['Purification', 'Dissolved in water', 'Filtered several times', 'Method rarely explained', '', 'no'],
      ['Drying', 'Sun-dried slowly', 'For up to 60 days', 'Often dried with heat', '', 'no'],
      ['Lab testing', 'Every batch', 'Heavy metals, quality, fulvic acid %', 'Results rarely shared', '', 'no'],
      ['Traceability', 'Batch number on every box', 'Report on request', 'Often missing', '', 'no'],
    ],
  },
  gummies: {
    market: 'Typical shilajit gummies',
    unit: 'Per 2 gummies',
    rows: [
      ['Shilajit', '500 mg', 'Skardu resin, above 5,000 m', '150–400 mg', 'Origin often not named', 'yes', true],
      ['L-Citrulline', '200 mg', '', 'Rarely included', '', 'no'],
      ['Panax Ginseng', '100 mg', '5 % ginsenosides', 'Rarely included', '', 'no'],
      ['Black Seed', '100 mg', '', 'Rarely included', '', 'no'],
      ['Sea Moss', '50 mg', '', 'Rarely included', '', 'no'],
      ['Zinc', '4 mg', '40 % NRV', 'Sometimes, about 3 mg', '', 'yes'],
      ['Selenium', '40 mcg', '72 % NRV', 'Rarely included', '', 'no'],
      ['Lab testing', 'Every batch', 'Heavy metals and quality', 'Results rarely shared', '', 'no'],
      ['Label', 'Every amount printed', '', 'Proprietary blends are common', '', 'no'],
    ],
  },
  drops: {
    market: 'Typical shilajit drops',
    unit: 'Per 3–4 drops',
    rows: [
      ['Shilajit', '250 mg', 'Skardu resin, above 5,000 m', 'Varies widely', 'Amount per drop often not stated', 'yes'],
      ['L-Citrulline', '100 mg', '', 'Rarely included', '', 'no'],
      ['Panax Ginseng', '50 mg', '5 % ginsenosides', 'Rarely included', '', 'no'],
      ['Black Seed Extract', '50 mg', '', 'Rarely included', '', 'no'],
      ['Sea Moss', '25 mg', '', 'Rarely included', '', 'no'],
      ['Zinc', '2 mg', '20 % NRV', 'Rarely included', '', 'no'],
      ['Selenium', '20 mcg', '36 % NRV', 'Rarely included', '', 'no'],
      ['Bottle', 'Amber glass', 'Glass dropper, gift tube', 'Plastic is common', '', 'no'],
      ['Lab testing', 'Every batch', 'Heavy metals, quality, fulvic acid %', 'Results rarely shared', '', 'no'],
    ],
  },
  capsules: {
    market: 'Typical shilajit capsules',
    unit: 'Per 2 capsules',
    rows: [
      ['Shilajit', '500 mg', 'Skardu resin, above 5,000 m', '250–1,000 mg', 'Extract strength varies', 'yes'],
      ['L-Citrulline', '200 mg', '', 'Rarely included', '', 'no'],
      ['Panax Ginseng', '100 mg', '5 % ginsenosides', 'Rarely included', '', 'no'],
      ['Black Seed', '100 mg', '', 'Rarely included', '', 'no'],
      ['Sea Moss', '50 mg', '', 'Rarely included', '', 'no'],
      ['Zinc', '4 mg', '40 % NRV', 'Rarely included', '', 'no'],
      ['Selenium', '40 mcg', '72 % NRV', 'Rarely included', '', 'no'],
      ['Lab testing', 'Every batch', 'Heavy metals, quality, fulvic acid %', 'Results rarely shared', '', 'no'],
      ['Traceability', 'Batch number on every bottle', 'Report on request', 'Often missing', '', 'no'],
    ],
  },
};

const RARE = 'Sjældent med';
const da = {
  resin: {
    market: 'Typisk shilajit-resin',
    unit: 'Pr. krukke',
    rows: [
      ['Oprindelse', 'Skardu, Pakistan', 'Høstet over 5.000 m', 'Området nævnes sjældent', 'Højden står ofte ikke', 'no'],
      ['Fulvinsyre', '83,1 %', 'Målt i hver batch', '20–75 %, hvor det står', 'Står ofte slet ikke', 'yes', true],
      ['Ingredienser', '100 % shilajit-resin', 'Intet tilsat', 'Bærestoffer tilsættes nogle gange', '', 'yes'],
      ['Rensning', 'Opløst i vand', 'Filtreret flere gange', 'Metoden forklares sjældent', '', 'no'],
      ['Tørring', 'Soltørret langsomt', 'I op til 60 dage', 'Tørres ofte med varme', '', 'no'],
      ['Laboratorietest', 'Hver batch', 'Tungmetaller, kvalitet, fulvinsyre %', 'Resultater deles sjældent', '', 'no'],
      ['Sporbarhed', 'Batchnummer på hver æske', 'Rapport på forespørgsel', 'Mangler ofte', '', 'no'],
    ],
  },
  gummies: {
    market: 'Typiske shilajit-vingummier',
    unit: 'Pr. 2 vingummier',
    rows: [
      ['Shilajit', '500 mg', 'Skardu-resin, over 5.000 m', '150–400 mg', 'Oprindelsen nævnes ofte ikke', 'yes', true],
      ['L-citrullin', '200 mg', '', RARE, '', 'no'],
      ['Panax ginseng', '100 mg', '5 % ginsenosider', RARE, '', 'no'],
      ['Sortkommen', '100 mg', '', RARE, '', 'no'],
      ['Sea moss', '50 mg', '', RARE, '', 'no'],
      ['Zink', '4 mg', '40 % NRV', 'Nogle gange, ca. 3 mg', '', 'yes'],
      ['Selen', '40 mcg', '72 % NRV', RARE, '', 'no'],
      ['Laboratorietest', 'Hver batch', 'Tungmetaller og kvalitet', 'Resultater deles sjældent', '', 'no'],
      ['Etiket', 'Alle mængder står på', '', 'Hemmelige blandinger er almindelige', '', 'no'],
    ],
  },
  drops: {
    market: 'Typiske shilajit-dråber',
    unit: 'Pr. 3–4 dråber',
    rows: [
      ['Shilajit', '250 mg', 'Skardu-resin, over 5.000 m', 'Varierer meget', 'Mængden pr. dråbe står ofte ikke', 'yes'],
      ['L-citrullin', '100 mg', '', RARE, '', 'no'],
      ['Panax ginseng', '50 mg', '5 % ginsenosider', RARE, '', 'no'],
      ['Sortkommenekstrakt', '50 mg', '', RARE, '', 'no'],
      ['Sea moss', '25 mg', '', RARE, '', 'no'],
      ['Zink', '2 mg', '20 % NRV', RARE, '', 'no'],
      ['Selen', '20 mcg', '36 % NRV', RARE, '', 'no'],
      ['Flaske', 'Ravfarvet glas', 'Glaspipette, gaverør', 'Plast er almindeligt', '', 'no'],
      ['Laboratorietest', 'Hver batch', 'Tungmetaller, kvalitet, fulvinsyre %', 'Resultater deles sjældent', '', 'no'],
    ],
  },
  capsules: {
    market: 'Typiske shilajit-kapsler',
    unit: 'Pr. 2 kapsler',
    rows: [
      ['Shilajit', '500 mg', 'Skardu-resin, over 5.000 m', '250–1.000 mg', 'Ekstraktets styrke varierer', 'yes'],
      ['L-citrullin', '200 mg', '', RARE, '', 'no'],
      ['Panax ginseng', '100 mg', '5 % ginsenosider', RARE, '', 'no'],
      ['Sortkommen', '100 mg', '', RARE, '', 'no'],
      ['Sea moss', '50 mg', '', RARE, '', 'no'],
      ['Zink', '4 mg', '40 % NRV', RARE, '', 'no'],
      ['Selen', '40 mcg', '72 % NRV', RARE, '', 'no'],
      ['Laboratorietest', 'Hver batch', 'Tungmetaller, kvalitet, fulvinsyre %', 'Resultater deles sjældent', '', 'no'],
      ['Sporbarhed', 'Batchnummer på hver flaske', 'Rapport på forespørgsel', 'Mangler ofte', '', 'no'],
    ],
  },
};

export const TABLE_TEXT = {
  en: { col: 'Ingredient', more: 'More', all: (n) => `See all ${n} rows`, less: 'Show fewer', note: 'The market column summarises the printed labels of popular shilajit products sold in the EU and US (checked December 2026). It does not describe any single brand.' },
  da: { col: 'Ingrediens', more: 'Mere', all: (n) => `Se alle ${n} rækker`, less: 'Vis færre', note: 'Kolonnen for markedet opsummerer de trykte etiketter på populære shilajit-produkter solgt i EU og USA (tjekket december 2026). Den beskriver ikke et bestemt brand.' },
};

export function getTable(lang) {
  return lang === 'da' ? da : en;
}
