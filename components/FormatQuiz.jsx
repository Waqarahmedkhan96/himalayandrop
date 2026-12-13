'use client';
// "Which format fits you?" — a short quiz, one question per screen (pattern learned from Seed's
// DS-01 quiz: intro → single-choice questions with Continue → short fact screens → a clear match).
// It matches on routine, taste and where you'll take it — never on health problems — and ends
// with one recommended format plus a runner-up. Answers stay in the browser.
import { useMemo, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';

const PRODUCTS = {
  resin: { handle: 'shilajit-gold-resin', img: '/images/pack-gold.webp', alt: { handle: 'shilajit-silver-resin' } },
  drops: { handle: 'shilajit-drops', img: '/images/pack-drops.webp' },
  gummies: { handle: 'shilajit-gummies', img: '/images/pack-gummies.webp' },
  capsules: { handle: 'shilajit-capsules', img: '/images/pack-capsules.webp' },
};
const ORDER = ['resin', 'drops', 'capsules', 'gummies'];

// Scores per answer, same for every language (index-matched with the option texts).
const SCORES = [
  [{ resin: 2, drops: 1 }, { capsules: 2, gummies: 1 }, { drops: 2, capsules: 1 }, { gummies: 2, capsules: 1 }],
  [{ gummies: 3 }, { capsules: 3 }, { drops: 2, resin: 2 }, { resin: 3 }],
  [{ resin: 2, drops: 1 }, { capsules: 2, gummies: 1 }, { drops: 1, gummies: 1, capsules: 1 }],
  [{ resin: 2 }, { gummies: 2, capsules: 1 }, { drops: 2, capsules: 1 }, { capsules: 2, drops: 1 }],
  [{ resin: 2, drops: 1 }, { drops: 2 }, { capsules: 2 }, { gummies: 2 }],
  [{ gummies: 1, capsules: 1 }, { drops: 1 }, { resin: 2 }],
];
// A short fact screen is shown after these question indexes.
const FACT_AFTER = { 1: 0, 3: 1 };

const T = {
  en: {
    eyebrow: '60-second quiz', title: 'Which shilajit format fits you?',
    intro: 'Six quick questions about your routine and taste. We’ll match you with resin, drops, gummies or capsules.',
    start: 'Start the quiz', cont: 'Continue', back: 'Back', of: 'Question {n} of {t}', privacy: 'Your answers stay in your browser.',
    q: [
      ['What brings you to shilajit?', ['Building a daily ritual', 'Fitting it into a busy routine', 'Training and an active lifestyle', 'Just curious, it’s my first time']],
      ['How do you like to take a supplement?', ['Something tasty I look forward to', 'Quick to swallow, no taste', 'Stirred into a warm drink or water', 'The pure, traditional way']],
      ['What do your mornings look like?', ['Slow, I have time for a ritual', 'Rushed, I’m out the door fast', 'It changes every day']],
      ['Where will you take it most?', ['At home', 'At work or on the go', 'From my gym bag', 'While travelling']],
      ['How do you feel about earthy flavours?', ['Love them, the stronger the better', 'Fine in small amounts', 'I’d rather taste nothing', 'I prefer something sweet']],
      ['Have you tried shilajit before?', ['Never', 'Once or twice', 'I take it regularly']],
    ],
    facts: [
      ['Same Skardu shilajit. Four ways to take it.', 'Every format starts with shilajit harvested above 5,000 m in Skardu, Pakistan. The difference is how it fits your day.'],
      ['Every batch is tested by an independent lab.', 'We test for purity and heavy metals, and the batch reports are open for you to read.'],
    ],
    resultEyebrow: 'Your match', also: 'Also a good fit:', shop: 'Shop {x}', details: 'See details', retake: 'Retake the quiz', orResin: 'Prefer a lighter cream jar? Try {x}.',
    note: 'This quiz helps you choose a format. It is not medical advice. Food supplements should not replace a varied diet.',
    f: {
      resin: ['Himalayan Shilajit resin', ['The purest, most traditional form', 'A small portion dissolved in warm water or tea', 'Made for an unhurried daily ritual']],
      drops: ['Élan Drops', ['Measured drops into water, coffee or a smoothie', 'Elderberry flavour', 'A small bottle that fits a gym bag']],
      gummies: ['Aura Gummies', ['Strawberry flavour', 'Nothing to measure or mix', 'An easy first step into shilajit']],
      capsules: ['Vigor Capsules', ['No taste, nothing to mix', 'Swallow with water in seconds', 'Easy to pack for work and travel']],
    },
    silver: 'Skardu Shilajit',
  },
  da: {
    eyebrow: 'Quiz på 60 sekunder', title: 'Hvilken shilajit-form passer til dig?',
    intro: 'Seks hurtige spørgsmål om din rutine og smag. Vi matcher dig med resin, dråber, vingummi eller kapsler.',
    start: 'Start quizzen', cont: 'Fortsæt', back: 'Tilbage', of: 'Spørgsmål {n} af {t}', privacy: 'Dine svar bliver i din browser.',
    q: [
      ['Hvad får dig til at kigge på shilajit?', ['At skabe et dagligt ritual', 'At få det ind i en travl hverdag', 'Træning og en aktiv livsstil', 'Bare nysgerrig, det er første gang']],
      ['Hvordan tager du helst et kosttilskud?', ['Noget lækkert, jeg glæder mig til', 'Hurtigt at sluge, ingen smag', 'Rørt i en varm drik eller vand', 'Den rene, traditionelle måde']],
      ['Hvordan ser dine morgener ud?', ['Rolige, jeg har tid til et ritual', 'Travle, jeg skal hurtigt ud ad døren', 'Det skifter fra dag til dag']],
      ['Hvor tager du det oftest?', ['Derhjemme', 'På arbejde eller på farten', 'Fra min træningstaske', 'På rejse']],
      ['Hvad synes du om jordede smage?', ['Elsker dem, jo stærkere jo bedre', 'Fint i små mængder', 'Jeg vil helst ikke smage noget', 'Jeg foretrækker noget sødt']],
      ['Har du prøvet shilajit før?', ['Aldrig', 'En gang eller to', 'Jeg tager det jævnligt']],
    ],
    facts: [
      ['Samme Skardu-shilajit. Fire måder at tage det på.', 'Alle former starter med shilajit høstet over 5.000 m i Skardu, Pakistan. Forskellen er, hvordan det passer ind i din dag.'],
      ['Hver batch testes af et uafhængigt laboratorium.', 'Vi tester for renhed og tungmetaller, og batchrapporterne er åbne for dig.'],
    ],
    resultEyebrow: 'Dit match', also: 'Passer også godt:', shop: 'Køb {x}', details: 'Se detaljer', retake: 'Tag quizzen igen', orResin: 'Foretrækker du den lyse krukke? Prøv {x}.',
    note: 'Quizzen hjælper dig med at vælge form. Den er ikke medicinsk rådgivning. Kosttilskud bør ikke erstatte en varieret kost.',
    f: {
      resin: ['Himalaya-shilajit resin', ['Den reneste, mest traditionelle form', 'En lille portion opløst i varmt vand eller te', 'Skabt til et roligt dagligt ritual']],
      drops: ['Élan Dråber', ['Afmålte dråber i vand, kaffe eller smoothie', 'Hyldebærsmag', 'En lille flaske, der passer i træningstasken']],
      gummies: ['Aura Vingummi', ['Jordbærsmag', 'Intet at afmåle eller blande', 'En nem første vej ind i shilajit']],
      capsules: ['Vigor Kapsler', ['Ingen smag, intet at blande', 'Slug med vand på få sekunder', 'Nemme at tage med på arbejde og rejser']],
    },
    silver: 'Skardu-shilajit',
  },
  de: {
    eyebrow: '60-Sekunden-Quiz', title: 'Welche Shilajit-Form passt zu dir?',
    intro: 'Sechs kurze Fragen zu deiner Routine und deinem Geschmack. Wir finden für dich Harz, Tropfen, Gummies oder Kapseln.',
    start: 'Quiz starten', cont: 'Weiter', back: 'Zurück', of: 'Frage {n} von {t}', privacy: 'Deine Antworten bleiben in deinem Browser.',
    q: [
      ['Was führt dich zu Shilajit?', ['Ein tägliches Ritual aufbauen', 'Es in einen vollen Alltag einbauen', 'Training und ein aktiver Lebensstil', 'Neugier, es ist mein erstes Mal']],
      ['Wie nimmst du ein Nahrungsergänzungsmittel am liebsten?', ['Etwas Leckeres, auf das ich mich freue', 'Schnell geschluckt, ohne Geschmack', 'In ein warmes Getränk oder Wasser gerührt', 'Pur und traditionell']],
      ['Wie sehen deine Morgen aus?', ['Ruhig, ich habe Zeit für ein Ritual', 'Hektisch, ich muss schnell los', 'Jeden Tag anders']],
      ['Wo nimmst du es meistens?', ['Zu Hause', 'Bei der Arbeit oder unterwegs', 'Aus der Sporttasche', 'Auf Reisen']],
      ['Wie stehst du zu erdigen Aromen?', ['Ich liebe sie, je kräftiger, desto besser', 'In kleinen Mengen okay', 'Ich möchte lieber nichts schmecken', 'Ich mag es lieber süß']],
      ['Hast du Shilajit schon probiert?', ['Noch nie', 'Ein- oder zweimal', 'Ich nehme es regelmäßig']],
    ],
    facts: [
      ['Dasselbe Skardu-Shilajit. Vier Arten, es zu nehmen.', 'Jede Form beginnt mit Shilajit, geerntet über 5.000 m in Skardu, Pakistan. Der Unterschied ist, wie es in deinen Tag passt.'],
      ['Jede Charge wird von einem unabhängigen Labor geprüft.', 'Wir testen auf Reinheit und Schwermetalle, und die Chargenberichte kannst du einsehen.'],
    ],
    resultEyebrow: 'Dein Match', also: 'Passt auch gut:', shop: '{x} kaufen', details: 'Details ansehen', retake: 'Quiz wiederholen', orResin: 'Lieber das helle Glas? Probiere {x}.',
    note: 'Das Quiz hilft dir bei der Wahl der Form. Es ist keine medizinische Beratung. Nahrungsergänzungsmittel ersetzen keine abwechslungsreiche Ernährung.',
    f: {
      resin: ['Himalayan Gold Harz', ['Die reinste, traditionellste Form', 'Eine kleine Portion in warmem Wasser oder Tee gelöst', 'Gemacht für ein ruhiges tägliches Ritual']],
      drops: ['Élan Shilajit Tropfen', ['Abgemessene Tropfen in Wasser, Kaffee oder Smoothie', 'Holundergeschmack', 'Eine kleine Flasche für die Sporttasche']],
      gummies: ['Aura Shilajit Gummies', ['Erdbeergeschmack', 'Nichts abmessen, nichts mischen', 'Ein leichter Einstieg in Shilajit']],
      capsules: ['Vigor Shilajit Kapseln', ['Kein Geschmack, nichts zu mischen', 'In Sekunden mit Wasser geschluckt', 'Leicht mitzunehmen für Arbeit und Reisen']],
    },
    silver: 'Premium Skardu Harz',
  },
  fr: {
    eyebrow: 'Quiz de 60 secondes', title: 'Quel format de shilajit vous correspond ?',
    intro: 'Six questions rapides sur votre routine et vos goûts. Nous vous orientons vers la résine, les gouttes, les gommes ou les gélules.',
    start: 'Commencer le quiz', cont: 'Continuer', back: 'Retour', of: 'Question {n} sur {t}', privacy: 'Vos réponses restent dans votre navigateur.',
    q: [
      ['Qu’est-ce qui vous amène au shilajit ?', ['Créer un rituel quotidien', 'L’intégrer à un quotidien chargé', 'Le sport et un mode de vie actif', 'La curiosité, c’est ma première fois']],
      ['Comment préférez-vous prendre un complément ?', ['Quelque chose de bon que j’attends avec plaisir', 'Rapide à avaler, sans goût', 'Dans une boisson chaude ou de l’eau', 'Pur, à la manière traditionnelle']],
      ['À quoi ressemblent vos matins ?', ['Calmes, j’ai le temps pour un rituel', 'Pressés, je pars vite', 'Ça change chaque jour']],
      ['Où le prendrez-vous le plus souvent ?', ['À la maison', 'Au travail ou en déplacement', 'Dans mon sac de sport', 'En voyage']],
      ['Que pensez-vous des saveurs terreuses ?', ['Je les adore, plus c’est intense mieux c’est', 'Ça va en petite quantité', 'Je préfère ne rien goûter', 'Je préfère quelque chose de sucré']],
      ['Avez-vous déjà essayé le shilajit ?', ['Jamais', 'Une ou deux fois', 'J’en prends régulièrement']],
    ],
    facts: [
      ['Le même shilajit de Skardu. Quatre façons de le prendre.', 'Chaque format part d’un shilajit récolté à plus de 5 000 m à Skardu, au Pakistan. La différence, c’est la place qu’il trouve dans votre journée.'],
      ['Chaque lot est analysé par un laboratoire indépendant.', 'Nous testons la pureté et les métaux lourds, et les rapports de lot sont consultables.'],
    ],
    resultEyebrow: 'Votre format', also: 'Convient aussi :', shop: 'Acheter {x}', details: 'Voir les détails', retake: 'Refaire le quiz', orResin: 'Vous préférez le pot clair ? Essayez {x}.',
    note: 'Ce quiz vous aide à choisir un format. Ce n’est pas un avis médical. Les compléments alimentaires ne remplacent pas une alimentation variée.',
    f: {
      resin: ['Résine Himalayan Gold', ['La forme la plus pure et la plus traditionnelle', 'Une petite portion dissoute dans de l’eau chaude ou du thé', 'Pensée pour un rituel quotidien sans hâte']],
      drops: ['Élan Gouttes Shilajit', ['Des gouttes dosées dans l’eau, le café ou un smoothie', 'Saveur sureau', 'Un petit flacon qui tient dans un sac de sport']],
      gummies: ['Aura Gommes Shilajit', ['Saveur fraise', 'Rien à doser ni à mélanger', 'Une première approche facile du shilajit']],
      capsules: ['Vigor Gélules Shilajit', ['Sans goût, rien à mélanger', 'Avalées avec de l’eau en quelques secondes', 'Faciles à emporter au travail et en voyage']],
    },
    silver: 'Résine Premium Skardu',
  },
  es: {
    eyebrow: 'Test de 60 segundos', title: '¿Qué formato de shilajit va contigo?',
    intro: 'Seis preguntas rápidas sobre tu rutina y tus gustos. Te recomendamos resina, gotas, gominolas o cápsulas.',
    start: 'Empezar el test', cont: 'Continuar', back: 'Atrás', of: 'Pregunta {n} de {t}', privacy: 'Tus respuestas se quedan en tu navegador.',
    q: [
      ['¿Qué te trae al shilajit?', ['Crear un ritual diario', 'Encajarlo en una rutina ajetreada', 'El entrenamiento y una vida activa', 'Curiosidad, es mi primera vez']],
      ['¿Cómo prefieres tomar un suplemento?', ['Algo rico que me apetezca', 'Rápido de tragar, sin sabor', 'Disuelto en una bebida caliente o agua', 'Puro, a la manera tradicional']],
      ['¿Cómo son tus mañanas?', ['Tranquilas, tengo tiempo para un ritual', 'Con prisas, salgo corriendo', 'Cambian cada día']],
      ['¿Dónde lo tomarás más a menudo?', ['En casa', 'En el trabajo o fuera de casa', 'Desde mi bolsa de deporte', 'De viaje']],
      ['¿Qué te parecen los sabores terrosos?', ['Me encantan, cuanto más intensos mejor', 'Bien en pequeñas cantidades', 'Prefiero no notar ningún sabor', 'Prefiero algo dulce']],
      ['¿Has probado el shilajit antes?', ['Nunca', 'Una o dos veces', 'Lo tomo con regularidad']],
    ],
    facts: [
      ['El mismo shilajit de Skardu. Cuatro formas de tomarlo.', 'Todos los formatos parten de shilajit recolectado a más de 5.000 m en Skardu, Pakistán. La diferencia es cómo encaja en tu día.'],
      ['Cada lote lo analiza un laboratorio independiente.', 'Analizamos la pureza y los metales pesados, y puedes consultar los informes de cada lote.'],
    ],
    resultEyebrow: 'Tu formato', also: 'También te encaja:', shop: 'Comprar {x}', details: 'Ver detalles', retake: 'Repetir el test', orResin: '¿Prefieres el tarro claro? Prueba {x}.',
    note: 'Este test te ayuda a elegir un formato. No es consejo médico. Los complementos alimenticios no sustituyen una dieta variada.',
    f: {
      resin: ['Resina Himalayan Gold', ['La forma más pura y tradicional', 'Una pequeña porción disuelta en agua caliente o té', 'Pensada para un ritual diario sin prisas']],
      drops: ['Élan Gotas Shilajit', ['Gotas medidas en agua, café o un batido', 'Sabor saúco', 'Un frasco pequeño que cabe en la bolsa de deporte']],
      gummies: ['Aura Gominolas Shilajit', ['Sabor fresa', 'Nada que medir ni mezclar', 'Una forma fácil de empezar con el shilajit']],
      capsules: ['Vigor Cápsulas Shilajit', ['Sin sabor, nada que mezclar', 'Se toman con agua en segundos', 'Fáciles de llevar al trabajo y de viaje']],
    },
    silver: 'Resina Premium Skardu',
  },
  ar: {
    eyebrow: 'اختبار في 60 ثانية', title: 'أي شكل من الشيلاجيت يناسبك؟',
    intro: 'ستة أسئلة سريعة عن روتينك وذوقك. سنرشح لك الراتنج أو القطرات أو العلكات أو الكبسولات.',
    start: 'ابدأ الاختبار', cont: 'متابعة', back: 'رجوع', of: 'السؤال {n} من {t}', privacy: 'تبقى إجاباتك في متصفحك.',
    q: [
      ['ما الذي يجذبك إلى الشيلاجيت؟', ['بناء طقس يومي', 'إدخاله في روتين مزدحم', 'التمارين ونمط حياة نشط', 'مجرد فضول، إنها المرة الأولى']],
      ['كيف تفضّل تناول المكمّل الغذائي؟', ['شيء لذيذ أتطلع إليه', 'سريع البلع بلا طعم', 'مذابًا في مشروب دافئ أو ماء', 'بالطريقة النقية التقليدية']],
      ['كيف تبدو صباحاتك؟', ['هادئة، لدي وقت لطقس يومي', 'مستعجلة، أخرج بسرعة', 'تختلف كل يوم']],
      ['أين ستتناوله غالبًا؟', ['في المنزل', 'في العمل أو أثناء التنقل', 'من حقيبة الرياضة', 'أثناء السفر']],
      ['ما رأيك في النكهات الترابية؟', ['أحبها، كلما كانت أقوى كان أفضل', 'لا بأس بكميات صغيرة', 'أفضّل ألا أتذوق شيئًا', 'أفضّل شيئًا حلوًا']],
      ['هل جرّبت الشيلاجيت من قبل؟', ['أبدًا', 'مرة أو مرتين', 'أتناوله بانتظام']],
    ],
    facts: [
      ['شيلاجيت سكردو نفسه، بأربع طرق للتناول.', 'كل شكل يبدأ بشيلاجيت محصود فوق 5000 م في سكردو، باكستان. الفرق هو كيف يناسب يومك.'],
      ['كل دفعة يفحصها مختبر مستقل.', 'نفحص النقاء والمعادن الثقيلة، وتقارير الدفعات متاحة لك للاطلاع.'],
    ],
    resultEyebrow: 'الأنسب لك', also: 'مناسب أيضًا:', shop: 'تسوّق {x}', details: 'عرض التفاصيل', retake: 'أعد الاختبار', orResin: 'تفضّل البرطمان الفاتح؟ جرّب {x}.',
    note: 'يساعدك هذا الاختبار على اختيار الشكل. وهو ليس نصيحة طبية. لا تحل المكملات الغذائية محل نظام غذائي متنوع.',
    f: {
      resin: ['راتنج الهيمالايا الذهبي', ['الشكل الأنقى والأكثر تقليدية', 'كمية صغيرة تذاب في ماء دافئ أو شاي', 'مصنوع لطقس يومي هادئ']],
      drops: ['قطرات شيلاجيت Élan', ['قطرات مقاسة في الماء أو القهوة أو العصير', 'بنكهة البلسان', 'زجاجة صغيرة تناسب حقيبة الرياضة']],
      gummies: ['علكات شيلاجيت Aura', ['بنكهة الفراولة', 'لا قياس ولا خلط', 'بداية سهلة مع الشيلاجيت']],
      capsules: ['كبسولات شيلاجيت Vigor', ['بلا طعم ولا خلط', 'تُبلع مع الماء في ثوانٍ', 'سهلة الحمل للعمل والسفر']],
    },
    silver: 'راتنج سكردو الفاخر',
  },
  ur: {
    eyebrow: '60 سیکنڈ کوئز', title: 'شلاجیت کی کون سی شکل آپ کے لیے موزوں ہے؟',
    intro: 'آپ کے معمول اور ذائقے کے بارے میں چھ مختصر سوال۔ ہم آپ کو ریزن، ڈراپس، گمیز یا کیپسول تجویز کریں گے۔',
    start: 'کوئز شروع کریں', cont: 'جاری رکھیں', back: 'واپس', of: 'سوال {n} از {t}', privacy: 'آپ کے جوابات آپ کے براؤزر میں ہی رہتے ہیں۔',
    q: [
      ['آپ شلاجیت کی طرف کیوں آئے؟', ['روزانہ کی ایک رسم بنانا', 'مصروف معمول میں شامل کرنا', 'ورزش اور فعال طرزِ زندگی', 'بس تجسس، پہلی بار ہے']],
      ['آپ سپلیمنٹ کیسے لینا پسند کرتے ہیں؟', ['کچھ مزیدار جس کا انتظار رہے', 'جلدی نگلنے والا، بغیر ذائقے', 'گرم مشروب یا پانی میں ملا کر', 'خالص، روایتی طریقے سے']],
      ['آپ کی صبحیں کیسی ہوتی ہیں؟', ['پُرسکون، رسم کے لیے وقت ہوتا ہے', 'جلدی میں، فوراً نکلنا ہوتا ہے', 'ہر دن مختلف']],
      ['آپ اسے زیادہ تر کہاں لیں گے؟', ['گھر پر', 'کام پر یا سفر میں', 'جم بیگ سے', 'سفر کے دوران']],
      ['مٹی جیسے ذائقوں کے بارے میں آپ کی رائے؟', ['بہت پسند ہیں، جتنے تیز اتنا اچھا', 'تھوڑی مقدار میں ٹھیک ہیں', 'کوئی ذائقہ نہ ہو تو بہتر', 'میٹھا پسند ہے']],
      ['کیا آپ نے پہلے شلاجیت آزمایا ہے؟', ['کبھی نہیں', 'ایک دو بار', 'باقاعدگی سے لیتا ہوں']],
    ],
    facts: [
      ['وہی سکردو شلاجیت، لینے کے چار طریقے۔', 'ہر شکل سکردو، پاکستان میں 5,000 میٹر سے اوپر سے حاصل کیے گئے شلاجیت سے شروع ہوتی ہے۔ فرق صرف یہ ہے کہ یہ آپ کے دن میں کیسے فٹ ہوتا ہے۔'],
      ['ہر بیچ کو ایک آزاد لیب جانچتی ہے۔', 'ہم خالص پن اور بھاری دھاتوں کی جانچ کرتے ہیں، اور بیچ رپورٹس آپ پڑھ سکتے ہیں۔'],
    ],
    resultEyebrow: 'آپ کے لیے بہترین', also: 'یہ بھی موزوں ہے:', shop: '{x} خریدیں', details: 'تفصیل دیکھیں', retake: 'دوبارہ کوئز کریں', orResin: 'ہلکا کریم جار پسند ہے؟ {x} آزمائیں۔',
    note: 'یہ کوئز شکل منتخب کرنے میں مدد کرتا ہے۔ یہ طبی مشورہ نہیں ہے۔ غذائی سپلیمنٹس متنوع غذا کا متبادل نہیں ہیں۔',
    f: {
      resin: ['ہمالیائی شلاجیت ریزن', ['سب سے خالص، روایتی شکل', 'تھوڑی سی مقدار گرم پانی یا چائے میں حل', 'پُرسکون روزانہ رسم کے لیے']],
      drops: ['Élan ڈراپس', ['پانی، کافی یا اسموتھی میں ناپے ہوئے قطرے', 'ایلڈر بیری ذائقہ', 'چھوٹی بوتل جو جم بیگ میں آ جائے']],
      gummies: ['Aura گمیز', ['اسٹرابیری ذائقہ', 'نہ ناپنا نہ ملانا', 'شلاجیت کی آسان شروعات']],
      capsules: ['Vigor کیپسول', ['بغیر ذائقے، کچھ ملانا نہیں', 'پانی کے ساتھ چند سیکنڈ میں', 'کام اور سفر کے لیے ساتھ رکھنا آسان']],
    },
    silver: 'سکردو شلاجیت',
  },
};

const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

export default function FormatQuiz() {
  const lang = useLang();
  const t = T[lang] || T.en;
  const total = t.q.length;
  // screen: 'intro' | { q: i } | { fact: i, next: i } | 'result'
  const [screen, setScreen] = useState('intro');
  const [answers, setAnswers] = useState([]);
  const [hist, setHist] = useState([]);

  const go = (next) => { setHist((h) => [...h, screen]); setScreen(next); };
  const back = () => { const p = hist[hist.length - 1]; setHist((h) => h.slice(0, -1)); setScreen(p ?? 'intro'); };
  const restart = () => { setAnswers([]); setHist([]); setScreen('intro'); };

  const next = () => {
    const i = screen.q;
    if (FACT_AFTER[i] !== undefined) return go({ fact: FACT_AFTER[i], next: i + 1 });
    if (i + 1 < total) return go({ q: i + 1 });
    go('result');
  };

  const ranked = useMemo(() => {
    const score = { resin: 0, drops: 0, gummies: 0, capsules: 0 };
    answers.forEach((a, i) => { if (a != null) Object.entries(SCORES[i][a] || {}).forEach(([k, v]) => { score[k] += v; }); });
    return [...ORDER].sort((a, b) => score[b] - score[a]);
  }, [answers]);

  const qIndex = typeof screen === 'object' ? (screen.q ?? screen.next) : screen === 'result' ? total : 0;
  const progress = screen === 'intro' ? 0 : Math.min(1, qIndex / total);

  return (
    <section className="fq" id="quiz" aria-labelledby="fq-title">
      <div className="fq-card">
        {screen !== 'intro' && (
          <div className="fq-top">
            <button type="button" className="fq-back" onClick={back} aria-label={t.back}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg>{t.back}
            </button>
            <div className="fq-bar" aria-hidden="true"><span style={{ width: `${progress * 100}%` }} /></div>
          </div>
        )}

        {screen === 'intro' && (
          <div className="fq-screen fq-intro" key="intro">
            <p className="fq-eyebrow">{t.eyebrow}</p>
            <h2 id="fq-title">{t.title}</h2>
            <p className="fq-lead">{t.intro}</p>
            <div className="fq-packs" aria-hidden="true">
              {ORDER.map((k) => <img key={k} src={PRODUCTS[k].img} alt="" loading="lazy" />)}
            </div>
            <button type="button" className="btn fq-cta" onClick={() => go({ q: 0 })}>{t.start}</button>
            <p className="fq-small">{t.privacy}</p>
          </div>
        )}

        {typeof screen === 'object' && screen.q != null && (
          <div className="fq-screen" key={`q${screen.q}`}>
            <p className="fq-count">{fill(t.of, { n: screen.q + 1, t: total })}</p>
            <h3 className="fq-q">{t.q[screen.q][0]}</h3>
            <div className="fq-opts" role="radiogroup" aria-label={t.q[screen.q][0]}>
              {t.q[screen.q][1].map((o, j) => (
                <button key={o} type="button" role="radio" aria-checked={answers[screen.q] === j} className="fq-opt"
                  onClick={() => setAnswers((a) => { const n = [...a]; n[screen.q] = j; return n; })}>
                  <span className="fq-dot" aria-hidden="true" />{o}
                </button>
              ))}
            </div>
            <button type="button" className="btn fq-cta" disabled={answers[screen.q] == null} onClick={next}>{t.cont}</button>
          </div>
        )}

        {typeof screen === 'object' && screen.fact != null && (
          <div className="fq-screen fq-fact" key={`f${screen.fact}`}>
            <span className="fq-factmark" aria-hidden="true">
              {screen.fact === 0
                ? <svg viewBox="0 0 48 48"><path d="M4 40 18 16l8 12 6-8 12 20Z" /></svg>
                : <svg viewBox="0 0 48 48"><path d="M24 5 9 11v12c0 9 6.4 15.6 15 18 8.6-2.4 15-9 15-18V11Z" /><path d="m17 24 5 5 9-10" /></svg>}
            </span>
            <h3 className="fq-q">{t.facts[screen.fact][0]}</h3>
            <p className="fq-lead">{t.facts[screen.fact][1]}</p>
            <button type="button" className="btn fq-cta" onClick={() => go(screen.next < total ? { q: screen.next } : 'result')}>{t.cont}</button>
          </div>
        )}

        {screen === 'result' && (() => {
          const k = ranked[0]; const k2 = ranked[1]; const p = PRODUCTS[k]; const f = t.f[k];
          return (
            <div className="fq-screen fq-result" key="result">
              <div className="fq-res-img"><img src={p.img} alt={f[0]} /></div>
              <div className="fq-res-copy">
                <p className="fq-eyebrow">{t.resultEyebrow}</p>
                <h3 className="fq-res-name">{f[0]}</h3>
                <ul className="fq-why">{f[1].map((w) => <li key={w}>{w}</li>)}</ul>
                <div className="fq-res-ctas">
                  <Link href={`/products/${p.handle}/`} className="btn fq-cta">{fill(t.shop, { x: f[0] })}</Link>
                </div>
                {k === 'resin' && <p className="fq-small"><Link href={`/products/${p.alt.handle}/`}>{fill(t.orResin, { x: t.silver })}</Link></p>}
                <p className="fq-also">{t.also} <Link href={`/products/${PRODUCTS[k2].handle}/`}>{t.f[k2][0]}</Link></p>
                <button type="button" className="fq-retake" onClick={restart}>{t.retake}</button>
                <p className="fq-note">{t.note}</p>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
