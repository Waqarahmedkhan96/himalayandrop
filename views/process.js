import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import LLink from '@/components/LLink';
import { CtaCards } from '@/components/Blocks';
import { pageMeta } from '@/lib/seo';
import { tr } from '@/lib/i18n';

export const meta = (lang) => pageMeta('process', lang, '/process/');

const COPY = {
  "en": {
    "hero": {
      "eyebrow": "The process",
      "title": "Slow by",
      "accent": "design.",
      "lead": "From a rope on a cliff face to a sealed amber jar. Every step is done by hand, the traditional way."
    },
    "stats": [
      [
        "5,500 m+",
        "Hand-harvested at"
      ],
      [
        "6–8",
        "Rounds of filtration"
      ],
      [
        "Up to 60",
        "Days of natural sun-drying"
      ],
      [
        "2",
        "Independent heavy-metal tests"
      ]
    ],
    "steps": [
      {
        "title": "Harvested by hand, above 5,500 m",
        "text": "Our harvesters climb the sheer rock faces of the high mountains, secured by a rope tied around the body. Hanging over the drop, they pick the shilajit-bearing stones out of the rock by hand, one at a time.",
        "fact": "By hand, by rope",
        "img": "/images/authentic/harvester.webp",
        "alt": "A harvester hanging on a rope against a high rock face, picking shilajit stones"
      },
      {
        "title": "From stone to liquid",
        "text": "The stones are broken down and soaked in mineral and filtered water only. Slowly, the resin dissolves out of the rock and into the water. Nothing else is added.",
        "fact": "Mineral and filtered water only",
        "img": "/images/authentic/dissolve.webp",
        "alt": "Shilajit stones dissolving in a steel bowl of mineral water"
      },
      {
        "title": "Filtered six to eight times",
        "text": "The liquid is filtered six to eight times until every trace of sand, stone and impurity is gone, which also keeps heavy metals out. We follow the same 3,000-year-old traditional method, and the whole process follows the Ayurvedic way, so the shilajit keeps its natural character.",
        "fact": "6–8 filtrations",
        "img": "/images/authentic/filter.webp",
        "alt": "Dark shilajit liquid being poured through a muslin cloth"
      },
      {
        "title": "Dried by the sun, up to 60 days",
        "text": "We never dehydrate or evaporate our shilajit with heat. The purified liquid rests in jars in the open air and dries slowly in the sun. Depending on the weather, this takes up to 60 days.",
        "fact": "No heat, no hurry",
        "img": "/images/authentic/sun.webp",
        "alt": "Glass jars of shilajit drying in the sun with snow peaks behind"
      },
      {
        "title": "Tested twice for heavy metals",
        "text": "Independent laboratories test every batch twice for heavy metals and analyse its composition. You can read the results for your own batch.",
        "fact": "Two independent tests",
        "img": "/images/certs/lab-report-sample.webp",
        "alt": "Sample lab report"
      },
      {
        "title": "Sealed in UV-protected amber glass",
        "text": "Once everything is in order, the shilajit is packed into UV-protected amber glass jars, so it reaches you in its purest form.",
        "fact": "Purest form",
        "img": "JARS",
        "alt": "Himalayan Drop shilajit jars"
      }
    ],
    "stepWord": "Step",
    "labCta": "See lab results"
  },
  "da": {
    "hero": {
      "eyebrow": "Processen",
      "title": "Langsom",
      "accent": "med vilje.",
      "lead": "Fra et reb på en klippevæg til en forseglet ravfarvet krukke. Hvert trin sker i hånden, på den traditionelle måde."
    },
    "stats": [
      [
        "5.500 m+",
        "Håndhøstet i"
      ],
      [
        "6–8",
        "Filtreringsrunder"
      ],
      [
        "Op til 60",
        "Dages naturlig soltørring"
      ],
      [
        "2",
        "Uafhængige tungmetaltests"
      ]
    ],
    "steps": [
      {
        "title": "Høstet i hånden, over 5.500 m",
        "text": "Vores høstfolk klatrer op ad de stejle klippevægge højt i bjergene, sikret af et reb bundet om kroppen. Hængende over afgrunden plukker de de shilajit-holdige sten ud af klippen med hånden, én ad gangen.",
        "fact": "I hånden, i reb",
        "img": "/images/authentic/harvester.webp",
        "alt": "En høstmand hænger i et reb ved en høj klippevæg og plukker shilajit-sten"
      },
      {
        "title": "Fra sten til væske",
        "text": "Stenene knuses og lægges i blød i kun mineralvand og filtreret vand. Langsomt opløses resinen fra klippen og ud i vandet. Der tilsættes intet andet.",
        "fact": "Kun mineralvand og filtreret vand",
        "img": "/images/authentic/dissolve.webp",
        "alt": "Shilajit-sten opløses i en stålskål med mineralvand"
      },
      {
        "title": "Filtreret seks til otte gange",
        "text": "Væsken filtreres seks til otte gange, til hvert spor af sand, sten og urenheder er væk, og tungmetaller holdes ude. Vi følger den samme 3.000 år gamle traditionelle metode, og hele processen følger den ayurvediske vej, så shilajiten bevarer sin naturlige karakter.",
        "fact": "6–8 filtreringer",
        "img": "/images/authentic/filter.webp",
        "alt": "Mørk shilajit-væske hældes gennem en musselinklud"
      },
      {
        "title": "Tørret af solen, op til 60 dage",
        "text": "Vi dehydrerer eller inddamper aldrig vores shilajit med varme. Den rensede væske hviler i krukker under åben himmel og tørrer langsomt i solen. Afhængigt af vejret tager det op til 60 dage.",
        "fact": "Ingen varme, ingen hast",
        "img": "/images/authentic/sun.webp",
        "alt": "Glaskrukker med shilajit tørrer i solen med snetoppe bagved"
      },
      {
        "title": "Testet to gange for tungmetaller",
        "text": "Uafhængige laboratorier tester hver batch to gange for tungmetaller og analyserer dens sammensætning. Du kan læse resultaterne for din egen batch.",
        "fact": "To uafhængige tests",
        "img": "/images/certs/lab-report-sample.webp",
        "alt": "Eksempel på laboratorierapport"
      },
      {
        "title": "Forseglet i UV-beskyttet ravglas",
        "text": "Når alt er i orden, pakkes shilajiten i UV-beskyttede krukker af ravglas, så den når frem til dig i sin reneste form.",
        "fact": "Reneste form",
        "img": "JARS",
        "alt": "Himalayan Drop shilajit-krukker"
      }
    ],
    "stepWord": "Trin",
    "labCta": "Se laboratorieresultater"
  },
  "de": {
    "hero": {
      "eyebrow": "Der Prozess",
      "title": "Langsam,",
      "accent": "mit Absicht.",
      "lead": "Vom Seil an der Felswand bis zum versiegelten Bernsteinglas. Jeder Schritt geschieht von Hand, auf traditionelle Weise."
    },
    "stats": [
      [
        "5.500 m+",
        "Von Hand geerntet auf"
      ],
      [
        "6–8",
        "Filtrationsrunden"
      ],
      [
        "Bis zu 60",
        "Tage natürliche Sonnentrocknung"
      ],
      [
        "2",
        "Unabhängige Schwermetalltests"
      ]
    ],
    "steps": [
      {
        "title": "Von Hand geerntet, über 5.500 m",
        "text": "Unsere Sammler klettern an den steilen Felswänden der Hochgebirge hinauf, gesichert durch ein Seil um den Körper. Über dem Abgrund hängend, lösen sie die Shilajit-haltigen Steine von Hand aus dem Fels, einen nach dem anderen.",
        "fact": "Von Hand, am Seil",
        "img": "/images/authentic/harvester.webp",
        "alt": "Ein Sammler hängt an einem Seil an einer hohen Felswand und löst Shilajit-Steine"
      },
      {
        "title": "Vom Stein zur Flüssigkeit",
        "text": "Die Steine werden zerkleinert und nur in Mineralwasser und gefiltertem Wasser eingeweicht. Langsam löst sich das Resin aus dem Gestein ins Wasser. Es wird nichts anderes hinzugefügt.",
        "fact": "Nur Mineral- und gefiltertes Wasser",
        "img": "/images/authentic/dissolve.webp",
        "alt": "Shilajit-Steine lösen sich in einer Stahlschüssel mit Mineralwasser"
      },
      {
        "title": "Sechs- bis achtmal gefiltert",
        "text": "Die Flüssigkeit wird sechs- bis achtmal gefiltert, bis jede Spur von Sand, Stein und Verunreinigung entfernt ist und Schwermetalle draußen bleiben. Wir folgen derselben 3.000 Jahre alten traditionellen Methode, und der gesamte Prozess folgt dem ayurvedischen Weg, damit das Shilajit seinen natürlichen Charakter behält.",
        "fact": "6–8 Filtrationen",
        "img": "/images/authentic/filter.webp",
        "alt": "Dunkle Shilajit-Flüssigkeit wird durch ein Musselintuch gegossen"
      },
      {
        "title": "Von der Sonne getrocknet, bis zu 60 Tage",
        "text": "Wir entwässern oder verdampfen unser Shilajit nie mit Hitze. Die gereinigte Flüssigkeit ruht in Gläsern unter freiem Himmel und trocknet langsam in der Sonne. Je nach Wetter dauert das bis zu 60 Tage.",
        "fact": "Keine Hitze, keine Eile",
        "img": "/images/authentic/sun.webp",
        "alt": "Gläser mit Shilajit trocknen in der Sonne vor Schneegipfeln"
      },
      {
        "title": "Zweimal auf Schwermetalle geprüft",
        "text": "Unabhängige Labore prüfen jede Charge zweimal auf Schwermetalle und analysieren ihre Zusammensetzung. Die Ergebnisse für deine Charge kannst du selbst nachlesen.",
        "fact": "Zwei unabhängige Tests",
        "img": "/images/certs/lab-report-sample.webp",
        "alt": "Beispiel eines Laborberichts"
      },
      {
        "title": "Versiegelt in UV-geschütztem Bernsteinglas",
        "text": "Wenn alles in Ordnung ist, wird das Shilajit in UV-geschützte Bernsteinglas-Gläser abgefüllt und erreicht dich in seiner reinsten Form.",
        "fact": "Reinste Form",
        "img": "JARS",
        "alt": "Himalayan Drop Shilajit-Gläser"
      }
    ],
    "stepWord": "Schritt",
    "labCta": "Laborergebnisse ansehen"
  },
  "fr": {
    "hero": {
      "eyebrow": "Le processus",
      "title": "Lent,",
      "accent": "par choix.",
      "lead": "D’une corde sur une paroi rocheuse à un pot ambré scellé. Chaque étape se fait à la main, à la manière traditionnelle."
    },
    "stats": [
      [
        "5 500 m+",
        "Récolté à la main à"
      ],
      [
        "6–8",
        "Passages de filtration"
      ],
      [
        "Jusqu’à 60",
        "Jours de séchage naturel au soleil"
      ],
      [
        "2",
        "Tests indépendants de métaux lourds"
      ]
    ],
    "steps": [
      {
        "title": "Récolté à la main, au-dessus de 5 500 m",
        "text": "Nos récolteurs gravissent les parois abruptes de la haute montagne, assurés par une corde nouée autour du corps. Suspendus au-dessus du vide, ils détachent à la main les pierres riches en shilajit, une à une.",
        "fact": "À la main, à la corde",
        "img": "/images/authentic/harvester.webp",
        "alt": "Un récolteur suspendu à une corde contre une haute paroi rocheuse, cueillant des pierres de shilajit"
      },
      {
        "title": "De la pierre au liquide",
        "text": "Les pierres sont concassées puis mises à tremper dans de l’eau minérale et de l’eau filtrée uniquement. Lentement, la résine se dissout de la roche dans l’eau. Rien d’autre n’est ajouté.",
        "fact": "Eau minérale et filtrée uniquement",
        "img": "/images/authentic/dissolve.webp",
        "alt": "Des pierres de shilajit se dissolvent dans un bol en acier rempli d’eau minérale"
      },
      {
        "title": "Filtré six à huit fois",
        "text": "Le liquide est filtré six à huit fois, jusqu’à ce que toute trace de sable, de pierre et d’impureté disparaisse, ce qui garde aussi les métaux lourds à l’écart. Nous suivons la même méthode traditionnelle vieille de 3 000 ans, et tout le processus suit la voie ayurvédique, pour que le shilajit garde son caractère naturel.",
        "fact": "6–8 filtrations",
        "img": "/images/authentic/filter.webp",
        "alt": "Liquide de shilajit foncé versé à travers un linge de mousseline"
      },
      {
        "title": "Séché par le soleil, jusqu’à 60 jours",
        "text": "Nous ne déshydratons ni n’évaporons jamais notre shilajit par la chaleur. Le liquide purifié repose dans des pots à l’air libre et sèche lentement au soleil. Selon la météo, cela prend jusqu’à 60 jours.",
        "fact": "Sans chaleur, sans hâte",
        "img": "/images/authentic/sun.webp",
        "alt": "Pots de shilajit séchant au soleil devant des sommets enneigés"
      },
      {
        "title": "Testé deux fois pour les métaux lourds",
        "text": "Des laboratoires indépendants testent chaque lot deux fois pour les métaux lourds et analysent sa composition. Vous pouvez lire les résultats de votre propre lot.",
        "fact": "Deux tests indépendants",
        "img": "/images/certs/lab-report-sample.webp",
        "alt": "Exemple de rapport de laboratoire"
      },
      {
        "title": "Scellé dans du verre ambré protégé des UV",
        "text": "Lorsque tout est en ordre, le shilajit est conditionné dans des pots en verre ambré protégé des UV, pour vous parvenir dans sa forme la plus pure.",
        "fact": "Forme la plus pure",
        "img": "JARS",
        "alt": "Pots de shilajit Himalayan Drop"
      }
    ],
    "stepWord": "Étape",
    "labCta": "Voir les résultats de laboratoire"
  },
  "es": {
    "hero": {
      "eyebrow": "El proceso",
      "title": "Lento,",
      "accent": "a propósito.",
      "lead": "De una cuerda en una pared de roca a un tarro ámbar sellado. Cada paso se hace a mano, a la manera tradicional."
    },
    "stats": [
      [
        "5.500 m+",
        "Recolectado a mano a"
      ],
      [
        "6–8",
        "Rondas de filtrado"
      ],
      [
        "Hasta 60",
        "Días de secado natural al sol"
      ],
      [
        "2",
        "Análisis independientes de metales pesados"
      ]
    ],
    "steps": [
      {
        "title": "Recolectado a mano, por encima de 5.500 m",
        "text": "Nuestros recolectores escalan las paredes de roca escarpadas de la alta montaña, asegurados por una cuerda atada al cuerpo. Colgados sobre el vacío, extraen a mano las piedras con shilajit, una a una.",
        "fact": "A mano, con cuerda",
        "img": "/images/authentic/harvester.webp",
        "alt": "Un recolector colgado de una cuerda en una alta pared de roca, extrayendo piedras de shilajit"
      },
      {
        "title": "De piedra a líquido",
        "text": "Las piedras se trituran y se dejan en remojo solo en agua mineral y agua filtrada. Poco a poco, la resina se disuelve de la roca en el agua. No se añade nada más.",
        "fact": "Solo agua mineral y filtrada",
        "img": "/images/authentic/dissolve.webp",
        "alt": "Piedras de shilajit disolviéndose en un cuenco de acero con agua mineral"
      },
      {
        "title": "Filtrado de seis a ocho veces",
        "text": "El líquido se filtra de seis a ocho veces hasta eliminar cualquier rastro de arena, piedra e impurezas, lo que también mantiene fuera los metales pesados. Seguimos el mismo método tradicional de hace 3.000 años, y todo el proceso sigue el camino ayurvédico, para que el shilajit conserve su carácter natural.",
        "fact": "6–8 filtrados",
        "img": "/images/authentic/filter.webp",
        "alt": "Líquido oscuro de shilajit vertido a través de una tela de muselina"
      },
      {
        "title": "Secado por el sol, hasta 60 días",
        "text": "Nunca deshidratamos ni evaporamos nuestro shilajit con calor. El líquido purificado reposa en tarros al aire libre y se seca despacio al sol. Según el tiempo, tarda hasta 60 días.",
        "fact": "Sin calor, sin prisa",
        "img": "/images/authentic/sun.webp",
        "alt": "Tarros de cristal con shilajit secándose al sol frente a cumbres nevadas"
      },
      {
        "title": "Analizado dos veces en busca de metales pesados",
        "text": "Laboratorios independientes analizan cada lote dos veces en busca de metales pesados y estudian su composición. Puedes leer los resultados de tu propio lote.",
        "fact": "Dos análisis independientes",
        "img": "/images/certs/lab-report-sample.webp",
        "alt": "Ejemplo de informe de laboratorio"
      },
      {
        "title": "Sellado en vidrio ámbar con protección UV",
        "text": "Cuando todo está en orden, el shilajit se envasa en tarros de vidrio ámbar con protección UV, para que llegue a ti en su forma más pura.",
        "fact": "Su forma más pura",
        "img": "JARS",
        "alt": "Tarros de shilajit Himalayan Drop"
      }
    ],
    "stepWord": "Paso",
    "labCta": "Ver resultados de laboratorio"
  },
  "ar": {
    "hero": {
      "eyebrow": "مراحل الإنتاج",
      "title": "بطيء",
      "accent": "عن قصد.",
      "lead": "من حبل على جدار صخري إلى برطمان كهرماني مغلق. كل خطوة تتم يدوياً، بالطريقة التقليدية."
    },
    "stats": [
      [
        "+5500 م",
        "يُجمع يدوياً على ارتفاع"
      ],
      [
        "6–8",
        "جولات ترشيح"
      ],
      [
        "حتى 60",
        "يوماً من التجفيف الطبيعي بالشمس"
      ],
      [
        "2",
        "فحصان مستقلان للمعادن الثقيلة"
      ]
    ],
    "steps": [
      {
        "title": "يُجمع يدوياً، فوق 5500 متر",
        "text": "يتسلق جامعونا الجدران الصخرية الشاهقة في الجبال العالية، مؤمَّنين بحبل مربوط حول الجسم. وهم معلّقون فوق الهاوية، ينتزعون الحجارة الحاملة للشيلاجيت من الصخر بأيديهم، حجراً بعد حجر.",
        "fact": "باليد، وبالحبل",
        "img": "/images/authentic/harvester.webp",
        "alt": "جامع معلّق بحبل على جدار صخري عالٍ ينتزع حجارة الشيلاجيت"
      },
      {
        "title": "من الحجر إلى سائل",
        "text": "تُكسَّر الحجارة وتُنقَع في ماء معدني وماء مفلتر فقط. ببطء يذوب الراتنج من الصخر في الماء. ولا يُضاف شيء آخر.",
        "fact": "ماء معدني ومفلتر فقط",
        "img": "/images/authentic/dissolve.webp",
        "alt": "حجارة الشيلاجيت تذوب في وعاء فولاذي مع ماء معدني"
      },
      {
        "title": "يُرشَّح من ست إلى ثماني مرات",
        "text": "يُرشَّح السائل من ست إلى ثماني مرات حتى يزول أي أثر للرمل والحجر والشوائب، وهذا يُبقي المعادن الثقيلة بعيداً أيضاً. نتبع الطريقة التقليدية نفسها التي يزيد عمرها على 3000 عام، وتسير العملية كلها على النهج الأيورفيدي، ليحتفظ الشيلاجيت بطابعه الطبيعي.",
        "fact": "6–8 عمليات ترشيح",
        "img": "/images/authentic/filter.webp",
        "alt": "سائل شيلاجيت داكن يُصبّ عبر قماش موسلين"
      },
      {
        "title": "يُجفَّف بالشمس، حتى 60 يوماً",
        "text": "لا نُجفّف الشيلاجيت لدينا ولا نُبخّره بالحرارة أبداً. يرتاح السائل المنقّى في برطمانات في الهواء الطلق ويجف ببطء تحت الشمس. وحسب الطقس، يستغرق ذلك حتى 60 يوماً.",
        "fact": "بلا حرارة، بلا عجلة",
        "img": "/images/authentic/sun.webp",
        "alt": "برطمانات زجاجية من الشيلاجيت تجف تحت الشمس أمام قمم ثلجية"
      },
      {
        "title": "يُفحص مرتين للمعادن الثقيلة",
        "text": "تفحص مختبرات مستقلة كل دفعة مرتين بحثاً عن المعادن الثقيلة وتحلل تركيبها. يمكنك قراءة نتائج دفعتك بنفسك.",
        "fact": "فحصان مستقلان",
        "img": "/images/certs/lab-report-sample.webp",
        "alt": "نموذج لتقرير مختبر"
      },
      {
        "title": "يُغلق في زجاج كهرماني محمي من الأشعة فوق البنفسجية",
        "text": "عندما يكون كل شيء على ما يرام، يُعبَّأ الشيلاجيت في برطمانات من الزجاج الكهرماني المحمي من الأشعة فوق البنفسجية، ليصلك في أنقى صوره.",
        "fact": "في أنقى صوره",
        "img": "JARS",
        "alt": "برطمانات شيلاجيت Himalayan Drop"
      }
    ],
    "stepWord": "الخطوة",
    "labCta": "عرض نتائج المختبر"
  }
};

