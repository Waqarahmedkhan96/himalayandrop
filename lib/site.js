// Site navigation per language: used by the header menus, the mobile menu and
// the footer. Links are written as English paths; on other languages they are
// automatically prefixed (/da, /de, /fr, /es, /ar).
//
// Product range names: Élan (drops), Aura (gummies), Vigor (capsules).
// Their menu blurbs are the pack benefit lines.

const en = {
  menu: [
    {
      label: 'Shop',
      href: '/shop/',
      feature: { img: '/images/pack-gold.webp', title: 'Shilajit Resin Himalayan Gold Edition', text: 'One ingredient, one origin: Skardu, above 5,000 m.', href: '/products/shilajit-gold-resin/' },
      items: [
        { label: 'All products', href: '/shop/', text: 'The full Himalayan Drop collection' },
        { label: 'Himalayan Shilajit', href: '/products/shilajit-gold-resin/', text: 'Himalayan Gold Edition · 30 g', img: '/images/thumbs/pack-gold.webp', blurb: 'VITALITY • DRIVE • STAMINA' },
        { label: 'Skardu Shilajit', href: '/products/shilajit-silver-resin/', text: 'Premium Skardu · 30 g', img: '/images/thumbs/pack-silver.webp', blurb: 'VITALITY • ENERGY • SLEEP' },
        { label: 'Aura Gummies', href: '/products/shilajit-gummies/', text: 'Gold Edition · Strawberry', img: '/images/thumbs/pack-gummies.webp', blurb: 'ENERGY • GLOW • BALANCE' },
        { label: 'Élan Drops', href: '/products/shilajit-drops/', text: 'Elderberry · 30 ml', img: '/images/thumbs/pack-drops.webp', blurb: 'ENERGY • STAMINA • DRIVE' },
        { label: 'Vigor Capsules', href: '/products/shilajit-capsules/', text: 'Daily Wellness Formula · 60', img: '/images/thumbs/pack-capsules.webp', blurb: 'ENERGY • STRENGTH • FOCUS' },
        { label: 'Bundles', href: '/bundles/', text: 'Save up to 33%', img: '/images/thumbs/bundle-summit-set.webp', blurb: 'Curated rituals, save up to 33%' },
      ],
    },
    {
      label: 'Science',
      href: '/our-shilajit/',
      feature: { img: '/images/cut-resin-box.webp', title: 'From mountain to jar', text: 'Six patient steps and up to 60 days in the sun.', href: '/process/' },
      items: [
        { label: 'Our Shilajit', href: '/our-shilajit/', text: 'Origin, purity and what sets it apart' },
        { label: 'Our Process', href: '/process/', text: 'Harvest, filter, sun-dry, test, pack' },
        { label: 'Our Ingredients', href: '/ingredients/', text: 'What goes into every serving' },
        { label: 'Lab results', href: '/lab-results/', text: 'Look up the report for your batch' },
        { label: 'How to use', href: '/how-to-use/', text: 'Resin, gummies, drops and capsules' },
        { label: 'FAQ', href: '/faq/', text: 'Answers to common questions' },
      ],
    },
    {
      label: 'Discover',
      href: '/about/',
      feature: { img: '/images/pillar-ritual.webp', title: 'The Mountain within', text: 'Sourced in the Himalayas, made for your daily ritual.', href: '/about/' },
      items: [
        { label: 'About us', href: '/about/', text: 'The people behind Himalayan Drop' },
        { label: 'Quality and Standards', href: '/certificates/', text: 'Standards we produce and test to' },
        { label: 'Journal', href: '/blog/', text: 'Guides and notes from the mountains' },
        { label: 'Reviews', href: '/reviews/', text: 'Wall of Wellness' },
        { label: 'Distributors', href: '/distributors/', text: 'Find us in 11 countries' },
        { label: 'Contact', href: '/contact/', text: 'We’re here to help' },
      ],
    },
    { label: 'Rewards', href: '/rewards/' },
  ],
  footer: [
    { title: 'Shop', links: [['All products', '/shop/'], ['Himalayan Shilajit', '/products/shilajit-gold-resin/'], ['Skardu Shilajit', '/products/shilajit-silver-resin/'], ['Aura Gummies', '/products/shilajit-gummies/'], ['Élan Drops', '/products/shilajit-drops/'], ['Vigor Capsules', '/products/shilajit-capsules/'], ['Bundles', '/bundles/']] },
    { title: 'Learn', links: [['Authentic Shilajit', '/our-shilajit/'], ['The process', '/process/'], ['Ingredients', '/ingredients/'], ['Lab results', '/lab-results/'], ['How to use', '/how-to-use/'], ['FAQ', '/faq/']] },
    { title: 'Discover', links: [['About us', '/about/'], ['Quality and Standards', '/certificates/'], ['Journal', '/blog/'], ['Reviews', '/reviews/'], ['Distributors', '/distributors/'], ['Rewards', '/rewards/']] },
    { title: 'Support', links: [['care@himalayandrop.com', 'mailto:care@himalayandrop.com'], ['WhatsApp', 'https://wa.me/4593936594'], ['Contact', '/contact/'], ['Shipping', '/policies/shipping-policy/'], ['Returns & guarantee', '/policies/refund-policy/'], ['Login', '/account/login/'], ['Register', '/account/register/']] },
  ],
  legal: [['Privacy & cookie policy', '/policies/privacy-policy/'], ['Terms & conditions', '/policies/terms-of-service/'], ['Cookie policy', '/policies/cookie-policy/']],
};

