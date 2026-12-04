// Ingredient library: which ingredient belongs to which category and product, plus the text for
// the five extra shilajit compounds and the interface labels.
//
// Wording rule (EU): describe what an ingredient is. No health claims for shilajit. The extra
// compounds are described as "reported in the scientific literature"; shilajit varies by source
// and batch, so no percentages are shown for them. The batch lab report stays the source of truth.

// products: resin, gummies, drops, capsules. Shilajit resin is one ingredient and is in all four.
// The minerals are the ones named in the Mountain Drop article on the composition of shilajit
// (no vitamins are named there). They are described as naturally present in the rock shilajit
// seeps from. Only zinc and selenium have amounts, because the formulas add them.
const ALL = ['resin', 'gummies', 'drops', 'capsules'];
const FORMULAS = ['gummies', 'drops', 'capsules'];

const M = (key, s, z, kind) => ({ key, cat: 'minerals', products: ALL, el: { s, z }, kind });
export const LIBRARY = [
  { key: 'shilajit', cat: 'shilajit', products: ALL },
  M('calcium', 'Ca', 20, 'major'), M('potassium', 'K', 19, 'major'), M('magnesium', 'Mg', 12, 'major'), M('silicon', 'Si', 14, 'major'),
  M('iron', 'Fe', 26, 'trace'), M('zinc', 'Zn', 30, 'trace'), M('copper', 'Cu', 29, 'trace'), M('manganese', 'Mn', 25, 'trace'),
  M('selenium', 'Se', 34, 'trace'), M('chromium', 'Cr', 24, 'trace'), M('nickel', 'Ni', 28, 'trace'), M('cobalt', 'Co', 27, 'trace'),
  M('molybdenum', 'Mo', 42, 'trace'), M('strontium', 'Sr', 38, 'trace'),
  { key: 'ginseng', cat: 'botanicals', products: FORMULAS },
  { key: 'seamoss', cat: 'botanicals', products: FORMULAS },
  { key: 'blackseed', cat: 'botanicals', products: FORMULAS },
  { key: 'citrulline', cat: 'amino', products: FORMULAS },
];

// Mineral names by language. Zinc and selenium take their text from the product pages instead.
export const NAMES = {
  en: { calcium: 'Calcium', potassium: 'Potassium', magnesium: 'Magnesium', silicon: 'Silicon', iron: 'Iron', copper: 'Copper', manganese: 'Manganese', chromium: 'Chromium', nickel: 'Nickel', cobalt: 'Cobalt', molybdenum: 'Molybdenum', strontium: 'Strontium' },
  da: { calcium: 'Calcium', potassium: 'Kalium', magnesium: 'Magnesium', silicon: 'Silicium', iron: 'Jern', copper: 'Kobber', manganese: 'Mangan', chromium: 'Krom', nickel: 'Nikkel', cobalt: 'Kobolt', molybdenum: 'Molybdæn', strontium: 'Strontium' },
  de: { calcium: 'Calcium', potassium: 'Kalium', magnesium: 'Magnesium', silicon: 'Silizium', iron: 'Eisen', copper: 'Kupfer', manganese: 'Mangan', chromium: 'Chrom', nickel: 'Nickel', cobalt: 'Cobalt', molybdenum: 'Molybdän', strontium: 'Strontium' },
  fr: { calcium: 'Calcium', potassium: 'Potassium', magnesium: 'Magnésium', silicon: 'Silicium', iron: 'Fer', copper: 'Cuivre', manganese: 'Manganèse', chromium: 'Chrome', nickel: 'Nickel', cobalt: 'Cobalt', molybdenum: 'Molybdène', strontium: 'Strontium' },
  es: { calcium: 'Calcio', potassium: 'Potasio', magnesium: 'Magnesio', silicon: 'Silicio', iron: 'Hierro', copper: 'Cobre', manganese: 'Manganeso', chromium: 'Cromo', nickel: 'Níquel', cobalt: 'Cobalto', molybdenum: 'Molibdeno', strontium: 'Estroncio' },
  ar: { calcium: 'الكالسيوم', potassium: 'البوتاسيوم', magnesium: 'المغنيسيوم', silicon: 'السيليكون', iron: 'الحديد', copper: 'النحاس', manganese: 'المنغنيز', chromium: 'الكروم', nickel: 'النيكل', cobalt: 'الكوبالت', molybdenum: 'الموليبدينوم', strontium: 'السترونتيوم' },
};

// One short line per mineral type: [major mineral, trace element].
export const KIND = {
  en: ['A major mineral reported in shilajit, naturally present in the mountain rock it seeps from.', 'A trace element reported in shilajit, naturally present in the mountain rock it seeps from.'],
  da: ['Et hovedmineral, der er beskrevet i shilajit, og som findes naturligt i den bjergsten, den siver ud af.', 'Et sporstof, der er beskrevet i shilajit, og som findes naturligt i den bjergsten, den siver ud af.'],
  de: ['Ein Hauptmineralstoff, der in Shilajit beschrieben ist und natürlich im Berggestein vorkommt, aus dem es austritt.', 'Ein Spurenelement, das in Shilajit beschrieben ist und natürlich im Berggestein vorkommt, aus dem es austritt.'],
  fr: ['Un minéral majeur décrit dans le shilajit, naturellement présent dans la roche de montagne d’où il suinte.', 'Un oligo-élément décrit dans le shilajit, naturellement présent dans la roche de montagne d’où il suinte.'],
  es: ['Un mineral principal descrito en el shilajit, presente de forma natural en la roca de montaña de la que brota.', 'Un oligoelemento descrito en el shilajit, presente de forma natural en la roca de montaña de la que brota.'],
  ar: ['معدن رئيسي موصوف في الشيلاجيت، موجود طبيعياً في صخور الجبل التي ينبع منها.', 'عنصر نادر موصوف في الشيلاجيت، موجود طبيعياً في صخور الجبل التي ينبع منها.'],
};

