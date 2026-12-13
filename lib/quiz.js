// Quiz copy per language. Each question: [title, subtitle, options]. Info screens use their own keys.
// Wording rule (EU): questions are about routine, taste and ingredients. The only health wording is
// the authorised zinc and selenium claims (lib/pdp.js), shown for the Capsules, which carry 15% NRV or more.
export const QZ = {
  en: {
    home: 'Himalayan Drop home', of: '{n} / {t}', all: 'Select all that apply.', one: 'Choose one.',
    q: {
      tried: ['Have you tried shilajit before?', 'There’s no wrong answer.', ['Never', 'Once or twice', 'I take it regularly', 'I’m not sure what it is']],
      cover: ['Besides shilajit, what should your daily routine include?', '', ['Zinc for the immune system', 'Zinc for hair, nails and skin', 'Selenium for cell protection', 'Selenium for thyroid function', 'Nothing else, just pure shilajit']],
      ingredients: ['Which ingredients would you like alongside shilajit?', '', ['L-Citrulline', 'Panax ginseng', 'Zinc', 'Selenium', 'Sea moss', 'Black seed', 'None, only pure shilajit']],
      take: ['How do you like to take a supplement?', '', ['Something tasty I look forward to', 'Quick to swallow, no taste', 'Stirred into water, tea or coffee', 'The pure, traditional way']],
      day: ['Where will your days take it?', '', ['Slow mornings at home', 'Out the door fast', 'In my gym bag', 'Travelling']],
      taste: ['How do you feel about earthy flavours?', '', ['Love them, the stronger the better', 'Fine in small amounts', 'I’d rather taste nothing', 'I prefer something sweet']],
    },
    meet: { h: 'Meet Himalayan shilajit.', hl: 'Straight from Skardu.', p: 'Every Himalayan Drop product starts with the same resin, collected by hand high in the Karakoram.' },
    inside: { h: 'Shilajit plus six companions.', p: 'Our gummies, drops and capsules carry shilajit with six companion ingredients. The resin is pure shilajit, nothing added.', col: 'Per serving', foot: 'Per serving: 2 gummies, 3 drops, 2 capsules. Every amount is on the label.' },
    stack: { h: 'Here’s how Himalayan Drop stacks up.', us: 'Himalayan Drop', them: 'Typical brands', rows: ['Harvested above 5,000 m in Skardu, Pakistan', 'Every batch tested by an independent lab', 'GMP, ISO 22000 and ISO 9001 certified', 'Every amount on the label, no hidden blends'], foot: 'The comparison describes common market practice, not any specific brand.' },
    res: { h: 'Your match is', why: 'Why it fits you', inside: 'Inside every serving', claims: 'Authorised nutrient claims (Capsules)', pure: 'Pure Himalayan shilajit resin. Nothing added.' },
  },
  da: {
    home: 'Himalayan Drop forside', of: '{n} / {t}', all: 'Vælg alt, der passer.', one: 'Vælg én.',
    q: {
      tried: ['Har du prøvet shilajit før?', 'Der er ingen forkerte svar.', ['Aldrig', 'En gang eller to', 'Jeg tager det jævnligt', 'Jeg ved ikke helt, hvad det er']],
      cover: ['Hvad skal din daglige rutine ellers indeholde ud over shilajit?', '', ['Zink til immunsystemet', 'Zink til hår, negle og hud', 'Selen til beskyttelse af cellerne', 'Selen til skjoldbruskkirtlen', 'Intet andet, kun ren shilajit']],
      ingredients: ['Hvilke ingredienser vil du gerne have sammen med shilajit?', '', ['L-citrullin', 'Panax ginseng', 'Zink', 'Selen', 'Sea moss', 'Sort kommen', 'Ingen, kun ren shilajit']],
      take: ['Hvordan tager du helst et kosttilskud?', '', ['Noget lækkert, jeg glæder mig til', 'Hurtigt at sluge, ingen smag', 'Rørt i vand, te eller kaffe', 'Den rene, traditionelle måde']],
      day: ['Hvor skal det med dig i hverdagen?', '', ['Rolige morgener derhjemme', 'Hurtigt ud ad døren', 'I træningstasken', 'På rejse']],
      taste: ['Hvad synes du om jordede smage?', '', ['Elsker dem, jo stærkere jo bedre', 'Fint i små mængder', 'Jeg vil helst ikke smage noget', 'Jeg foretrækker noget sødt']],
    },
    meet: { h: 'Mød Himalaya-shilajit.', hl: 'Direkte fra Skardu.', p: 'Alle Himalayan Drop-produkter starter med den samme resin, samlet i hånden højt oppe i Karakoram.' },
    inside: { h: 'Shilajit plus seks følgeingredienser.', p: 'Vores vingummi, dråber og kapsler indeholder shilajit med seks følgeingredienser. Resinen er ren shilajit uden tilsætninger.', col: 'Pr. portion', foot: 'Pr. portion: 2 vingummier, 3 dråber, 2 kapsler. Alle mængder står på etiketten.' },
    stack: { h: 'Sådan klarer Himalayan Drop sig.', us: 'Himalayan Drop', them: 'Typiske mærker', rows: ['Høstet over 5.000 m i Skardu, Pakistan', 'Hver batch testes af et uafhængigt laboratorium', 'GMP-, ISO 22000- og ISO 9001-certificeret', 'Alle mængder på etiketten, ingen skjulte blandinger'], foot: 'Sammenligningen beskriver almindelig praksis på markedet, ikke et bestemt mærke.' },
    res: { h: 'Dit match er', why: 'Derfor passer det til dig', inside: 'I hver portion', claims: 'Godkendte ernæringsanprisninger (kapsler)', pure: 'Ren Himalaya-shilajit resin. Intet tilsat.' },
  },
  de: {
    home: 'Himalayan Drop Startseite', of: '{n} / {t}', all: 'Wähle alles Zutreffende.', one: 'Wähle eine Antwort.',
    q: {
      tried: ['Hast du Shilajit schon probiert?', 'Es gibt keine falsche Antwort.', ['Noch nie', 'Ein- oder zweimal', 'Ich nehme es regelmäßig', 'Ich weiß nicht genau, was das ist']],
      cover: ['Was soll deine tägliche Routine neben Shilajit enthalten?', '', ['Zink für das Immunsystem', 'Zink für Haare, Nägel und Haut', 'Selen für den Zellschutz', 'Selen für die Schilddrüse', 'Nichts weiter, nur reines Shilajit']],
      ingredients: ['Welche Zutaten möchtest du zusätzlich zu Shilajit?', '', ['L-Citrullin', 'Panax Ginseng', 'Zink', 'Selen', 'Sea Moss', 'Schwarzkümmel', 'Keine, nur reines Shilajit']],
      take: ['Wie nimmst du ein Nahrungsergänzungsmittel am liebsten?', '', ['Etwas Leckeres, auf das ich mich freue', 'Schnell geschluckt, ohne Geschmack', 'In Wasser, Tee oder Kaffee gerührt', 'Pur und traditionell']],
      day: ['Wohin begleitet es dich?', '', ['Ruhige Morgen zu Hause', 'Schnell aus dem Haus', 'In der Sporttasche', 'Auf Reisen']],
      taste: ['Wie stehst du zu erdigen Aromen?', '', ['Ich liebe sie, je kräftiger, desto besser', 'In kleinen Mengen okay', 'Ich möchte lieber nichts schmecken', 'Ich mag es lieber süß']],
    },
    meet: { h: 'Das ist Himalaya-Shilajit.', hl: 'Direkt aus Skardu.', p: 'Jedes Himalayan-Drop-Produkt beginnt mit demselben Harz, von Hand gesammelt hoch im Karakorum.' },
    inside: { h: 'Shilajit plus sechs Begleitstoffe.', p: 'Unsere Gummies, Tropfen und Kapseln enthalten Shilajit mit sechs Begleitstoffen. Das Harz ist reines Shilajit ohne Zusätze.', col: 'Pro Portion', foot: 'Pro Portion: 2 Gummies, 3 Tropfen, 2 Kapseln. Jede Menge steht auf dem Etikett.' },
    stack: { h: 'So schneidet Himalayan Drop ab.', us: 'Himalayan Drop', them: 'Typische Marken', rows: ['Geerntet über 5.000 m in Skardu, Pakistan', 'Jede Charge von einem unabhängigen Labor geprüft', 'GMP-, ISO 22000- und ISO 9001-zertifiziert', 'Jede Menge auf dem Etikett, keine versteckten Mischungen'], foot: 'Der Vergleich beschreibt übliche Marktpraxis, keine bestimmte Marke.' },
    res: { h: 'Dein Match ist', why: 'Warum es zu dir passt', inside: 'In jeder Portion', claims: 'Zugelassene nährwertbezogene Angaben (Kapseln)', pure: 'Reines Himalaya-Shilajit-Harz. Nichts zugesetzt.' },
  },
  fr: {
    home: 'Accueil Himalayan Drop', of: '{n} / {t}', all: 'Sélectionnez tout ce qui s’applique.', one: 'Choisissez une réponse.',
    q: {
      tried: ['Avez-vous déjà essayé le shilajit ?', 'Il n’y a pas de mauvaise réponse.', ['Jamais', 'Une ou deux fois', 'J’en prends régulièrement', 'Je ne sais pas vraiment ce que c’est']],
      cover: ['En plus du shilajit, que doit contenir votre routine quotidienne ?', '', ['Du zinc pour le système immunitaire', 'Du zinc pour les cheveux, les ongles et la peau', 'Du sélénium pour la protection des cellules', 'Du sélénium pour la fonction thyroïdienne', 'Rien d’autre, juste du shilajit pur']],
      ingredients: ['Quels ingrédients aimeriez-vous avec le shilajit ?', '', ['L-citrulline', 'Panax ginseng', 'Zinc', 'Sélénium', 'Mousse de mer', 'Nigelle', 'Aucun, seulement du shilajit pur']],
      take: ['Comment préférez-vous prendre un complément ?', '', ['Quelque chose de bon que j’attends avec plaisir', 'Rapide à avaler, sans goût', 'Dans de l’eau, du thé ou du café', 'Pur, à la manière traditionnelle']],
      day: ['Où vous accompagnera-t-il ?', '', ['Des matins calmes à la maison', 'Je pars vite le matin', 'Dans mon sac de sport', 'En voyage']],
      taste: ['Que pensez-vous des saveurs terreuses ?', '', ['Je les adore, plus c’est intense mieux c’est', 'Ça va en petite quantité', 'Je préfère ne rien goûter', 'Je préfère quelque chose de sucré']],
    },
    meet: { h: 'Voici le shilajit de l’Himalaya.', hl: 'Directement de Skardu.', p: 'Chaque produit Himalayan Drop part de la même résine, récoltée à la main au cœur du Karakoram.' },
    inside: { h: 'Le shilajit et six compagnons.', p: 'Nos gommes, gouttes et gélules associent le shilajit à six ingrédients complémentaires. La résine est du shilajit pur, sans rien d’ajouté.', col: 'Par portion', foot: 'Par portion : 2 gommes, 3 gouttes, 2 gélules. Chaque quantité figure sur l’étiquette.' },
    stack: { h: 'Himalayan Drop face aux autres.', us: 'Himalayan Drop', them: 'Marques courantes', rows: ['Récolté au-dessus de 5 000 m à Skardu, au Pakistan', 'Chaque lot analysé par un laboratoire indépendant', 'Certifié GMP, ISO 22000 et ISO 9001', 'Chaque quantité sur l’étiquette, aucun mélange caché'], foot: 'La comparaison décrit des pratiques courantes du marché, pas une marque précise.' },
    res: { h: 'Votre format est', why: 'Pourquoi il vous correspond', inside: 'Dans chaque portion', claims: 'Allégations nutritionnelles autorisées (gélules)', pure: 'Résine de shilajit pur de l’Himalaya. Rien d’ajouté.' },
  },
  es: {
    home: 'Inicio de Himalayan Drop', of: '{n} / {t}', all: 'Elige todas las que apliquen.', one: 'Elige una.',
    q: {
      tried: ['¿Has probado el shilajit antes?', 'No hay respuestas incorrectas.', ['Nunca', 'Una o dos veces', 'Lo tomo con regularidad', 'No sé muy bien qué es']],
      cover: ['Además del shilajit, ¿qué debería incluir tu rutina diaria?', '', ['Zinc para el sistema inmunitario', 'Zinc para el cabello, las uñas y la piel', 'Selenio para la protección de las células', 'Selenio para la función tiroidea', 'Nada más, solo shilajit puro']],
      ingredients: ['¿Qué ingredientes te gustaría junto al shilajit?', '', ['L-citrulina', 'Panax ginseng', 'Zinc', 'Selenio', 'Musgo marino', 'Comino negro', 'Ninguno, solo shilajit puro']],
      take: ['¿Cómo prefieres tomar un suplemento?', '', ['Algo rico que me apetezca', 'Rápido de tragar, sin sabor', 'Disuelto en agua, té o café', 'Puro, a la manera tradicional']],
      day: ['¿Adónde te acompañará?', '', ['Mañanas tranquilas en casa', 'Salgo deprisa de casa', 'En la bolsa del gimnasio', 'De viaje']],
      taste: ['¿Qué te parecen los sabores terrosos?', '', ['Me encantan, cuanto más intensos mejor', 'Bien en pequeñas cantidades', 'Prefiero no notar nada', 'Prefiero algo dulce']],
    },
    meet: { h: 'Te presentamos el shilajit del Himalaya.', hl: 'Directo de Skardu.', p: 'Todos los productos de Himalayan Drop parten de la misma resina, recogida a mano en lo alto del Karakórum.' },
    inside: { h: 'Shilajit y seis acompañantes.', p: 'Nuestras gominolas, gotas y cápsulas combinan shilajit con seis ingredientes complementarios. La resina es shilajit puro, sin nada añadido.', col: 'Por porción', foot: 'Por porción: 2 gominolas, 3 gotas, 2 cápsulas. Cada cantidad figura en la etiqueta.' },
    stack: { h: 'Así se compara Himalayan Drop.', us: 'Himalayan Drop', them: 'Marcas habituales', rows: ['Recolectado a más de 5.000 m en Skardu, Pakistán', 'Cada lote analizado por un laboratorio independiente', 'Certificado GMP, ISO 22000 e ISO 9001', 'Cada cantidad en la etiqueta, sin mezclas ocultas'], foot: 'La comparación describe prácticas habituales del mercado, no una marca concreta.' },
    res: { h: 'Tu formato es', why: 'Por qué encaja contigo', inside: 'En cada porción', claims: 'Declaraciones nutricionales autorizadas (cápsulas)', pure: 'Resina de shilajit puro del Himalaya. Nada añadido.' },
  },
  ar: {
    home: 'الصفحة الرئيسية لـ Himalayan Drop', of: '{n} / {t}', all: 'اختر كل ما ينطبق.', one: 'اختر إجابة واحدة.',
    q: {
      tried: ['هل جرّبت الشيلاجيت من قبل؟', 'لا توجد إجابة خاطئة.', ['أبدًا', 'مرة أو مرتين', 'أتناوله بانتظام', 'لست متأكدًا ما هو']],
      cover: ['إلى جانب الشيلاجيت، ماذا يجب أن يتضمن روتينك اليومي؟', '', ['الزنك لجهاز المناعة', 'الزنك للشعر والأظافر والبشرة', 'السيلينيوم لحماية الخلايا', 'السيلينيوم لوظيفة الغدة الدرقية', 'لا شيء آخر، شيلاجيت نقي فقط']],
      ingredients: ['ما المكونات التي تريدها مع الشيلاجيت؟', '', ['إل-سيترولين', 'جينسنغ باناكس', 'الزنك', 'السيلينيوم', 'طحلب البحر', 'الحبة السوداء', 'لا شيء، شيلاجيت نقي فقط']],
      take: ['كيف تفضّل تناول المكمل الغذائي؟', '', ['شيء لذيذ أنتظره', 'سريع البلع، بلا طعم', 'مذابًا في الماء أو الشاي أو القهوة', 'نقيًا، بالطريقة التقليدية']],
      day: ['أين سيرافقك؟', '', ['صباحات هادئة في المنزل', 'أخرج مسرعًا', 'في حقيبة النادي', 'في السفر']],
      taste: ['ما رأيك في النكهات الترابية؟', '', ['أحبها، كلما كانت أقوى كان أفضل', 'مقبولة بكميات صغيرة', 'أفضّل ألا أتذوق شيئًا', 'أفضّل شيئًا حلوًا']],
    },
    meet: { h: 'تعرّف على شيلاجيت الهيمالايا.', hl: 'مباشرة من سكاردو.', p: 'كل منتجات Himalayan Drop تبدأ بالراتنج نفسه، المجموع يدويًا في أعالي جبال قراقرم.' },
    inside: { h: 'شيلاجيت وستة مكونات مرافقة.', p: 'تجمع العلكات والقطرات والكبسولات بين الشيلاجيت وستة مكونات مرافقة. أما الراتنج فهو شيلاجيت نقي بلا إضافات.', col: 'لكل حصة', foot: 'لكل حصة: علكتان، 3 قطرات، كبسولتان. كل الكميات مذكورة على الملصق.' },
    stack: { h: 'هكذا تتفوق Himalayan Drop.', us: 'Himalayan Drop', them: 'العلامات المعتادة', rows: ['محصود على ارتفاع يزيد عن 5000 م في سكاردو، باكستان', 'كل دفعة يفحصها مختبر مستقل', 'حاصل على شهادات GMP وISO 22000 وISO 9001', 'كل الكميات على الملصق، بلا خلطات مخفية'], foot: 'تصف المقارنة الممارسات الشائعة في السوق، لا علامة بعينها.' },
    res: { h: 'الأنسب لك هو', why: 'لماذا يناسبك', inside: 'في كل حصة', claims: 'ادعاءات غذائية معتمدة (الكبسولات)', pure: 'راتنج شيلاجيت هيمالايا نقي. بلا إضافات.' },
  },
};