const da = {
  menu: [
    {
      label: 'Shop',
      href: '/shop/',
      feature: { img: '/images/pack-gold.webp', title: 'Shilajit Resin Himalayan Gold Edition', text: 'Én ingrediens, én oprindelse: Skardu, over 5.000 m.', href: '/products/shilajit-gold-resin/' },
      items: [
        { label: 'Alle produkter', href: '/shop/', text: 'Hele Himalayan Drop-kollektionen' },
        { label: 'Himalaya-shilajit', href: '/products/shilajit-gold-resin/', text: 'Himalayan Gold Edition · 30 g', img: '/images/thumbs/pack-gold.webp', blurb: 'VITALITET • DRIV • UDHOLDENHED' },
        { label: 'Skardu-shilajit', href: '/products/shilajit-silver-resin/', text: 'Premium Skardu · 30 g', img: '/images/thumbs/pack-silver.webp', blurb: 'VITALITET • ENERGI • SØVN' },
        { label: 'Aura Vingummi', href: '/products/shilajit-gummies/', text: 'Gold Edition · Jordbær', img: '/images/thumbs/pack-gummies.webp', blurb: 'ENERGI • GLØD • BALANCE' },
        { label: 'Élan Dråber', href: '/products/shilajit-drops/', text: 'Hyldebær · 30 ml', img: '/images/thumbs/pack-drops.webp', blurb: 'ENERGI • UDHOLDENHED • DRIVE' },
        { label: 'Vigor Kapsler', href: '/products/shilajit-capsules/', text: 'Daily Wellness Formula · 60', img: '/images/thumbs/pack-capsules.webp', blurb: 'ENERGI • STYRKE • FOKUS' },
        { label: 'Sæt', href: '/bundles/', text: 'Spar op til 33%', img: '/images/thumbs/bundle-summit-set.webp', blurb: 'Udvalgte ritualer, spar op til 33%' },
      ],
    },
    {
      label: 'Videnskab',
      href: '/our-shilajit/',
      feature: { img: '/images/cut-resin-box.webp', title: 'Fra bjerg til krukke', text: 'Seks tålmodige trin og op til 60 dage i solen.', href: '/process/' },
      items: [
        { label: 'Vores shilajit', href: '/our-shilajit/', text: 'Oprindelse, renhed og hvad der gør den unik' },
        { label: 'Vores proces', href: '/process/', text: 'Høst, filtrering, soltørring, test, pakning' },
        { label: 'Vores ingredienser', href: '/ingredients/', text: 'Hvad der er i hver portion' },
        { label: 'Laboratorieresultater', href: '/lab-results/', text: 'Find rapporten for din batch' },
        { label: 'Sådan bruger du det', href: '/how-to-use/', text: 'Resin, vingummi, dråber og kapsler' },
        { label: 'FAQ', href: '/faq/', text: 'Svar på de mest stillede spørgsmål' },
      ],
    },
    {
      label: 'Opdag',
      href: '/about/',
      feature: { img: '/images/pillar-ritual.webp', title: 'The Mountain within', text: 'Hentet i bjergene, skabt til dit daglige ritual.', href: '/about/' },
      items: [
        { label: 'Om os', href: '/about/', text: 'Menneskerne bag Himalayan Drop' },
        { label: 'Certifikater', href: '/certificates/', text: 'Standarderne vi producerer og tester efter' },
        { label: 'Journal', href: '/blog/', text: 'Guides og viden om shilajit' },
        { label: 'Anmeldelser', href: '/reviews/', text: 'Wall of Wellness' },
        { label: 'Forhandlere', href: '/distributors/', text: 'Find os i 11 lande' },
        { label: 'Kontakt', href: '/contact/', text: 'Vi er her for at hjælpe' },
      ],
    },
    { label: 'Rewards', href: '/rewards/' },
  ],
  footer: [
    { title: 'Shop', links: [['Alle produkter', '/shop/'], ['Himalaya-shilajit', '/products/shilajit-gold-resin/'], ['Skardu-shilajit', '/products/shilajit-silver-resin/'], ['Aura Vingummi', '/products/shilajit-gummies/'], ['Élan Dråber', '/products/shilajit-drops/'], ['Vigor Kapsler', '/products/shilajit-capsules/'], ['Sæt', '/bundles/']] },
    { title: 'Lær mere', links: [['Ægte shilajit', '/our-shilajit/'], ['Processen', '/process/'], ['Ingredienser', '/ingredients/'], ['Laboratorieresultater', '/lab-results/'], ['Sådan bruger du det', '/how-to-use/'], ['FAQ', '/faq/']] },
    { title: 'Opdag', links: [['Om os', '/about/'], ['Kvalitet og standarder', '/certificates/'], ['Journal', '/blog/'], ['Anmeldelser', '/reviews/'], ['Forhandlere', '/distributors/'], ['Rewards', '/rewards/']] },
    { title: 'Support', links: [['care@himalayandrop.com', 'mailto:care@himalayandrop.com'], ['WhatsApp', 'https://wa.me/4593936594'], ['Kontakt', '/contact/'], ['Levering', '/policies/shipping-policy/'], ['Returnering og garanti', '/policies/refund-policy/'], ['Log ind', '/account/login/'], ['Opret konto', '/account/register/']] },
  ],
  legal: [['Cookie- og privatlivspolitik', '/policies/privacy-policy/'], ['Handelsbetingelser', '/policies/terms-of-service/'], ['Cookiepolitik', '/policies/cookie-policy/']],
};