export const UI = {
  en: { products: { all: 'All products', resin: 'Shilajit Resin', gummies: 'Gummies', drops: 'Drops', capsules: 'Capsules' }, cats: { all: 'All', shilajit: 'Shilajit', minerals: 'Minerals', botanicals: 'Botanicals', amino: 'Amino acids' }, h: 'Explore our ingredients', note: 'Amounts are per serving and match each product’s label. The composition of raw shilajit varies by source and batch.', empty: 'No ingredients match these filters.', reset: 'Show all', az: 'Filter by letter', perServing: 'per serving', more: 'Read more', back: 'Back', credit: 'Photos: Unsplash' },
  da: { products: { all: 'Alle produkter', resin: 'Shilajit Resin', gummies: 'Vingummi', drops: 'Dråber', capsules: 'Kapsler' }, cats: { all: 'Alle', shilajit: 'Shilajit', minerals: 'Mineraler', botanicals: 'Planteekstrakter', amino: 'Aminosyrer' }, h: 'Udforsk vores ingredienser', note: 'Mængderne gælder pr. portion og svarer til etiketten på hvert produkt. Sammensætningen af rå shilajit varierer med kilde og batch.', empty: 'Ingen ingredienser matcher disse filtre.', reset: 'Vis alle', az: 'Filtrer efter bogstav', perServing: 'pr. portion', more: 'Læs mere', back: 'Tilbage', credit: 'Fotos: Unsplash' },
  de: { products: { all: 'Alle Produkte', resin: 'Shilajit Harz', gummies: 'Gummies', drops: 'Tropfen', capsules: 'Kapseln' }, cats: { all: 'Alle', shilajit: 'Shilajit', minerals: 'Mineralstoffe', botanicals: 'Pflanzenstoffe', amino: 'Aminosäuren' }, h: 'Entdecke unsere Inhaltsstoffe', note: 'Mengen pro Portion, wie auf dem Etikett jedes Produkts. Die Zusammensetzung von rohem Shilajit schwankt je nach Herkunft und Charge.', empty: 'Keine Inhaltsstoffe passen zu diesen Filtern.', reset: 'Alle zeigen', az: 'Nach Buchstabe filtern', perServing: 'pro Portion', more: 'Mehr lesen', back: 'Zurück', credit: 'Fotos: Unsplash' },
  fr: { products: { all: 'Tous les produits', resin: 'Résine de shilajit', gummies: 'Gommes', drops: 'Gouttes', capsules: 'Gélules' }, cats: { all: 'Tous', shilajit: 'Shilajit', minerals: 'Minéraux', botanicals: 'Plantes', amino: 'Acides aminés' }, h: 'Découvrez nos ingrédients', note: 'Les quantités sont par portion et correspondent à l’étiquette de chaque produit. La composition du shilajit brut varie selon la source et le lot.', empty: 'Aucun ingrédient ne correspond à ces filtres.', reset: 'Tout afficher', az: 'Filtrer par lettre', perServing: 'par portion', more: 'En savoir plus', back: 'Retour', credit: 'Photos : Unsplash' },
  es: { products: { all: 'Todos los productos', resin: 'Resina de shilajit', gummies: 'Gominolas', drops: 'Gotas', capsules: 'Cápsulas' }, cats: { all: 'Todos', shilajit: 'Shilajit', minerals: 'Minerales', botanicals: 'Botánicos', amino: 'Aminoácidos' }, h: 'Descubre nuestros ingredientes', note: 'Las cantidades son por ración y coinciden con la etiqueta de cada producto. La composición del shilajit en bruto varía según el origen y el lote.', empty: 'Ningún ingrediente coincide con estos filtros.', reset: 'Mostrar todo', az: 'Filtrar por letra', perServing: 'por ración', more: 'Leer más', back: 'Volver', credit: 'Fotos: Unsplash' },
  ar: { products: { all: 'كل المنتجات', resin: 'راتنج الشيلاجيت', gummies: 'الحلوى الصمغية', drops: 'القطرات', capsules: 'الكبسولات' }, cats: { all: 'الكل', shilajit: 'الشيلاجيت', minerals: 'المعادن', botanicals: 'النباتات', amino: 'الأحماض الأمينية' }, h: 'اكتشف مكوناتنا', note: 'الكميات لكل حصة وتطابق ملصق كل منتج. يختلف تركيب الشيلاجيت الخام حسب المصدر والدفعة.', empty: 'لا توجد مكونات تطابق هذه المرشحات.', reset: 'عرض الكل', az: 'التصفية حسب الحرف', perServing: 'لكل حصة', more: 'اقرأ المزيد', back: 'رجوع', credit: 'الصور: Unsplash' },
};
