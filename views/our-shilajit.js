import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { SectionHead, CtaCards } from '@/components/Blocks';
import { Icon } from '@/components/Icons';
import LLink from '@/components/LLink';
import { pageMeta } from '@/lib/seo';
import { POST_SLUGS } from '@/lib/postSlugs';
import { tr } from '@/lib/i18n';

export const meta = (lang) => pageMeta('our-shilajit', lang, '/our-shilajit/');

const T = {
  en: {
    "hero": {
      "eyebrow": "Authentic Shilajit",
      "title": "Pure resin,",
      "accent": "proven every batch.",
      "lead": "Hand-harvested high in the mountains, purified with water only, sun-dried and tested by independent labs. Nothing added, nothing hidden."
    },
    "chips": [
      "Pure resin only",
      "Lab-tested every batch",
      "GMP · ISO 22000 · ISO 9001",
      "No additives"
    ],
    "hctas": [
      "See lab results",
      "Shop shilajit"
    ],
    "where": {
      "eyebrow": "Where it comes from",
      "title": "Two mountains,",
      "accent": "two shilajits.",
      "lead": "Our two resins come from different heights. Altitude, rock and weather shape each one, so we show you exactly where each is gathered."
    },
    "places": [
      {
        "name": "Himalayan Shilajit",
        "edition": "Himalayan Gold Edition",
        "region": "The Himalayas",
        "alt": "3,500 m",
        "fa": "70.1%",
        "text": "Gathered from high mountain rock in the Himalayas, at 3,500 metres and above.",
        "imgAlt": "Himalayan ridges at sunset, the harvest region of Himalayan Shilajit",
        "jarAlt": "Himalayan Gold Edition jar",
        "cta": "Shop Himalayan Shilajit",
        "href": "/products/shilajit-gold-resin/",
        "img": "/images/authentic/himalaya.webp",
        "jar": "/images/jars/resin-gold.webp",
        "h": 3500
      },
      {
        "name": "Gilgit-Baltistan Shilajit",
        "edition": "Premium Skardu",
        "region": "Skardu, Gilgit-Baltistan",
        "alt": "5,000 m",
        "fa": "83.1%",
        "text": "Collected from sheer rock faces near Skardu in Gilgit-Baltistan, at 5,000 metres and above.",
        "imgAlt": "Karakoram peaks at dawn near Skardu",
        "jarAlt": "Premium Skardu jar",
        "cta": "Shop Skardu Shilajit",
        "href": "/products/shilajit-silver-resin/",
        "img": "/images/authentic/skardu.webp",
        "jar": "/images/jars/resin-silver.webp",
        "h": 5000
      }
    ],
    "lab": {
      "altLabel": "Harvest altitude",
      "faLabel": "Fulvic acid",
      "regionLabel": "Region",
      "editionLabel": "Edition",
      "note": "*Lab-measured on the raw material. Values vary naturally between batches.",
      "vsTitle": "Side by side",
      "altAnd": "and above"
    },
    "labs": {
      "eyebrow": "Proof",
      "title": "Lab reports",
      "accent": "for every batch.",
      "lead": "Independent labs test every batch twice for heavy metals and check its composition. Look up the report for the batch number on your jar.",
      "items": [
        {
          "t": "Heavy metals, first test",
          "d": "Lead, cadmium, mercury and arsenic, tested by an independent lab."
        },
        {
          "t": "Heavy metals, second test",
          "d": "A second independent check, so no result stands on its own."
        },
        {
          "t": "Composition",
          "d": "What the batch contains, from minerals to organic compounds."
        },
        {
          "t": "Fulvic acid",
          "d": "The percentage is measured and stated on the report."
        }
      ],
      "cta": "See lab results",
      "sampleAlt": "Sample lab report"
    },
    "inside": {
      "eyebrow": "What is inside",
      "title": "Vitamins, minerals",
      "accent": "and more.",
      "lead": "The nutrients, minerals and compounds found in our shilajit resin.",
      "groups": [
        {
          "h": "Vitamins",
          "chips": [
            "B1–B12",
            "Vitamin A",
            "Vitamin C",
            "Vitamin E",
            "Vitamin D3"
          ]
        },
        {
          "h": "Minerals",
          "chips": [
            "Iron",
            "Potassium",
            "Calcium",
            "Zinc",
            "Magnesium",
            "Copper",
            "+ many more"
          ]
        },
        {
          "h": "Compounds & acids",
          "chips": [
            "Fulvic acid",
            "Amino acids",
            "Hippuric acid",
            "Phospholipids",
            "DCPs & DBPs"
          ]
        },
        {
          "h": "Full spectrum",
          "chips": [
            "60 macro- & microelements",
            "85+ beneficial nutrients"
          ]
        }
      ]
    },
    "stand": {
      "eyebrow": "Why Himalayan Drop",
      "title": "How we stand out",
      "accent": "from the rest.",
      "lead": "Six things to ask any shilajit seller, and how we answer them."
    },
    "promise": {
      "eyebrow": "Our promise",
      "title": "What you can",
      "accent": "always count on.",
      "points": [
        {
          "t": "Pure resin only",
          "d": "Shilajit, mineral water and sunshine. Never fillers, carriers or flavours."
        },
        {
          "t": "Proof, not claims",
          "d": "A lab report for every batch, there for you to read."
        },
        {
          "t": "Made slowly, by hand",
          "d": "Hand-harvested, filtered several times and sun-dried for up to 60 days."
        },
        {
          "t": "Backed by a guarantee",
          "d": "A 60-day money-back guarantee on every order."
        }
      ]
    },
    head: ['Himalayan Drop', 'Ask any seller'],
    compare: [
      ['Origin', 'Named regions: Himalayas above 3,500 m, Skardu above 5,000 m', 'Is the harvest region named, and how high is it?'],
      ['Purification', 'Dissolved in pure water and filtered several times', 'How is it cleaned, and how many times?'],
      ['Drying', 'Slow sun-drying for up to 60 days', 'Is it dried slowly, or with heat to save time?'],
      ['Testing', 'Lab report for every batch', 'Can you see the report for your own batch?'],
      ['Packaging', 'UV-protected glass', 'Does the packaging protect the resin from light?'],
      ['Transparency', 'Batch number on every pack', 'Can you trace your jar back to its batch?'],
    ],
    quote: '“Shilajit takes centuries to form in the rock. The least we can do is give it sixty days in the sun.”',
    quoteBy: 'The Himalayan Drop approach',
    ctas: [
      { eyebrow: 'Proof', title: 'Lab results', text: 'Look up the report for the batch number on your jar.', cta: 'See lab results', href: '/lab-results/', dark: true },
      { eyebrow: 'Ritual', title: 'How to use', text: 'Resin, gummies, drops and capsules, step by step.', cta: 'Read the guide', href: '/how-to-use/' },
      { eyebrow: 'Guide', title: 'Is it real?', text: 'Six checks to tell authentic shilajit from the rest.', cta: 'Read the guide', href: '/blog/how-to-tell-if-shilajit-is-real/' },
    ],
  },
  da: {
    "hero": {
      "eyebrow": "Ægte shilajit",
      "title": "Ren resin,",
      "accent": "dokumenteret i hver batch.",
      "lead": "Håndhøstet højt oppe i bjergene, renset kun med vand, soltørret og testet af uafhængige laboratorier. Intet tilsat, intet skjult."
    },
    "chips": [
      "Kun ren resin",
      "Laboratorietestet hver batch",
      "GMP · ISO 22000 · ISO 9001",
      "Ingen tilsætningsstoffer"
    ],
    "hctas": [
      "Se laboratorieresultater",
      "Shop shilajit"
    ],
    "where": {
      "eyebrow": "Hvor den kommer fra",
      "title": "To bjerge,",
      "accent": "to shilajit.",
      "lead": "Vores to resiner kommer fra forskellige højder. Højde, sten og vejr former hver af dem, så vi viser præcis, hvor de samles."
    },
    "places": [
      {
        "name": "Himalaya-shilajit",
        "edition": "Himalayan Gold Edition",
        "region": "Himalaya",
        "alt": "3.500 m",
        "fa": "70,1 %",
        "text": "Samlet fra høj bjergklippe i Himalaya, fra 3.500 meters højde og op.",
        "imgAlt": "Himalaya-bjergkæder i solnedgang, høstområdet for Himalaya-shilajit",
        "jarAlt": "Krukke med Himalayan Gold Edition",
        "cta": "Shop Himalaya-shilajit",
        "href": "/products/shilajit-gold-resin/",
        "img": "/images/authentic/himalaya.webp",
        "jar": "/images/jars/resin-gold.webp",
        "h": 3500
      },
      {
        "name": "Gilgit-Baltistan-shilajit",
        "edition": "Premium Skardu",
        "region": "Skardu, Gilgit-Baltistan",
        "alt": "5.000 m",
        "fa": "83,1 %",
        "text": "Samlet fra stejle klippevægge ved Skardu i Gilgit-Baltistan, fra 5.000 meters højde og op.",
        "imgAlt": "Karakoram-tinder ved daggry nær Skardu",
        "jarAlt": "Krukke med Premium Skardu",
        "cta": "Shop Skardu-shilajit",
        "href": "/products/shilajit-silver-resin/",
        "img": "/images/authentic/skardu.webp",
        "jar": "/images/jars/resin-silver.webp",
        "h": 5000
      }
    ],
    "lab": {
      "altLabel": "Høsthøjde",
      "faLabel": "Fulvinsyre",
      "regionLabel": "Region",
      "editionLabel": "Udgave",
      "note": "*Målt i laboratoriet på råvaren. Værdierne varierer naturligt fra batch til batch.",
      "vsTitle": "Side om side",
      "altAnd": "og op"
    },
    "labs": {
      "eyebrow": "Bevis",
      "title": "Laboratorierapporter",
      "accent": "for hver batch.",
      "lead": "Uafhængige laboratorier tester hver batch to gange for tungmetaller og undersøger dens sammensætning. Find rapporten for batchnummeret på din krukke.",
      "items": [
        {
          "t": "Tungmetaller, første test",
          "d": "Bly, cadmium, kviksølv og arsen, testet af et uafhængigt laboratorium."
        },
        {
          "t": "Tungmetaller, anden test",
          "d": "En ekstra uafhængig kontrol, så intet resultat står alene."
        },
        {
          "t": "Sammensætning",
          "d": "Hvad batchen indeholder, fra mineraler til organiske forbindelser."
        },
        {
          "t": "Fulvinsyre",
          "d": "Procentdelen måles og fremgår af rapporten."
        }
      ],
      "cta": "Se laboratorieresultater",
      "sampleAlt": "Eksempel på laboratorierapport"
    },
    "inside": {
      "eyebrow": "Det er der i",
      "title": "Vitaminer, mineraler",
      "accent": "og mere.",
      "lead": "Næringsstoffer, mineraler og forbindelser, der findes i vores shilajit-resin.",
      "groups": [
        {
          "h": "Vitaminer",
          "chips": [
            "B1–B12",
            "Vitamin A",
            "Vitamin C",
            "Vitamin E",
            "Vitamin D3"
          ]
        },
        {
          "h": "Mineraler",
          "chips": [
            "Jern",
            "Kalium",
            "Calcium",
            "Zink",
            "Magnesium",
            "Kobber",
            "+ mange flere"
          ]
        },
        {
          "h": "Forbindelser og syrer",
          "chips": [
            "Fulvinsyre",
            "Aminosyrer",
            "Hippursyre",
            "Fosfolipider",
            "DCP’er og DBP’er"
          ]
        },
        {
          "h": "Fuldt spektrum",
          "chips": [
            "60 makro- og mikroelementer",
            "85+ gavnlige næringsstoffer"
          ]
        }
      ]
    },
    "stand": {
      "eyebrow": "Hvorfor Himalayan Drop",
      "title": "Sådan skiller vi os",
      "accent": "ud fra mængden.",
      "lead": "Seks ting, du kan spørge enhver shilajit-sælger om, og hvordan vi svarer."
    },
    "promise": {
      "eyebrow": "Vores løfte",
      "title": "Det kan du",
      "accent": "altid regne med.",
      "points": [
        {
          "t": "Kun ren resin",
          "d": "Shilajit, mineralvand og sol. Aldrig fyldstoffer, bærestoffer eller smagsstoffer."
        },
        {
          "t": "Bevis, ikke påstande",
          "d": "En laboratorierapport for hver batch, så du selv kan læse den."
        },
        {
          "t": "Lavet langsomt, i hånden",
          "d": "Håndhøstet, filtreret flere gange og soltørret i op til 60 dage."
        },
        {
          "t": "Bakket op af en garanti",
          "d": "60 dages pengene-tilbage-garanti på hver ordre."
        }
      ]
    },
    head: ['Himalayan Drop', 'Spørg enhver forhandler'],
    compare: [
      ['Oprindelse', 'Navngivne områder: Himalaya over 3.500 m, Skardu over 5.000 m', 'Er høstområdet navngivet, og hvor højt ligger det?'],
      ['Rensning', 'Opløst i rent vand og filtreret flere gange', 'Hvordan renses den, og hvor mange gange?'],
      ['Tørring', 'Langsom soltørring i op til 60 dage', 'Tørres den langsomt, eller med varme for at spare tid?'],
      ['Test', 'Laboratorierapport for hver batch', 'Kan du se rapporten for din egen batch?'],
      ['Emballage', 'UV-beskyttet glas', 'Beskytter emballagen resinen mod lys?'],
      ['Gennemsigtighed', 'Batchnummer på hver pakning', 'Kan du spore din krukke tilbage til dens batch?'],
    ],
    quote: '“Shilajit tager århundreder om at blive dannet i klippen. Det mindste, vi kan gøre, er at give den tres dage i solen.”',
    quoteBy: 'Himalayan Drops tilgang',
    ctas: [
      { eyebrow: 'Bevis', title: 'Laboratorieresultater', text: 'Find rapporten for batchnummeret på din krukke.', cta: 'Se resultaterne', href: '/lab-results/', dark: true },
      { eyebrow: 'Ritual', title: 'Sådan bruger du det', text: 'Resin, vingummi, dråber og kapsler, trin for trin.', cta: 'Læs guiden', href: '/how-to-use/' },
      { eyebrow: 'Guide', title: 'Er den ægte?', text: 'Seks tjek, der skiller ægte shilajit fra resten.', cta: 'Læs guiden', href: '/blog/saadan-ser-du-om-shilajit-er-aegte/' },
    ],
  },
  de: {
    "hero": {
      "eyebrow": "Echtes Shilajit",
      "title": "Reines Resin,",
      "accent": "belegt bei jeder Charge.",
      "lead": "Von Hand hoch in den Bergen geerntet, nur mit Wasser gereinigt, sonnengetrocknet und von unabhängigen Laboren geprüft. Nichts zugesetzt, nichts verschwiegen."
    },
    "chips": [
      "Nur reines Resin",
      "Jede Charge laborgeprüft",
      "GMP · ISO 22000 · ISO 9001",
      "Keine Zusatzstoffe"
    ],
    "hctas": [
      "Laborergebnisse ansehen",
      "Shilajit kaufen"
    ],
    "where": {
      "eyebrow": "Woher es kommt",
      "title": "Zwei Berge,",
      "accent": "zwei Shilajits.",
      "lead": "Unsere beiden Resine stammen aus unterschiedlichen Höhen. Höhe, Gestein und Wetter prägen jedes von ihnen, deshalb zeigen wir genau, wo es gesammelt wird."
    },
    "places": [
      {
        "name": "Himalaya-Shilajit",
        "edition": "Himalayan Gold Edition",
        "region": "Himalaya",
        "alt": "3.500 m",
        "fa": "70,1 %",
        "text": "Gesammelt an hohem Berggestein im Himalaya, ab 3.500 Metern Höhe.",
        "imgAlt": "Himalaya-Bergketten im Sonnenuntergang, Erntegebiet des Himalaya-Shilajits",
        "jarAlt": "Glas Himalayan Gold Edition",
        "cta": "Himalaya-Shilajit kaufen",
        "href": "/products/shilajit-gold-resin/",
        "img": "/images/authentic/himalaya.webp",
        "jar": "/images/jars/resin-gold.webp",
        "h": 3500
      },
      {
        "name": "Gilgit-Baltistan-Shilajit",
        "edition": "Premium Skardu",
        "region": "Skardu, Gilgit-Baltistan",
        "alt": "5.000 m",
        "fa": "83,1 %",
        "text": "Gesammelt an steilen Felswänden bei Skardu in Gilgit-Baltistan, ab 5.000 Metern Höhe.",
        "imgAlt": "Karakorum-Gipfel im Morgenrot bei Skardu",
        "jarAlt": "Glas Premium Skardu",
        "cta": "Skardu-Shilajit kaufen",
        "href": "/products/shilajit-silver-resin/",
        "img": "/images/authentic/skardu.webp",
        "jar": "/images/jars/resin-silver.webp",
        "h": 5000
      }
    ],
    "lab": {
      "altLabel": "Erntehöhe",
      "faLabel": "Fulvinsäure",
      "regionLabel": "Region",
      "editionLabel": "Edition",
      "note": "*Im Labor am Rohstoff gemessen. Die Werte schwanken natürlich von Charge zu Charge.",
      "vsTitle": "Im direkten Vergleich",
      "altAnd": "und höher"
    },
    "labs": {
      "eyebrow": "Beweis",
      "title": "Laborberichte",
      "accent": "für jede Charge.",
      "lead": "Unabhängige Labore prüfen jede Charge zweimal auf Schwermetalle und untersuchen ihre Zusammensetzung. Finde den Bericht zur Chargennummer auf deinem Glas.",
      "items": [
        {
          "t": "Schwermetalle, erster Test",
          "d": "Blei, Cadmium, Quecksilber und Arsen, geprüft von einem unabhängigen Labor."
        },
        {
          "t": "Schwermetalle, zweiter Test",
          "d": "Eine zweite unabhängige Kontrolle, damit kein Ergebnis allein steht."
        },
        {
          "t": "Zusammensetzung",
          "d": "Was die Charge enthält, von Mineralstoffen bis zu organischen Verbindungen."
        },
        {
          "t": "Fulvinsäure",
          "d": "Der Prozentwert wird gemessen und im Bericht angegeben."
        }
      ],
      "cta": "Laborergebnisse ansehen",
      "sampleAlt": "Beispiel eines Laborberichts"
    },
    "inside": {
      "eyebrow": "Was drin ist",
      "title": "Vitamine, Mineralstoffe",
      "accent": "und mehr.",
      "lead": "Nährstoffe, Mineralstoffe und Verbindungen, die in unserem Shilajit-Resin vorkommen.",
      "groups": [
        {
          "h": "Vitamine",
          "chips": [
            "B1–B12",
            "Vitamin A",
            "Vitamin C",
            "Vitamin E",
            "Vitamin D3"
          ]
        },
        {
          "h": "Mineralstoffe",
          "chips": [
            "Eisen",
            "Kalium",
            "Calcium",
            "Zink",
            "Magnesium",
            "Kupfer",
            "+ viele weitere"
          ]
        },
        {
          "h": "Verbindungen & Säuren",
          "chips": [
            "Fulvinsäure",
            "Aminosäuren",
            "Hippursäure",
            "Phospholipide",
            "DCPs & DBPs"
          ]
        },
        {
          "h": "Vollspektrum",
          "chips": [
            "60 Makro- & Mikroelemente",
            "85+ wertvolle Nährstoffe"
          ]
        }
      ]
    },
    "stand": {
      "eyebrow": "Warum Himalayan Drop",
      "title": "So heben wir uns",
      "accent": "von den anderen ab.",
      "lead": "Sechs Fragen, die du jedem Shilajit-Anbieter stellen kannst, und unsere Antworten."
    },
    "promise": {
      "eyebrow": "Unser Versprechen",
      "title": "Worauf du dich",
      "accent": "immer verlassen kannst.",
      "points": [
        {
          "t": "Nur reines Resin",
          "d": "Shilajit, Mineralwasser und Sonne. Nie Füllstoffe, Trägerstoffe oder Aromen."
        },
        {
          "t": "Belege statt Behauptungen",
          "d": "Ein Laborbericht für jede Charge, zum Nachlesen für dich."
        },
        {
          "t": "Langsam, von Hand gemacht",
          "d": "Von Hand geerntet, mehrfach gefiltert und bis zu 60 Tage sonnengetrocknet."
        },
        {
          "t": "Mit Garantie",
          "d": "60 Tage Geld-zurück-Garantie auf jede Bestellung."
        }
      ]
    },
    head: ['Himalayan Drop', 'Frag jeden Anbieter'],
    compare: [
      ['Herkunft', 'Benannte Regionen: Himalaya über 3.500 m, Skardu über 5.000 m', 'Ist die Ernteregion benannt, und wie hoch liegt sie?'],
      ['Reinigung', 'In reinem Wasser gelöst und mehrfach gefiltert', 'Wie wird es gereinigt, und wie oft?'],
      ['Trocknung', 'Langsame Sonnentrocknung bis zu 60 Tage', 'Wird es langsam getrocknet oder mit Hitze, um Zeit zu sparen?'],
      ['Prüfung', 'Laborbericht für jede Charge', 'Kannst du den Bericht deiner eigenen Charge sehen?'],
      ['Verpackung', 'UV-geschütztes Glas', 'Schützt die Verpackung das Harz vor Licht?'],
      ['Transparenz', 'Chargennummer auf jeder Packung', 'Lässt sich dein Glas bis zur Charge zurückverfolgen?'],
    ],
    quote: '„Shilajit braucht Jahrhunderte, um im Gestein zu entstehen. Das Mindeste, was wir tun können, ist ihm sechzig Tage Sonne zu geben.“',
    quoteBy: 'Der Himalayan Drop Ansatz',
    ctas: [
      { eyebrow: 'Beweis', title: 'Laborergebnisse', text: 'Finde den Bericht zur Chargennummer auf deinem Glas.', cta: 'Laborergebnisse ansehen', href: '/lab-results/', dark: true },
      { eyebrow: 'Ritual', title: 'Anwendung', text: 'Harz, Gummies, Tropfen und Kapseln, Schritt für Schritt.', cta: 'Anleitung lesen', href: '/how-to-use/' },
      { eyebrow: 'Ratgeber', title: 'Ist es echt?', text: 'Sechs Prüfungen, um echtes Shilajit zu erkennen.', cta: 'Ratgeber lesen', href: `/blog/${POST_SLUGS.real.de}/` },
    ],
  },
  fr: {
    "hero": {
      "eyebrow": "Shilajit authentique",
      "title": "Résine pure,",
      "accent": "prouvée à chaque lot.",
      "lead": "Récolté à la main en haute montagne, purifié à l’eau uniquement, séché au soleil et testé par des laboratoires indépendants. Rien d’ajouté, rien de caché."
    },
    "chips": [
      "Résine pure uniquement",
      "Chaque lot testé en laboratoire",
      "GMP · ISO 22000 · ISO 9001",
      "Sans additifs"
    ],
    "hctas": [
      "Voir les résultats de laboratoire",
      "Acheter le shilajit"
    ],
    "where": {
      "eyebrow": "D’où il vient",
      "title": "Deux montagnes,",
      "accent": "deux shilajits.",
      "lead": "Nos deux résines viennent d’altitudes différentes. L’altitude, la roche et le climat façonnent chacune d’elles, nous montrons donc exactement où elles sont récoltées."
    },
    "places": [
      {
        "name": "Shilajit de l’Himalaya",
        "edition": "Himalayan Gold Edition",
        "region": "L’Himalaya",
        "alt": "3 500 m",
        "fa": "70,1 %",
        "text": "Récolté sur la roche en haute montagne dans l’Himalaya, à 3 500 mètres et plus.",
        "imgAlt": "Crêtes de l’Himalaya au coucher du soleil, région de récolte du shilajit de l’Himalaya",
        "jarAlt": "Pot Himalayan Gold Edition",
        "cta": "Acheter le shilajit de l’Himalaya",
        "href": "/products/shilajit-gold-resin/",
        "img": "/images/authentic/himalaya.webp",
        "jar": "/images/jars/resin-gold.webp",
        "h": 3500
      },
      {
        "name": "Shilajit du Gilgit-Baltistan",
        "edition": "Premium Skardu",
        "region": "Skardu, Gilgit-Baltistan",
        "alt": "5 000 m",
        "fa": "83,1 %",
        "text": "Récolté sur des parois rocheuses abruptes près de Skardu, au Gilgit-Baltistan, à 5 000 mètres et plus.",
        "imgAlt": "Sommets du Karakoram à l’aube près de Skardu",
        "jarAlt": "Pot Premium Skardu",
        "cta": "Acheter le shilajit de Skardu",
        "href": "/products/shilajit-silver-resin/",
        "img": "/images/authentic/skardu.webp",
        "jar": "/images/jars/resin-silver.webp",
        "h": 5000
      }
    ],
    "lab": {
      "altLabel": "Altitude de récolte",
      "faLabel": "Acide fulvique",
      "regionLabel": "Région",
      "editionLabel": "Édition",
      "note": "*Mesuré en laboratoire sur la matière première. Les valeurs varient naturellement d’un lot à l’autre.",
      "vsTitle": "Côte à côte",
      "altAnd": "et plus"
    },
    "labs": {
      "eyebrow": "Preuve",
      "title": "Rapports de laboratoire",
      "accent": "pour chaque lot.",
      "lead": "Des laboratoires indépendants testent chaque lot deux fois pour les métaux lourds et vérifient sa composition. Retrouvez le rapport grâce au numéro de lot sur votre pot.",
      "items": [
        {
          "t": "Métaux lourds, premier test",
          "d": "Plomb, cadmium, mercure et arsenic, testés par un laboratoire indépendant."
        },
        {
          "t": "Métaux lourds, second test",
          "d": "Un second contrôle indépendant, pour qu’aucun résultat ne repose seul."
        },
        {
          "t": "Composition",
          "d": "Ce que contient le lot, des minéraux aux composés organiques."
        },
        {
          "t": "Acide fulvique",
          "d": "Le pourcentage est mesuré et indiqué dans le rapport."
        }
      ],
      "cta": "Voir les résultats de laboratoire",
      "sampleAlt": "Exemple de rapport de laboratoire"
    },
    "inside": {
      "eyebrow": "Ce qu’il contient",
      "title": "Vitamines, minéraux",
      "accent": "et plus encore.",
      "lead": "Nutriments, minéraux et composés présents dans notre résine de shilajit.",
      "groups": [
        {
          "h": "Vitamines",
          "chips": [
            "B1–B12",
            "Vitamine A",
            "Vitamine C",
            "Vitamine E",
            "Vitamine D3"
          ]
        },
        {
          "h": "Minéraux",
          "chips": [
            "Fer",
            "Potassium",
            "Calcium",
            "Zinc",
            "Magnésium",
            "Cuivre",
            "+ bien d’autres"
          ]
        },
        {
          "h": "Composés et acides",
          "chips": [
            "Acide fulvique",
            "Acides aminés",
            "Acide hippurique",
            "Phospholipides",
            "DCP et DBP"
          ]
        },
        {
          "h": "Spectre complet",
          "chips": [
            "60 macro- et oligo-éléments",
            "85+ nutriments bénéfiques"
          ]
        }
      ]
    },
    "stand": {
      "eyebrow": "Pourquoi Himalayan Drop",
      "title": "Ce qui nous distingue",
      "accent": "des autres.",
      "lead": "Six questions à poser à tout vendeur de shilajit, et nos réponses."
    },
    "promise": {
      "eyebrow": "Notre promesse",
      "title": "Ce sur quoi vous",
      "accent": "pouvez toujours compter.",
      "points": [
        {
          "t": "Résine pure uniquement",
          "d": "Du shilajit, de l’eau minérale et du soleil. Jamais de charges, de supports ni d’arômes."
        },
        {
          "t": "Des preuves, pas des promesses",
          "d": "Un rapport de laboratoire pour chaque lot, à lire par vous-même."
        },
        {
          "t": "Fait lentement, à la main",
          "d": "Récolté à la main, filtré plusieurs fois et séché au soleil jusqu’à 60 jours."
        },
        {
          "t": "Une garantie",
          "d": "Garantie satisfait ou remboursé de 60 jours sur chaque commande."
        }
      ]
    },
    head: ['Himalayan Drop', 'À demander à tout vendeur'],
    compare: [
      ['Origine', 'Régions nommées : Himalaya au-dessus de 3 500 m, Skardu au-dessus de 5 000 m', 'La région de récolte est-elle indiquée, et à quelle altitude ?'],
      ['Purification', 'Dissous dans de l’eau pure et filtré plusieurs fois', 'Comment est-il purifié, et combien de fois ?'],
      ['Séchage', 'Séchage lent au soleil jusqu’à 60 jours', 'Est-il séché lentement, ou à la chaleur pour gagner du temps ?'],
      ['Tests', 'Rapport de laboratoire pour chaque lot', 'Pouvez-vous voir le rapport de votre propre lot ?'],
      ['Emballage', 'Verre anti-UV', 'L’emballage protège-t-il la résine de la lumière ?'],
      ['Transparence', 'Numéro de lot sur chaque produit', 'Pouvez-vous remonter de votre pot à son lot ?'],
    ],
    quote: '« Le shilajit met des siècles à se former dans la roche. Le moins que nous puissions faire, c’est de lui accorder soixante jours de soleil. »',
    quoteBy: 'L’approche Himalayan Drop',
    ctas: [
      { eyebrow: 'Preuve', title: 'Résultats de laboratoire', text: 'Consultez le rapport du numéro de lot de votre pot.', cta: 'Voir les résultats', href: '/lab-results/', dark: true },
      { eyebrow: 'Rituel', title: 'Utilisation', text: 'Résine, gommes, gouttes et gélules, étape par étape.', cta: 'Lire le guide', href: '/how-to-use/' },
      { eyebrow: 'Guide', title: 'Est-il authentique ?', text: 'Six vérifications pour reconnaître un vrai shilajit.', cta: 'Lire le guide', href: `/blog/${POST_SLUGS.real.fr}/` },
    ],
  },
  es: {
    "hero": {
      "eyebrow": "Shilajit auténtico",
      "title": "Resina pura,",
      "accent": "probada en cada lote.",
      "lead": "Recolectado a mano en lo alto de las montañas, purificado solo con agua, secado al sol y analizado por laboratorios independientes. Nada añadido, nada oculto."
    },
    "chips": [
      "Solo resina pura",
      "Cada lote analizado en laboratorio",
      "GMP · ISO 22000 · ISO 9001",
      "Sin aditivos"
    ],
    "hctas": [
      "Ver resultados de laboratorio",
      "Comprar shilajit"
    ],
    "where": {
      "eyebrow": "De dónde viene",
      "title": "Dos montañas,",
      "accent": "dos shilajits.",
      "lead": "Nuestras dos resinas proceden de alturas distintas. La altitud, la roca y el clima dan forma a cada una, por eso mostramos exactamente dónde se recolectan."
    },
    "places": [
      {
        "name": "Shilajit del Himalaya",
        "edition": "Himalayan Gold Edition",
        "region": "El Himalaya",
        "alt": "3.500 m",
        "fa": "70,1 %",
        "text": "Recolectado en roca de alta montaña en el Himalaya, a 3.500 metros o más.",
        "imgAlt": "Crestas del Himalaya al atardecer, región de recolección del shilajit del Himalaya",
        "jarAlt": "Tarro Himalayan Gold Edition",
        "cta": "Comprar shilajit del Himalaya",
        "href": "/products/shilajit-gold-resin/",
        "img": "/images/authentic/himalaya.webp",
        "jar": "/images/jars/resin-gold.webp",
        "h": 3500
      },
      {
        "name": "Shilajit de Gilgit-Baltistán",
        "edition": "Premium Skardu",
        "region": "Skardu, Gilgit-Baltistán",
        "alt": "5.000 m",
        "fa": "83,1 %",
        "text": "Recolectado en paredes de roca escarpadas cerca de Skardu, en Gilgit-Baltistán, a 5.000 metros o más.",
        "imgAlt": "Cumbres del Karakórum al amanecer cerca de Skardu",
        "jarAlt": "Tarro Premium Skardu",
        "cta": "Comprar shilajit de Skardu",
        "href": "/products/shilajit-silver-resin/",
        "img": "/images/authentic/skardu.webp",
        "jar": "/images/jars/resin-silver.webp",
        "h": 5000
      }
    ],
    "lab": {
      "altLabel": "Altitud de recolección",
      "faLabel": "Ácido fúlvico",
      "regionLabel": "Región",
      "editionLabel": "Edición",
      "note": "*Medido en laboratorio sobre la materia prima. Los valores varían de forma natural entre lotes.",
      "vsTitle": "Cara a cara",
      "altAnd": "o más"
    },
    "labs": {
      "eyebrow": "Prueba",
      "title": "Informes de laboratorio",
      "accent": "de cada lote.",
      "lead": "Laboratorios independientes analizan cada lote dos veces en busca de metales pesados y comprueban su composición. Consulta el informe con el número de lote de tu tarro.",
      "items": [
        {
          "t": "Metales pesados, primer análisis",
          "d": "Plomo, cadmio, mercurio y arsénico, analizados por un laboratorio independiente."
        },
        {
          "t": "Metales pesados, segundo análisis",
          "d": "Un segundo control independiente, para que ningún resultado dependa de uno solo."
        },
        {
          "t": "Composición",
          "d": "Lo que contiene el lote, desde minerales hasta compuestos orgánicos."
        },
        {
          "t": "Ácido fúlvico",
          "d": "El porcentaje se mide y figura en el informe."
        }
      ],
      "cta": "Ver resultados de laboratorio",
      "sampleAlt": "Ejemplo de informe de laboratorio"
    },
    "inside": {
      "eyebrow": "Qué contiene",
      "title": "Vitaminas, minerales",
      "accent": "y más.",
      "lead": "Nutrientes, minerales y compuestos presentes en nuestra resina de shilajit.",
      "groups": [
        {
          "h": "Vitaminas",
          "chips": [
            "B1–B12",
            "Vitamina A",
            "Vitamina C",
            "Vitamina E",
            "Vitamina D3"
          ]
        },
        {
          "h": "Minerales",
          "chips": [
            "Hierro",
            "Potasio",
            "Calcio",
            "Zinc",
            "Magnesio",
            "Cobre",
            "+ muchos más"
          ]
        },
        {
          "h": "Compuestos y ácidos",
          "chips": [
            "Ácido fúlvico",
            "Aminoácidos",
            "Ácido hipúrico",
            "Fosfolípidos",
            "DCP y DBP"
          ]
        },
        {
          "h": "Espectro completo",
          "chips": [
            "60 macro- y microelementos",
            "85+ nutrientes beneficiosos"
          ]
        }
      ]
    },
    "stand": {
      "eyebrow": "Por qué Himalayan Drop",
      "title": "Así nos distinguimos",
      "accent": "del resto.",
      "lead": "Seis preguntas para hacer a cualquier vendedor de shilajit y cómo respondemos nosotros."
    },
    "promise": {
      "eyebrow": "Nuestra promesa",
      "title": "Lo que siempre",
      "accent": "puedes esperar.",
      "points": [
        {
          "t": "Solo resina pura",
          "d": "Shilajit, agua mineral y sol. Nunca rellenos, soportes ni aromas."
        },
        {
          "t": "Pruebas, no promesas",
          "d": "Un informe de laboratorio de cada lote, para que lo leas tú mismo."
        },
        {
          "t": "Hecho despacio, a mano",
          "d": "Recolectado a mano, filtrado varias veces y secado al sol hasta 60 días."
        },
        {
          "t": "Respaldado por una garantía",
          "d": "Garantía de devolución del dinero de 60 días en cada pedido."
        }
      ]
    },
    head: ['Himalayan Drop', 'Pregunta a cualquier vendedor'],
    compare: [
      ['Origen', 'Regiones indicadas: Himalaya a más de 3.500 m, Skardu a más de 5.000 m', '¿Se indica la región de recolección y a qué altitud está?'],
      ['Purificación', 'Disuelto en agua pura y filtrado varias veces', '¿Cómo se limpia y cuántas veces?'],
      ['Secado', 'Secado lento al sol hasta 60 días', '¿Se seca despacio o con calor para ahorrar tiempo?'],
      ['Análisis', 'Informe de laboratorio de cada lote', '¿Puedes ver el informe de tu propio lote?'],
      ['Envase', 'Vidrio con protección UV', '¿Protege el envase la resina de la luz?'],
      ['Transparencia', 'Número de lote en cada envase', '¿Puedes rastrear tu tarro hasta su lote?'],
    ],
    quote: '«El shilajit tarda siglos en formarse en la roca. Lo mínimo que podemos hacer es darle sesenta días de sol.»',
    quoteBy: 'El enfoque de Himalayan Drop',
    ctas: [
      { eyebrow: 'Pruebas', title: 'Resultados de laboratorio', text: 'Consulta el informe del número de lote de tu tarro.', cta: 'Ver resultados', href: '/lab-results/', dark: true },
      { eyebrow: 'Ritual', title: 'Modo de uso', text: 'Resina, gominolas, gotas y cápsulas, paso a paso.', cta: 'Leer la guía', href: '/how-to-use/' },
      { eyebrow: 'Guía', title: '¿Es auténtico?', text: 'Seis comprobaciones para distinguir el shilajit auténtico.', cta: 'Leer la guía', href: `/blog/${POST_SLUGS.real.es}/` },
    ],
  },
  ar: {
    "hero": {
      "eyebrow": "شيلاجيت أصلي",
      "title": "راتنج نقي،",
      "accent": "مُثبَت في كل دفعة.",
      "lead": "يُجمع يدوياً في أعالي الجبال، ويُنقّى بالماء فقط، ويُجفَّف تحت الشمس، وتفحصه مختبرات مستقلة. لا إضافات ولا أسرار."
    },
    "chips": [
      "راتنج نقي فقط",
      "كل دفعة مفحوصة في المختبر",
      "GMP · ISO 22000 · ISO 9001",
      "بلا إضافات"
    ],
    "hctas": [
      "عرض نتائج المختبر",
      "تسوّق الشيلاجيت"
    ],
    "where": {
      "eyebrow": "من أين يأتي",
      "title": "جبلان،",
      "accent": "شيلاجيتان.",
      "lead": "يأتي راتنجانا من ارتفاعين مختلفين. الارتفاع والصخر والطقس تصنع الفرق في كل منهما، لذلك نريك أين يُجمع كل واحد بالضبط."
    },
    "places": [
      {
        "name": "شيلاجيت الهيمالايا",
        "edition": "Himalayan Gold Edition",
        "region": "الهيمالايا",
        "alt": "3500 متر",
        "fa": "70.1%",
        "text": "يُجمع من صخور الجبال العالية في الهيمالايا، عند ارتفاع 3500 متر فأكثر.",
        "imgAlt": "قمم الهيمالايا عند الغروب، منطقة جمع شيلاجيت الهيمالايا",
        "jarAlt": "برطمان Himalayan Gold Edition",
        "cta": "تسوّق شيلاجيت الهيمالايا",
        "href": "/products/shilajit-gold-resin/",
        "img": "/images/authentic/himalaya.webp",
        "jar": "/images/jars/resin-gold.webp",
        "h": 3500
      },
      {
        "name": "شيلاجيت جيلجيت بالتستان",
        "edition": "Premium Skardu",
        "region": "سكردو، جيلجيت بالتستان",
        "alt": "5000 متر",
        "fa": "83.1%",
        "text": "يُجمع من الجدران الصخرية الشاهقة قرب سكردو في جيلجيت بالتستان، عند ارتفاع 5000 متر فأكثر.",
        "imgAlt": "قمم الكاراكورام عند الفجر قرب سكردو",
        "jarAlt": "برطمان Premium Skardu",
        "cta": "تسوّق شيلاجيت سكردو",
        "href": "/products/shilajit-silver-resin/",
        "img": "/images/authentic/skardu.webp",
        "jar": "/images/jars/resin-silver.webp",
        "h": 5000
      }
    ],
    "lab": {
      "altLabel": "ارتفاع الجمع",
      "faLabel": "حمض الفولفيك",
      "regionLabel": "المنطقة",
      "editionLabel": "الإصدار",
      "note": "*يُقاس في المختبر على المادة الخام. تختلف القيم طبيعياً بين الدفعات.",
      "vsTitle": "جنباً إلى جنب",
      "altAnd": "فأكثر"
    },
    "labs": {
      "eyebrow": "الإثبات",
      "title": "تقارير المختبر",
      "accent": "لكل دفعة.",
      "lead": "تفحص مختبرات مستقلة كل دفعة مرتين بحثاً عن المعادن الثقيلة، وتدرس تركيبها. اعثر على التقرير برقم الدفعة المدون على عبوتك.",
      "items": [
        {
          "t": "المعادن الثقيلة، الفحص الأول",
          "d": "الرصاص والكادميوم والزئبق والزرنيخ، يفحصها مختبر مستقل."
        },
        {
          "t": "المعادن الثقيلة، الفحص الثاني",
          "d": "فحص مستقل ثانٍ، فلا تقوم أي نتيجة وحدها."
        },
        {
          "t": "التركيب",
          "d": "ما تحتويه الدفعة، من المعادن إلى المركبات العضوية."
        },
        {
          "t": "حمض الفولفيك",
          "d": "تُقاس النسبة وتُذكر في التقرير."
        }
      ],
      "cta": "عرض نتائج المختبر",
      "sampleAlt": "نموذج لتقرير مختبر"
    },
    "inside": {
      "eyebrow": "ما بداخله",
      "title": "فيتامينات ومعادن",
      "accent": "وأكثر.",
      "lead": "العناصر الغذائية والمعادن والمركبات الموجودة في راتنج الشيلاجيت لدينا.",
      "groups": [
        {
          "h": "الفيتامينات",
          "chips": [
            "B1–B12",
            "فيتامين A",
            "فيتامين C",
            "فيتامين E",
            "فيتامين D3"
          ]
        },
        {
          "h": "المعادن",
          "chips": [
            "الحديد",
            "البوتاسيوم",
            "الكالسيوم",
            "الزنك",
            "المغنيسيوم",
            "النحاس",
            "+ الكثير غيرها"
          ]
        },
        {
          "h": "المركبات والأحماض",
          "chips": [
            "حمض الفولفيك",
            "أحماض أمينية",
            "حمض الهيبوريك",
            "فوسفوليبيدات",
            "DCPs و DBPs"
          ]
        },
        {
          "h": "الطيف الكامل",
          "chips": [
            "60 عنصراً كبيراً ودقيقاً",
            "أكثر من 85 عنصراً غذائياً مفيداً"
          ]
        }
      ]
    },
    "stand": {
      "eyebrow": "لماذا Himalayan Drop",
      "title": "كيف نتميّز",
      "accent": "عن غيرنا.",
      "lead": "ستة أسئلة اطرحها على أي بائع شيلاجيت، وكيف نجيب نحن."
    },
    "promise": {
      "eyebrow": "وعدنا",
      "title": "ما يمكنك",
      "accent": "دائماً الاعتماد عليه.",
      "points": [
        {
          "t": "راتنج نقي فقط",
          "d": "شيلاجيت وماء معدني وشمس. بلا حشوات أو مواد حاملة أو نكهات."
        },
        {
          "t": "إثباتات لا ادعاءات",
          "d": "تقرير مختبر لكل دفعة، لتقرأه بنفسك."
        },
        {
          "t": "يُصنع ببطء وبيد الإنسان",
          "d": "يُجمع يدوياً ويُرشَّح عدة مرات ويُجفَّف بالشمس حتى 60 يوماً."
        },
        {
          "t": "مدعوم بضمان",
          "d": "ضمان استرجاع المال لمدة 60 يوماً على كل طلب."
        }
      ]
    },
    head: ['Himalayan Drop', 'اسأل أي بائع'],
    compare: [
      ['المصدر', 'مناطق محددة: الهيمالايا فوق 3500 متر وسكردو فوق 5000 متر', 'هل منطقة الجمع محددة، وما ارتفاعها؟'],
      ['التنقية', 'يُذاب في ماء نقي ويُصفّى عدة مرات', 'كيف يُنظّف، وكم مرة؟'],
      ['التجفيف', 'تجفيف بطيء بالشمس حتى 60 يوماً', 'هل يُجفف ببطء، أم بالحرارة لتوفير الوقت؟'],
      ['الفحص', 'تقرير مخبري لكل دفعة', 'هل يمكنك رؤية تقرير دفعتك تحديداً؟'],
      ['التغليف', 'زجاج محمي من الأشعة فوق البنفسجية', 'هل يحمي التغليف الراتنج من الضوء؟'],
      ['الشفافية', 'رقم دفعة على كل عبوة', 'هل يمكنك تتبع عبوتك حتى دفعتها؟'],
    ],
    quote: '«يحتاج الشيلاجيت قروناً ليتكوّن في الصخر. أقل ما يمكننا فعله أن نمنحه ستين يوماً تحت الشمس.»',
    quoteBy: 'نهج Himalayan Drop',
    ctas: [
      { eyebrow: 'الإثبات', title: 'نتائج المختبر', text: 'اعثر على تقرير رقم الدفعة المدون على عبوتك.', cta: 'عرض النتائج', href: '/lab-results/', dark: true },
      { eyebrow: 'الطقس', title: 'طريقة الاستخدام', text: 'الراتنج والعلكات والقطرات والكبسولات، خطوة بخطوة.', cta: 'اقرأ الدليل', href: '/how-to-use/' },
      { eyebrow: 'دليل', title: 'هل هو أصلي؟', text: 'ستة فحوص لتمييز الشيلاجيت الأصلي.', cta: 'اقرأ الدليل', href: `/blog/${POST_SLUGS.real.ar}/` },
    ],
  },
};