// German, French, Spanish, Arabic share the English structure;
// only the words differ.
function build(w) {
  const [shop, ours, know] = en.menu;
  const L = w.labels;
  return {
    menu: [
      {
        ...shop, label: L.shop,
        feature: { ...shop.feature, text: w.shopFeature },
        items: shop.items.map((it, i) => ({ ...it, label: w.shopItems[i][0], text: w.shopItems[i][1], ...(it.blurb ? { blurb: w.shopItems[i][2] } : {}) })),
      },
      {
        ...ours, label: L.ours,
        feature: { ...ours.feature, title: w.oursFeature[0], text: w.oursFeature[1] },
        items: ours.items.map((it, i) => ({ ...it, label: w.oursItems[i][0], text: w.oursItems[i][1] })),
      },
      {
        ...know, label: L.know,
        feature: { ...know.feature, text: w.knowFeature },
        items: know.items.map((it, i) => ({ ...it, label: w.knowItems[i][0], text: w.knowItems[i][1] })),
      },
      { label: L.rewards, href: '/rewards/' },
    ],
    footer: [
      { title: L.shop, links: en.footer[0].links.map(([, h], i) => [[w.shopItems[0][0], ...w.shopItems.slice(1).map((x) => x[0])][i], h]) },
      { title: L.ours, links: en.footer[1].links.map(([, h], i) => [w.oursItems[i][0], h]) },
      { title: L.know, links: en.footer[2].links.map(([, h], i) => [[...w.knowItems.slice(0, 5).map((x) => x[0]), L.rewards][i], h]) },
      { title: L.help, links: en.footer[3].links.map(([l, h], i) => [i < 2 ? l : w.help[i - 2], h]) },
    ],
    legal: en.legal.map(([, h], i) => [w.legal[i], h]),
  };
}

