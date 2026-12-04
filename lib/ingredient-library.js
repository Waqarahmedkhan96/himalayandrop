// Ingredient library: which ingredient belongs to which category and product, plus the text for
// the five extra shilajit compounds and the interface labels.
//
// Wording rule (EU): describe what an ingredient is. No health claims for shilajit. The extra
// compounds are described as "reported in the scientific literature"; shilajit varies by source
// and batch, so no percentages are shown for them. The batch lab report stays the source of truth.

// products: resin, gummies, drops, capsules. Every product contains shilajit, so the shilajit
// compounds are in all four. The six companion ingredients are in gummies, drops and capsules.
const ALL = ['resin', 'gummies', 'drops', 'capsules'];
const FORMULAS = ['gummies', 'drops', 'capsules'];

export const LIBRARY = [
  { key: 'shilajit', cat: 'shilajit', products: ALL },
  { key: 'fulvic', cat: 'shilajit', products: ALL },
  { key: 'humic', cat: 'shilajit', products: ALL },
  { key: 'dbp', cat: 'shilajit', products: ALL },
  { key: 'lipids', cat: 'shilajit', products: ALL },
  { key: 'phenolic', cat: 'shilajit', products: ALL },
  { key: 'terpenoids', cat: 'shilajit', products: ALL },
  { key: 'carbs', cat: 'shilajit', products: ALL },
  { key: 'other', cat: 'shilajit', products: ALL },
  { key: 'origin', cat: 'shilajit', products: ALL },
  { key: 'minerals', cat: 'minerals', products: ALL },
  { key: 'zinc', cat: 'minerals', products: FORMULAS },
  { key: 'selenium', cat: 'minerals', products: FORMULAS },
  { key: 'ginseng', cat: 'botanicals', products: FORMULAS },
  { key: 'seamoss', cat: 'botanicals', products: FORMULAS },
  { key: 'blackseed', cat: 'botanicals', products: FORMULAS },
  { key: 'amino', cat: 'amino', products: ALL },
  { key: 'citrulline', cat: 'amino', products: FORMULAS },
];