// Product names, reasons and shared labels per language (moved from the old home quiz).
export const BASE = 
{
 "en": {
  "f": {
   "resin": [
    "Himalayan Shilajit resin",
    [
     "The purest, most traditional form",
     "A small portion dissolved in warm water or tea",
     "Made for an unhurried daily ritual"
    ]
   ],
   "drops": [
    "Élan Drops",
    [
     "Measured drops into water, coffee or a smoothie",
     "Elderberry flavour",
     "A small bottle that fits a gym bag"
    ]
   ],
   "gummies": [
    "Aura Gummies",
    [
     "Strawberry flavour",
     "Nothing to measure or mix",
     "An easy first step into shilajit"
    ]
   ],
   "capsules": [
    "Vigor Capsules",
    [
     "No taste, nothing to mix",
     "Swallow with water in seconds",
     "Easy to pack for work and travel"
    ]
   ]
  },
  "silver": "Skardu Shilajit",
  "note": "This quiz helps you choose a format. It is not medical advice. Food supplements should not replace a varied diet.",
  "also": "Also a good fit:",
  "shop": "Shop {x}",
  "details": "See details",
  "retake": "Retake the quiz",
  "cont": "Continue",
  "back": "Back",
  "match": "Your match",
  "orResin": "Prefer a lighter cream jar? Try {x}."
 },
 "da": {
  "f": {
   "resin": [
    "Himalaya-shilajit resin",
    [
     "Den reneste, mest traditionelle form",
     "En lille portion opløst i varmt vand eller te",
     "Skabt til et roligt dagligt ritual"
    ]
   ],
   "drops": [
    "Élan Dråber",
    [
     "Afmålte dråber i vand, kaffe eller smoothie",
     "Hyldebærsmag",
     "En lille flaske, der passer i træningstasken"
    ]
   ],
   "gummies": [
    "Aura Vingummi",
    [
     "Jordbærsmag",
     "Intet at afmåle eller blande",
     "En nem første vej ind i shilajit"
    ]
   ],
   "capsules": [
    "Vigor Kapsler",
    [
     "Ingen smag, intet at blande",
     "Slug med vand på få sekunder",
     "Nemme at tage med på arbejde og rejser"
    ]
   ]
  },
  "silver": "Skardu-shilajit",
  "note": "Quizzen hjælper dig med at vælge form. Den er ikke medicinsk rådgivning. Kosttilskud bør ikke erstatte en varieret kost.",
  "also": "Passer også godt:",
  "shop": "Køb {x}",
  "details": "Se detaljer",
  "retake": "Tag quizzen igen",
  "cont": "Fortsæt",
  "back": "Tilbage",
  "match": "Dit match",
  "orResin": "Foretrækker du den lyse krukke? Prøv {x}."
 },
 "de": {
  "f": {
   "resin": [
    "Himalayan Gold Harz",
    [
     "Die reinste, traditionellste Form",
     "Eine kleine Portion in warmem Wasser oder Tee gelöst",
     "Gemacht für ein ruhiges tägliches Ritual"
    ]
   ],
   "drops": [
    "Élan Shilajit Tropfen",
    [
     "Abgemessene Tropfen in Wasser, Kaffee oder Smoothie",
     "Holundergeschmack",
     "Eine kleine Flasche für die Sporttasche"
    ]
   ],
   "gummies": [
    "Aura Shilajit Gummies",
    [
     "Erdbeergeschmack",
     "Nichts abmessen, nichts mischen",
     "Ein leichter Einstieg in Shilajit"
    ]
   ],
   "capsules": [
    "Vigor Shilajit Kapseln",
    [
     "Kein Geschmack, nichts zu mischen",
     "In Sekunden mit Wasser geschluckt",
     "Leicht mitzunehmen für Arbeit und Reisen"
    ]
   ]
  },
  "silver": "Premium Skardu Harz",
  "note": "Das Quiz hilft dir bei der Wahl der Form. Es ist keine medizinische Beratung. Nahrungsergänzungsmittel ersetzen keine abwechslungsreiche Ernährung.",
  "also": "Passt auch gut:",
  "shop": "{x} kaufen",
  "details": "Details ansehen",
  "retake": "Quiz wiederholen",
  "cont": "Weiter",
  "back": "Zurück",
  "match": "Dein Match",
  "orResin": "Lieber das helle Glas? Probiere {x}."
 },
 "fr": {
  "f": {
   "resin": [
    "Résine Himalayan Gold",
    [
     "La forme la plus pure et la plus traditionnelle",
     "Une petite portion dissoute dans de l’eau chaude ou du thé",
     "Pensée pour un rituel quotidien sans hâte"
    ]
   ],
   "drops": [
    "Élan Gouttes Shilajit",
    [
     "Des gouttes dosées dans l’eau, le café ou un smoothie",
     "Saveur sureau",
     "Un petit flacon qui tient dans un sac de sport"
    ]
   ],
   "gummies": [
    "Aura Gommes Shilajit",
    [
     "Saveur fraise",
     "Rien à doser ni à mélanger",
     "Une première approche facile du shilajit"
    ]
   ],
   "capsules": [
    "Vigor Gélules Shilajit",
    [
     "Sans goût, rien à mélanger",
     "Avalées avec de l’eau en quelques secondes",
     "Faciles à emporter au travail et en voyage"
    ]
   ]
  },
  "silver": "Résine Premium Skardu",
  "note": "Ce quiz vous aide à choisir un format. Ce n’est pas un avis médical. Les compléments alimentaires ne remplacent pas une alimentation variée.",
  "also": "Convient aussi :",
  "shop": "Acheter {x}",
  "details": "Voir les détails",
  "retake": "Refaire le quiz",
  "cont": "Continuer",
  "back": "Retour",
  "match": "Votre format",
  "orResin": "Vous préférez le pot clair ? Essayez {x}."
 },
 "es": {
  "f": {
   "resin": [
    "Resina Himalayan Gold",
    [
     "La forma más pura y tradicional",
     "Una pequeña porción disuelta en agua caliente o té",
     "Pensada para un ritual diario sin prisas"
    ]
   ],
   "drops": [
    "Élan Gotas Shilajit",
    [
     "Gotas medidas en agua, café o un batido",
     "Sabor saúco",
     "Un frasco pequeño que cabe en la bolsa de deporte"
    ]
   ],
   "gummies": [
    "Aura Gominolas Shilajit",
    [
     "Sabor fresa",
     "Nada que medir ni mezclar",
     "Una forma fácil de empezar con el shilajit"
    ]
   ],
   "capsules": [
    "Vigor Cápsulas Shilajit",
    [
     "Sin sabor, nada que mezclar",
     "Se toman con agua en segundos",
     "Fáciles de llevar al trabajo y de viaje"
    ]
   ]
  },
  "silver": "Resina Premium Skardu",
  "note": "Este test te ayuda a elegir un formato. No es consejo médico. Los complementos alimenticios no sustituyen una dieta variada.",
  "also": "También te encaja:",
  "shop": "Comprar {x}",
  "details": "Ver detalles",
  "retake": "Repetir el test",
  "cont": "Continuar",
  "back": "Atrás",
  "match": "Tu formato",
  "orResin": "¿Prefieres el tarro claro? Prueba {x}."
 },
 "ar": {
  "f": {
   "resin": [
    "راتنج الهيمالايا الذهبي",
    [
     "الشكل الأنقى والأكثر تقليدية",
     "كمية صغيرة تذاب في ماء دافئ أو شاي",
     "مصنوع لطقس يومي هادئ"
    ]
   ],
   "drops": [
    "قطرات شيلاجيت Élan",
    [
     "قطرات مقاسة في الماء أو القهوة أو العصير",
     "بنكهة البلسان",
     "زجاجة صغيرة تناسب حقيبة الرياضة"
    ]
   ],
   "gummies": [
    "علكات شيلاجيت Aura",
    [
     "بنكهة الفراولة",
     "لا قياس ولا خلط",
     "بداية سهلة مع الشيلاجيت"
    ]
   ],
   "capsules": [
    "كبسولات شيلاجيت Vigor",
    [
     "بلا طعم ولا خلط",
     "تُبلع مع الماء في ثوانٍ",
     "سهلة الحمل للعمل والسفر"
    ]
   ]
  },
  "silver": "راتنج سكردو الفاخر",
  "note": "يساعدك هذا الاختبار على اختيار الشكل. وهو ليس نصيحة طبية. لا تحل المكملات الغذائية محل نظام غذائي متنوع.",
  "also": "مناسب أيضًا:",
  "shop": "تسوّق {x}",
  "details": "عرض التفاصيل",
  "retake": "أعد الاختبار",
  "cont": "متابعة",
  "back": "رجوع",
  "match": "الأنسب لك",
  "orResin": "تفضّل البرطمان الفاتح؟ جرّب {x}."
 }
};