const de = build({
  labels: { shop: 'Shop', ours: 'Wissen', know: 'Entdecken', rewards: 'Rewards', help: 'Support' },
  shopFeature: 'Eine Zutat, ein Ursprung: Skardu, über 5.000 m.',
  shopItems: [
    ['Alle Produkte', 'Die gesamte Himalayan Drop Kollektion'],
    ['Himalaya-Shilajit', 'Himalayan Gold Edition · 30 g', 'VITALITÄT • ANTRIEB • AUSDAUER'],
    ['Skardu-Shilajit', 'Premium Skardu · 30 g', 'VITALITÄT • ENERGIE • SCHLAF'],
    ['Aura Gummies', 'Gold Edition · Erdbeere', 'ENERGIE • GLOW • BALANCE'],
    ['Élan Tropfen', 'Holunder · 30 ml', 'ENERGIE • AUSDAUER • ANTRIEB'],
    ['Vigor Kapseln', 'Daily Wellness Formula · 60', 'ENERGIE • STÄRKE • FOKUS'],
    ['Sets', 'Bis zu 33 % sparen', 'Ausgewählte Rituale, bis zu 33 % sparen'],
  ],
  oursFeature: ['Vom Berg ins Glas', 'Sechs geduldige Schritte und bis zu 60 Tage in der Sonne.'],
  oursItems: [
    ['Echtes Shilajit', 'Herkunft, Reinheit und was es besonders macht'],
    ['Der Prozess', 'Ernte, Filtern, Sonnentrocknung, Prüfung, Abfüllung'],
    ['Inhaltsstoffe', 'Was in jeder Portion steckt'],
    ['Laborergebnisse', 'Finde den Bericht zu deiner Charge'],
    ['Anwendung', 'Harz, Gummies, Tropfen und Kapseln'],
    ['FAQ', 'Antworten auf häufige Fragen'],
  ],
  knowFeature: 'Gewonnen im Himalaya, gemacht für dein tägliches Ritual.',
  knowItems: [
    ['Über uns', 'Warum wir Himalayan Drop gegründet haben'],
    ['Qualität und Standards', 'Standards, nach denen wir herstellen und prüfen'],
    ['Journal', 'Ratgeber und Wissen aus den Bergen'],
    ['Bewertungen', 'Wall of Wellness'],
    ['Händler', 'In 11 Ländern erhältlich'],
    ['Kontakt', 'Wir helfen gerne'],
  ],
  help: ['Kontakt', 'Versand', 'Rückgabe & Garantie', 'Anmelden', 'Registrieren'],
  legal: ['Datenschutzerklärung', 'AGB', 'Cookie-Richtlinie'],
});

const fr = build({
  labels: { shop: 'Boutique', ours: 'Apprendre', know: 'Découvrir', rewards: 'Récompenses', help: 'Support' },
  shopFeature: 'Un ingrédient, une origine : Skardu, au-dessus de 5 000 m.',
  shopItems: [
    ['Tous les produits', 'Toute la collection Himalayan Drop'],
    ['Shilajit de l’Himalaya', 'Himalayan Gold Edition · 30 g', 'VITALITÉ • ÉLAN • ENDURANCE'],
    ['Shilajit de Skardu', 'Premium Skardu · 30 g', 'VITALITÉ • ÉNERGIE • SOMMEIL'],
    ['Aura Gommes', 'Gold Edition · Fraise', 'ÉNERGIE • ÉCLAT • ÉQUILIBRE'],
    ['Élan Gouttes', 'Sureau · 30 ml', 'ÉNERGIE • ENDURANCE • DYNAMISME'],
    ['Vigor Gélules', 'Daily Wellness Formula · 60', 'ÉNERGIE • FORCE • CONCENTRATION'],
    ['Coffrets', 'Jusqu’à 33 % d’économie', 'Rituels choisis, jusqu’à 33 % d’économie'],
  ],
  oursFeature: ['De la montagne au pot', 'Six étapes patientes et jusqu’à 60 jours au soleil.'],
  oursItems: [
    ['Shilajit authentique', 'Origine, pureté et ce qui le distingue'],
    ['Le processus', 'Récolte, filtration, séchage au soleil, tests, conditionnement'],
    ['Ingrédients', 'Ce que contient chaque portion'],
    ['Résultats de laboratoire', 'Consultez le rapport de votre lot'],
    ['Utilisation', 'Résine, gommes, gouttes et gélules'],
    ['FAQ', 'Réponses aux questions fréquentes'],
  ],
  knowFeature: 'Récolté dans l’Himalaya, pensé pour votre rituel quotidien.',
  knowItems: [
    ['À propos', 'Pourquoi nous avons créé Himalayan Drop'],
    ['Qualité et normes', 'Les normes de production et de contrôle'],
    ['Journal', 'Guides et notes venus des montagnes'],
    ['Avis', 'Wall of Wellness'],
    ['Distributeurs', 'Présents dans 11 pays'],
    ['Contact', 'Nous sommes là pour vous aider'],
  ],
  help: ['Contact', 'Livraison', 'Retours et garantie', 'Connexion', 'Créer un compte'],
  legal: ['Politique de confidentialité', 'Conditions générales de vente', 'Politique de cookies'],
});