// Title and short text for the five compounds that are not on the product pages yet.
export const EXTRA = {
  en: {
    lipids: ['Lipids & sterols', 'Natural fats and plant-type sterols reported in small amounts in raw shilajit, with fatty acids such as linoleic, oleic and palmitic acid.'],
    phenolic: ['Phenolic compounds', 'A family of plant-derived compounds reported in trace amounts in shilajit, including caffeic, ferulic and gallic acid.'],
    terpenoids: ['Terpenoids', 'Resin-type compounds reported in trace amounts in shilajit, among them triterpenoids such as shilajityl acetate.'],
    carbs: ['Carbohydrates', 'Small amounts of simple and complex sugars, and sugar-bound compounds such as galloyl glucose.'],
    other: ['Other organic compounds', 'Further natural compounds reported in shilajit, including hippuric acid, benzocoumarins, urolithin B and acids specific to shilajit.'],
  },
  da: {
    lipids: ['Lipider og steroler', 'Naturlige fedtstoffer og plantelignende steroler, som er beskrevet i små mængder i rå shilajit, med fedtsyrer som linolsyre, oliesyre og palmitinsyre.'],
    phenolic: ['Fenolforbindelser', 'En familie af plantebaserede forbindelser, som er beskrevet i spormængder i shilajit, blandt andet kaffesyre, ferulasyre og gallussyre.'],
    terpenoids: ['Terpenoider', 'Harpikslignende forbindelser, som er beskrevet i spormængder i shilajit, blandt andet triterpenoider som shilajityl-acetat.'],
    carbs: ['Kulhydrater', 'Små mængder enkle og sammensatte sukkerarter samt sukkerbundne forbindelser som galloylglukose.'],
    other: ['Andre organiske forbindelser', 'Flere naturlige forbindelser, som er beskrevet i shilajit, blandt andet hippursyre, benzokumariner, urolithin B og syrer, der er specifikke for shilajit.'],
  },
  de: {
    lipids: ['Lipide und Sterole', 'Natürliche Fette und pflanzenähnliche Sterole, die in kleinen Mengen in rohem Shilajit beschrieben sind, mit Fettsäuren wie Linol-, Öl- und Palmitinsäure.'],
    phenolic: ['Phenolische Verbindungen', 'Eine Familie pflanzlicher Verbindungen, die in Spuren in Shilajit beschrieben sind, darunter Kaffeesäure, Ferulasäure und Gallussäure.'],
    terpenoids: ['Terpenoide', 'Harzartige Verbindungen, die in Spuren in Shilajit beschrieben sind, darunter Triterpenoide wie Shilajityl-Acetat.'],
    carbs: ['Kohlenhydrate', 'Kleine Mengen einfacher und komplexer Zucker sowie zuckergebundene Verbindungen wie Galloylglucose.'],
    other: ['Weitere organische Verbindungen', 'Weitere natürliche Verbindungen, die in Shilajit beschrieben sind, darunter Hippursäure, Benzocumarine, Urolithin B und Säuren, die für Shilajit typisch sind.'],
  },
  fr: {
    lipids: ['Lipides et stérols', 'Graisses naturelles et stérols de type végétal décrits en petites quantités dans le shilajit brut, avec des acides gras comme les acides linoléique, oléique et palmitique.'],
    phenolic: ['Composés phénoliques', 'Une famille de composés d’origine végétale décrits à l’état de traces dans le shilajit, dont les acides caféique, férulique et gallique.'],
    terpenoids: ['Terpénoïdes', 'Composés de type résine décrits à l’état de traces dans le shilajit, dont des triterpénoïdes comme l’acétate de shilajityle.'],
    carbs: ['Glucides', 'De petites quantités de sucres simples et complexes, ainsi que des composés liés à des sucres comme le galloylglucose.'],
    other: ['Autres composés organiques', 'D’autres composés naturels décrits dans le shilajit, dont l’acide hippurique, les benzocoumarines, l’urolithine B et des acides propres au shilajit.'],
  },
  es: {
    lipids: ['Lípidos y esteroles', 'Grasas naturales y esteroles de tipo vegetal descritos en pequeñas cantidades en el shilajit en bruto, con ácidos grasos como el linoleico, el oleico y el palmítico.'],
    phenolic: ['Compuestos fenólicos', 'Una familia de compuestos de origen vegetal descritos en trazas en el shilajit, entre ellos los ácidos cafeico, ferúlico y gálico.'],
    terpenoids: ['Terpenoides', 'Compuestos de tipo resina descritos en trazas en el shilajit, entre ellos triterpenoides como el acetato de shilajitilo.'],
    carbs: ['Carbohidratos', 'Pequeñas cantidades de azúcares simples y complejos, y compuestos unidos a azúcares como la galoil glucosa.'],
    other: ['Otros compuestos orgánicos', 'Otros compuestos naturales descritos en el shilajit, entre ellos el ácido hipúrico, las benzocumarinas, la urolitina B y ácidos propios del shilajit.'],
  },
  ar: {
    lipids: ['الدهون والستيرولات', 'دهون طبيعية وستيرولات شبيهة بالنباتية موصوفة بكميات صغيرة في الشيلاجيت الخام، مع أحماض دهنية مثل اللينوليك والأوليك والبالمتيك.'],
    phenolic: ['المركبات الفينولية', 'عائلة من المركبات ذات الأصل النباتي موصوفة بكميات ضئيلة في الشيلاجيت، منها أحماض الكافيك والفيروليك والجاليك.'],
    terpenoids: ['التربينويدات', 'مركبات شبيهة بالراتنج موصوفة بكميات ضئيلة في الشيلاجيت، منها ثلاثيات التربين مثل أسيتات الشيلاجيتيل.'],
    carbs: ['الكربوهيدرات', 'كميات صغيرة من السكريات البسيطة والمعقدة ومركبات مرتبطة بالسكر مثل الغالويل غلوكوز.'],
    other: ['مركبات عضوية أخرى', 'مركبات طبيعية أخرى موصوفة في الشيلاجيت، منها حمض الهيبوريك والبنزوكومارينات واليوروليثين B وأحماض خاصة بالشيلاجيت.'],
  },
};