export const PRODUCTS = {
  resin: { handle: 'shilajit-gold-resin', img: '/images/pack-gold.webp', alt: 'shilajit-silver-resin' },
  drops: { handle: 'shilajit-drops', img: '/images/pack-drops.webp' },
  gummies: { handle: 'shilajit-gummies', img: '/images/pack-gummies.webp' },
  capsules: { handle: 'shilajit-capsules', img: '/images/pack-capsules.webp' },
};
export const ORDER = ['resin', 'drops', 'capsules', 'gummies'];
export const FORMULA = ['gummies', 'drops', 'capsules'];

// The ten screens. Questions score the formats (index-matched with the options); info screens teach.
const C = { capsules: 2, gummies: 1, drops: 1 };
export const STEPS = [
  { q: 'tried', multi: false, s: [{ gummies: 2, capsules: 1 }, { drops: 1, capsules: 1 }, { resin: 3 }, { gummies: 2 }] },
  { q: 'cover', multi: true, s: [{ capsules: 3 }, { capsules: 3 }, { capsules: 3 }, { capsules: 3 }, { resin: 3 }], none: 4 },
  { info: 'meet' },
  { q: 'ingredients', multi: true, s: [C, C, C, C, C, C, { resin: 3 }], none: 6 },
  { info: 'inside' },
  { q: 'take', multi: true, s: [{ gummies: 3 }, { capsules: 3 }, { drops: 2, resin: 1 }, { resin: 3 }] },
  { q: 'day', multi: true, s: [{ resin: 2 }, { capsules: 2, gummies: 1 }, { drops: 2 }, { capsules: 2, gummies: 1 }] },
  { info: 'stack' },
  { q: 'taste', multi: false, s: [{ resin: 3, drops: 1 }, { drops: 2, capsules: 1 }, { capsules: 3 }, { gummies: 3 }] },
  { result: true },
];