const CTAS = {
  en: [
      { eyebrow: 'Proof', title: 'Lab results', text: 'Look up the report for your batch.', cta: 'Read the results', href: '/lab-results/', dark: true },
      { eyebrow: 'Origin', title: 'Our shilajit', text: 'Where it comes from and what sets it apart.', cta: 'Learn more', href: '/our-shilajit/' },
      { eyebrow: 'Shop', title: 'Begin your ritual', text: 'Resin, gummies, drops or capsules.', cta: 'Shop now', href: '/shop/' },
  ],
  da: [
      { eyebrow: 'Bevis', title: 'Laboratorieresultater', text: 'Find rapporten for din batch.', cta: 'Se resultaterne', href: '/lab-results/', dark: true },
      { eyebrow: 'Oprindelse', title: 'Vores shilajit', text: 'Hvor den kommer fra, og hvad der gør den unik.', cta: 'Læs mere', href: '/our-shilajit/' },
      { eyebrow: 'Shop', title: 'Begynd dit ritual', text: 'Resin, vingummi, dråber eller kapsler.', cta: 'Shop nu', href: '/shop/' },
  ],
  de: [
      { eyebrow: 'Beweis', title: 'Laborergebnisse', text: 'Finde den Bericht für deine Charge.', cta: 'Ergebnisse ansehen', href: '/lab-results/', dark: true },
      { eyebrow: 'Ursprung', title: 'Unser Shilajit', text: 'Woher es kommt und was es besonders macht.', cta: 'Mehr erfahren', href: '/our-shilajit/' },
      { eyebrow: 'Shop', title: 'Beginne dein Ritual', text: 'Resin, Fruchtgummis, Tropfen oder Kapseln.', cta: 'Jetzt kaufen', href: '/shop/' },
  ],
  fr: [
      { eyebrow: 'Preuve', title: 'Résultats de laboratoire', text: 'Retrouvez le rapport de votre lot.', cta: 'Voir les résultats', href: '/lab-results/', dark: true },
      { eyebrow: 'Origine', title: 'Notre shilajit', text: 'D’où il vient et ce qui le distingue.', cta: 'En savoir plus', href: '/our-shilajit/' },
      { eyebrow: 'Boutique', title: 'Commencez votre rituel', text: 'Résine, gommes, gouttes ou gélules.', cta: 'Acheter', href: '/shop/' },
  ],
  es: [
      { eyebrow: 'Prueba', title: 'Resultados de laboratorio', text: 'Consulta el informe de tu lote.', cta: 'Ver resultados', href: '/lab-results/', dark: true },
      { eyebrow: 'Origen', title: 'Nuestro shilajit', text: 'De dónde viene y qué lo distingue.', cta: 'Saber más', href: '/our-shilajit/' },
      { eyebrow: 'Tienda', title: 'Empieza tu ritual', text: 'Resina, gominolas, gotas o cápsulas.', cta: 'Comprar', href: '/shop/' },
  ],
  ar: [
      { eyebrow: 'الإثبات', title: 'نتائج المختبر', text: 'ابحث عن تقرير دفعتك.', cta: 'اقرأ النتائج', href: '/lab-results/', dark: true },
      { eyebrow: 'المصدر', title: 'الشيلاجيت لدينا', text: 'من أين يأتي وما الذي يميّزه.', cta: 'اعرف المزيد', href: '/our-shilajit/' },
      { eyebrow: 'المتجر', title: 'ابدأ طقسك', text: 'راتنج أو علكات أو قطرات أو كبسولات.', cta: 'تسوّق الآن', href: '/shop/' },
  ],
};