export const UI = {
  en: { products: { all: 'All products', resin: 'Shilajit Resin', gummies: 'Gummies', drops: 'Drops', capsules: 'Capsules' }, cats: { all: 'All', shilajit: 'Shilajit', minerals: 'Minerals', botanicals: 'Botanicals', amino: 'Amino acids' }, h: 'Explore our ingredients', note: 'Amounts are per serving and match each product’s label. The composition of raw shilajit varies by source and batch.', empty: 'No ingredients match these filters.', reset: 'Show all', az: 'Filter by letter', perServing: 'per serving', more: 'Read more', back: 'Back', credit: 'Photos: Unsplash' },
  da: { products: { all: 'Alle produkter', resin: 'Shilajit Resin', gummies: 'Vingummi', drops: 'Dråber', capsules: 'Kapsler' }, cats: { all: 'Alle', shilajit: 'Shilajit', minerals: 'Mineraler', botanicals: 'Planteekstrakter', amino: 'Aminosyrer' }, h: 'Udforsk vores ingredienser', note: 'Mængderne gælder pr. portion og svarer til etiketten på hvert produkt. Sammensætningen af rå shilajit varierer med kilde og batch.', empty: 'Ingen ingredienser matcher disse filtre.', reset: 'Vis alle', az: 'Filtrer efter bogstav', perServing: 'pr. portion', more: 'Læs mere', back: 'Tilbage', credit: 'Fotos: Unsplash' },
  de: { products: { all: 'Alle Produkte', resin: 'Shilajit Harz', gummies: 'Gummies', drops: 'Tropfen', capsules: 'Kapseln' }, cats: { all: 'Alle', shilajit: 'Shilajit', minerals: 'Mineralstoffe', botanicals: 'Pflanzenstoffe', amino: 'Aminosäuren' }, h: 'Entdecke unsere Inhaltsstoffe', note: 'Mengen pro Portion, wie auf dem Etikett jedes Produkts. Die Zusammensetzung von rohem Shilajit schwankt je nach Herkunft und Charge.', empty: 'Keine Inhaltsstoffe passen zu diesen Filtern.', reset: 'Alle zeigen', az: 'Nach Buchstabe filtern', perServing: 'pro Portion', more: 'Mehr lesen', back: 'Zurück', credit: 'Fotos: Unsplash' },
  fr: { products: { all: 'Tous les produits', resin: 'Résine de shilajit', gummies: 'Gommes', drops: 'Gouttes', capsules: 'Gélules' }, cats: { all: 'Tous', shilajit: 'Shilajit', minerals: 'Minéraux', botanicals: 'Plantes', amino: 'Acides aminés' }, h: 'Découvrez nos ingrédients', note: 'Les quantités sont par portion et correspondent à l’étiquette de chaque produit. La composition du shilajit brut varie selon la source et le lot.', empty: 'Aucun ingrédient ne correspond à ces filtres.', reset: 'Tout afficher', az: 'Filtrer par lettre', perServing: 'par portion', more: 'En savoir plus', back: 'Retour', credit: 'Photos : Unsplash' },
  es: { products: { all: 'Todos los productos', resin: 'Resina de shilajit', gummies: 'Gominolas', drops: 'Gotas', capsules: 'Cápsulas' }, cats: { all: 'Todos', shilajit: 'Shilajit', minerals: 'Minerales', botanicals: 'Botánicos', amino: 'Aminoácidos' }, h: 'Descubre nuestros ingredientes', note: 'Las cantidades son por ración y coinciden con la etiqueta de cada producto. La composición del shilajit en bruto varía según el origen y el lote.', empty: 'Ningún ingrediente coincide con estos filtros.', reset: 'Mostrar todo', az: 'Filtrar por letra', perServing: 'por ración', more: 'Leer más', back: 'Volver', credit: 'Fotos: Unsplash' },
  ar: { products: { all: 'كل المنتجات', resin: 'راتنج الشيلاجيت', gummies: 'الحلوى الصمغية', drops: 'القطرات', capsules: 'الكبسولات' }, cats: { all: 'الكل', shilajit: 'الشيلاجيت', minerals: 'المعادن', botanicals: 'النباتات', amino: 'الأحماض الأمينية' }, h: 'اكتشف مكوناتنا', note: 'الكميات لكل حصة وتطابق ملصق كل منتج. يختلف تركيب الشيلاجيت الخام حسب المصدر والدفعة.', empty: 'لا توجد مكونات تطابق هذه المرشحات.', reset: 'عرض الكل', az: 'التصفية حسب الحرف', perServing: 'لكل حصة', more: 'اقرأ المزيد', back: 'رجوع', credit: 'الصور: Unsplash' },
};