const es = build({
  labels: { shop: 'Tienda', ours: 'Aprende', know: 'Descubre', rewards: 'Recompensas', help: 'Soporte' },
  shopFeature: 'Un ingrediente, un origen: Skardu, a más de 5.000 m.',
  shopItems: [
    ['Todos los productos', 'Toda la colección Himalayan Drop'],
    ['Shilajit del Himalaya', 'Himalayan Gold Edition · 30 g', 'VITALIDAD • IMPULSO • RESISTENCIA'],
    ['Shilajit de Skardu', 'Premium Skardu · 30 g', 'VITALIDAD • ENERGÍA • SUEÑO'],
    ['Aura Gominolas', 'Gold Edition · Fresa', 'ENERGÍA • BRILLO • EQUILIBRIO'],
    ['Élan Gotas', 'Saúco · 30 ml', 'ENERGÍA • RESISTENCIA • IMPULSO'],
    ['Vigor Cápsulas', 'Daily Wellness Formula · 60', 'ENERGÍA • FUERZA • ENFOQUE'],
    ['Packs', 'Ahorra hasta un 33 %', 'Rituales seleccionados, ahorra hasta un 33 %'],
  ],
  oursFeature: ['De la montaña al tarro', 'Seis pasos pacientes y hasta 60 días al sol.'],
  oursItems: [
    ['Shilajit auténtico', 'Origen, pureza y lo que lo hace único'],
    ['El proceso', 'Recolección, filtrado, secado al sol, análisis, envasado'],
    ['Ingredientes', 'Qué hay en cada porción'],
    ['Resultados de laboratorio', 'Consulta el informe de tu lote'],
    ['Modo de uso', 'Resina, gominolas, gotas y cápsulas'],
    ['Preguntas frecuentes', 'Respuestas a las dudas más comunes'],
  ],
  knowFeature: 'Recolectado en el Himalaya, pensado para tu ritual diario.',
  knowItems: [
    ['Sobre nosotros', 'Por qué creamos Himalayan Drop'],
    ['Calidad y normas', 'Las normas con las que producimos y analizamos'],
    ['Journal', 'Guías y notas desde las montañas'],
    ['Reseñas', 'Wall of Wellness'],
    ['Distribuidores', 'Presentes en 11 países'],
    ['Contacto', 'Estamos aquí para ayudarte'],
  ],
  help: ['Contacto', 'Envíos', 'Devoluciones y garantía', 'Iniciar sesión', 'Crear cuenta'],
  legal: ['Política de privacidad', 'Términos y condiciones', 'Política de cookies'],
});

const ar = build({
  labels: { shop: 'المتجر', ours: 'تعلّم', know: 'اكتشف', rewards: 'المكافآت', help: 'الدعم' },
  shopFeature: 'مكوّن واحد ومصدر واحد: سكردو، على ارتفاع يزيد عن 5000 متر.',
  shopItems: [
    ['جميع المنتجات', 'مجموعة Himalayan Drop الكاملة'],
    ['شيلاجيت هيمالايا', 'Himalayan Gold Edition · 30 غ', 'حيوية • اندفاع • تحمّل'],
    ['شيلاجيت سكاردو', 'Premium Skardu · 30 غ', 'حيوية • طاقة • نوم'],
    ['علكات Aura', 'Gold Edition · فراولة', 'طاقة • إشراق • توازن'],
    ['قطرات Élan', 'البلسان · 30 مل', 'طاقة • تحمّل • حماس'],
    ['كبسولات Vigor', 'Daily Wellness Formula · 60', 'طاقة • قوة • تركيز'],
    ['المجموعات', 'وفّر حتى 33%', 'طقوس مختارة، وفّر حتى 33%'],
  ],
  oursFeature: ['من الجبل إلى العبوة', 'ست خطوات متأنية وحتى 60 يوماً تحت الشمس.'],
  oursItems: [
    ['شيلاجيت أصلي', 'المصدر والنقاء وما يميّزه'],
    ['مراحل الإنتاج', 'الجمع والتصفية والتجفيف بالشمس والفحص والتعبئة'],
    ['المكونات', 'ما يوجد في كل حصة'],
    ['نتائج المختبر', 'اعثر على تقرير دفعتك'],
    ['طريقة الاستخدام', 'الراتنج والعلكات والقطرات والكبسولات'],
    ['الأسئلة الشائعة', 'إجابات عن الأسئلة المتكررة'],
  ],
  knowFeature: 'من قلب جبال الهيمالايا، لطقسك اليومي.',
  knowItems: [
    ['من نحن', 'لماذا أسسنا Himalayan Drop'],
    ['الجودة والمعايير', 'المعايير التي ننتج ونفحص وفقها'],
    ['المدونة', 'أدلة ومعرفة من الجبال'],
    ['التقييمات', 'Wall of Wellness'],
    ['الموزعون', 'متوفر في 11 دولة'],
    ['اتصل بنا', 'نحن هنا لمساعدتك'],
  ],
  help: ['اتصل بنا', 'الشحن', 'الإرجاع والضمان', 'تسجيل الدخول', 'إنشاء حساب'],
  legal: ['سياسة الخصوصية', 'الشروط والأحكام', 'سياسة ملفات تعريف الارتباط'],
});