const TICKS = [0, 2000, 4000, 6000];

export default function OurShilajitView({ lang }) {
  const t = tr(T, lang);
  const [a, b] = t.places;
  const rows = [
    [t.lab.altLabel, `${a.alt} ${t.lab.altAnd}`, `${b.alt} ${t.lab.altAnd}`],
    [t.lab.faLabel, a.fa, b.fa],
    [t.lab.regionLabel, a.region, b.region],
    [t.lab.editionLabel, a.edition, b.edition],
  ];
  return (
    <>
      <PageHero {...t.hero}>
        <ul className="au-chips">
          {t.chips.map((c) => (
            <li key={c}><Icon name="shield" size={15} /> {c}</li>
          ))}
        </ul>
        <div className="au-hero-cta">
          <LLink href="/lab-results/" className="btn gold">{t.hctas[0]}</LLink>
          <LLink href="/shop/" className="btn ghost">{t.hctas[1]}</LLink>
        </div>
      </PageHero>

      <Reveal as="section" className="section">
        <div className="container">
          <SectionHead {...t.where} />
          <div className="au-places" data-reveal="stagger">
            {t.places.map((p) => (
              <article className="au-place" key={p.name}>
                <figure className="au-photo">
                  <img src={p.img} alt={p.imgAlt} width="1536" height="1024" loading="lazy" decoding="async" />
                  <div className="au-scale" aria-hidden="true">
                    {TICKS.map((m) => (
                      <span key={m} style={{ '--a': m / 6000 }}>{m}</span>
                    ))}
                  </div>
                  <div className="au-mark" style={{ '--a': p.h / 6000 }} aria-hidden="true">
                    <span className="au-chip"><Icon name="mountain" size={14} /> {p.alt}</span>
                  </div>
                </figure>
                <div className="au-body">
                  <img className="au-jar" src={p.jar} alt={p.jarAlt} width="120" height="100" loading="lazy" decoding="async" />
                  <div className="au-head">
                    <h3>{p.name}</h3>
                    <span>{p.edition} · {p.region}</span>
                  </div>
                  <p>{p.text}</p>
                  <dl className="au-stats">
                    <div><dt>{t.lab.altLabel}</dt><dd>{p.alt} <small>{t.lab.altAnd}</small></dd></div>
                    <div><dt>{t.lab.faLabel}</dt><dd>{p.fa}<sup>*</sup></dd></div>
                  </dl>
                  <LLink href={p.href} className="btn">{p.cta}</LLink>
                </div>
              </article>
            ))}
          </div>

          <div className="au-vs" data-reveal>
            <h3>{t.lab.vsTitle}</h3>
            <div className="au-vs-row au-vs-head">
              <span />
              <span>{a.name}</span>
              <span>{b.name}</span>
            </div>
            {rows.map(([k, x, y]) => (
              <div className="au-vs-row" key={k}>
                <span className="au-vs-k">{k}</span>
                <span>{x}</span>
                <span>{y}</span>
              </div>
            ))}
          </div>
          <p className="stat-note">{t.lab.note}</p>
        </div>
      </Reveal>

      <Reveal as="section" className="section tight-top">
        <div className="container">
          <div className="au-labs" data-reveal>
            <div className="au-labs-copy">
              <span className="eyebrow">{t.labs.eyebrow}</span>
              <h2>{t.labs.title} <em className="gold-text">{t.labs.accent}</em></h2>
              <p>{t.labs.lead}</p>
              <ul className="au-checks">
                {t.labs.items.map((it) => (
                  <li key={it.t}>
                    <Icon name="flask" size={20} />
                    <div><strong>{it.t}</strong><span>{it.d}</span></div>
                  </li>
                ))}
              </ul>
              <LLink href="/lab-results/" className="btn gold">{t.labs.cta}</LLink>
            </div>
            <div className="au-labs-doc">
              <img src="/images/certs/lab-report-sample.webp" alt={t.labs.sampleAlt} width="390" height="640" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section tight-top" id="whats-inside">
        <div className="container">
          <SectionHead {...t.inside} />
          <div className="au-inside" data-reveal>
            {t.inside.groups.map((g) => (
              <div className="au-group" key={g.h}>
                <h3>{g.h}</h3>
                <ul>
                  {g.chips.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="stat-note">{t.lab.note}</p>
        </div>
      </Reveal>

      <Reveal as="section" className="section tight-top">
        <div className="container">
          <SectionHead {...t.stand} />
          <div className="compare" data-reveal>
            <div className="compare-head">
              <span />
              <span className="ours"><img src="/images/logo-mark.png" alt="" width="22" height="27" /> {t.head[0]}</span>
              <span>{t.head[1]}</span>
            </div>
            {t.compare.map(([k, ours, ask]) => (
              <div className="compare-row" key={k}>
                <span className="compare-k">{k}</span>
                <span className="ours"><Icon name="shield" size={16} /> {ours}</span>
                <span className="ask">{ask}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section tight-top">
        <div className="container">
          <SectionHead eyebrow={t.promise.eyebrow} title={t.promise.title} accent={t.promise.accent} />
          <div className="au-promise" data-reveal="stagger">
            {t.promise.points.map((p, i) => (
              <div className="au-pledge" key={p.t}>
                <span className="feature-icon"><Icon name={['drop', 'flask', 'hand', 'shield'][i]} size={22} /></span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
          <div className="quote-band" data-reveal>
            <svg viewBox="0 0 220 60" width="160" height="44" fill="none" stroke="#cca25e" strokeWidth="1.4" aria-hidden="true"><path d="M0 58 L52 22 L70 34 L104 4 L136 36 L152 26 L220 58" /></svg>
            <p>{t.quote}</p>
            <span>{t.quoteBy}</span>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section tight-top">
        <div className="container">
          <CtaCards items={t.ctas} />
        </div>
      </Reveal>
    </>
  );
}