const JARS = ['/images/jars/resin-gold.webp', '/images/jars/resin-silver.webp'];

export default function ProcessView({ lang }) {
  const t = tr(COPY, lang);
  const ctas = tr(CTAS, lang);
  return (
    <>
      <PageHero {...t.hero} />

      <Reveal as="section" className="section tight-top">
        <div className="container">
          <dl className="pr-stats" data-reveal>
            {t.stats.map(([v, l]) => (
              <div key={l}><dt>{v}</dt><dd>{l}</dd></div>
            ))}
          </dl>
        </div>
      </Reveal>

      <section className="section tight-top">
        <div className="container pr-steps">
          {t.steps.map((s, i) => (
            <Reveal as="article" className={`pr-step ${i % 2 ? 'flip' : ''}`} key={s.title}>
              <figure className={`pr-photo ${s.img === 'JARS' ? 'jars' : ''} ${s.img.includes('lab-report') ? 'doc' : ''}`} data-reveal>
                {s.img === 'JARS' ? (
                  JARS.map((j) => <img key={j} src={j} alt={s.alt} width="415" height="346" loading="lazy" decoding="async" />)
                ) : (
                  <img src={s.img} alt={s.alt} width={s.img.includes('lab-report') ? 390 : 1536} height={s.img.includes('lab-report') ? 640 : 1024} loading="lazy" decoding="async" />
                )}
              </figure>
              <div className="pr-text" data-reveal>
                <span className="pr-num" aria-label={`${t.stepWord} ${i + 1}`}>{i + 1}</span>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                <span className="pr-fact">{s.fact}</span>
                {i === 4 && <LLink href="/lab-results/" className="btn">{t.labCta}</LLink>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="section tight-top">
        <div className="container">
          <CtaCards items={ctas} />
        </div>
      </Reveal>
    </>
  );
}