const ur = build({
  labels: { shop: 'شاپ', ours: 'جانیں', know: 'دریافت کریں', rewards: 'انعامات', help: 'سپورٹ' },
  shopFeature: 'ایک جزو، ایک ماخذ: اسکردو، 5,000 میٹر سے بلند۔',
  shopItems: [
    ['تمام مصنوعات', 'Himalayan Drop کا مکمل کلیکشن'],
    ['ہمالین گولڈ ریزن', 'Himalayan Gold Edition · 30 گرام', 'روزمرہ معمول کے لیے خالص سلاجیت'],
    ['پریمیم اسکردو ریزن', 'Premium Skardu · 30 گرام', 'روزانہ کے لیے ریزن، صرف ایک جزو'],
    ['گمیز', 'Gold Edition · اسٹرابیری', '500 ملی گرام سلاجیت، سفر میں ساتھ'],
    ['ڈراپس', 'ایلڈربیری · 30 ملی لیٹر', 'آسانی سے ملائیں، دن میں تین قطرے'],
    ['کیپسول', 'Daily Wellness Formula · 60', 'زنک کے ساتھ، ٹیسٹوسٹیرون کی نارمل سطح کے لیے'],
    ['بنڈلز', '33% تک بچت', 'منتخب رسومات، 33% تک بچت'],
  ],
  oursFeature: ['پہاڑ سے برتن تک', 'چھ صبر آزما مراحل اور 60 دن تک دھوپ میں۔'],
  oursItems: [
    ['اصل سلاجیت', 'ماخذ، خالص پن اور اس کی انفرادیت'],
    ['تیاری کا طریقہ', 'چناؤ، صفائی، دھوپ میں سکھانا، ٹیسٹ، پیکنگ'],
    ['اجزاء', 'ہر خوراک میں کیا ہے'],
    ['لیب رپورٹس', 'اپنے بیچ کی رپورٹ دیکھیں'],
    ['استعمال کا طریقہ', 'ریزن، گمیز، ڈراپس اور کیپسول'],
    ['عام سوالات', 'اکثر پوچھے جانے والے سوالات کے جوابات'],
  ],
  knowFeature: 'ہمالیہ سے حاصل کردہ، آپ کی روزمرہ رسم کے لیے۔',
  knowItems: [
    ['ہمارے بارے میں', 'ہم نے Himalayan Drop کیوں شروع کیا'],
    ['سرٹیفکیٹس', 'وہ معیار جن پر ہم تیار اور ٹیسٹ کرتے ہیں'],
    ['بلاگ', 'پہاڑوں سے رہنمائی اور معلومات'],
    ['ریویوز', 'ہمارے گاہکوں کی زبانی'],
    ['ڈسٹری بیوٹرز', '11 ممالک میں دستیاب'],
    ['رابطہ', 'ہم مدد کے لیے حاضر ہیں'],
  ],
  help: ['رابطہ', 'ترسیل', 'واپسی اور گارنٹی', 'لاگ ان', 'اکاؤنٹ بنائیں'],
  legal: ['پرائیویسی پالیسی', 'شرائط و ضوابط', 'کوکی پالیسی'],
});

export const site = { en, da, de, fr, es, ar };

// Social profiles shown in the footer and on the contact page.
export const SOCIAL = [
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/himalayandrop_shilajit' },
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1EBw8kieFq/' },
  { key: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@himalayan.drop' },
  { key: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/4593936594' },
];

// Customer support contact details.
export const SUPPORT = { email: 'care@himalayandrop.com', whatsapp: 'https://wa.me/4593936594' };
