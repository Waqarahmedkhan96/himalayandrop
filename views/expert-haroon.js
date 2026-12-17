// Expert page: Haroon Ur Rashid, his 30+ years in infertility and the Shilajit Drops formulation,
// in seven points, with his own morning routine and a buy bar for the drops.
// Live languages: English and Danish. Other languages fall back to English.
// Content approved by the store owner. Zinc and selenium lines use the EU authorised claim wording
// (drops: zinc 20 % NRV, selenium 36 % NRV per serving).
import LLink from '@/components/LLink';
import { getProduct, formatMoney } from '@/lib/shopify';
import { buildMeta } from '@/lib/seo';
import { OFFERS, FREE_SHIP } from '@/lib/subscription';

const PATH = '/about/haroon-ur-rashid/';
const DROPS = 'shilajit-drops';
const OFF = OFFERS[DROPS].firstPct;

const IMG = {
  consultation: '/images/experts/haroon/consultation.webp',
  clinic: '/images/experts/haroon/clinic.webp',
  himalaya: '/images/authentic/himalaya.webp',
  skardu: '/images/authentic/skardu.webp',
  stage: '/images/pdp/drops/stage.webp',
  dissolve: '/images/authentic/dissolve.webp',
  lab: '/images/certs/lab-report-sample.webp',
};

const T = {
  en: {
    metaTitle: 'Haroon Ur Rashid: 30 years in infertility, and the drops he formulated',
    metaDesc: 'Unani practitioner Haroon Ur Rashid has spent more than 30 years helping couples with infertility. Seven points on his work and the Shilajit Drops formulation he helped create.',
    eyebrow: 'Haroon Ur Rashid · Research and formulation team',
    h1: '7 things I want couples to know about fertility and our Shilajit Drops',
    lead: 'Haroon Ur Rashid is a Unani medicine practitioner who has spent more than 30 years helping couples with infertility.',
    cta: 'Explore Shilajit Drops',
    chips: ['Registered with the National Council for Tibb', '30+ years in infertility', '60-day money-back'],
    kicker: 'Infertility specialist',
    statement: 'Haroon’s clinic is where couples come when they have been trying for a family. That experience is what went into our Shilajit Drops.',
    forYou: 'And for you',
    reasons: [
      {
        tag: 'His expertise', img: 'consultation', alt: 'Haroon Ur Rashid in a consultation with a patient',
        h: 'For more than 30 years, my work has been with couples who want a child.',
        p: 'Infertility is the centre of Haroon’s practice. Most of the people in his clinic are couples who have been trying to conceive. He is registered with Pakistan’s National Council for Tibb and has worked with men and women with fertility concerns for more than three decades.',
        h2: 'Experience you can lean on',
        you: 'The formulation behind our drops comes from someone who has spent his whole working life with couples in your situation.',
      },
      {
        tag: 'Male fertility', img: 'clinic', alt: 'Haroon Ur Rashid at his desk',
        h: 'Fertility is a question for both partners, and the man’s side is often overlooked.',
        p: 'Haroon always looks at both partners, and for men he focuses on sperm health, hormonal balance, vitality and the habits that affect them: sleep, stress, diet, alcohol and smoking.',
        h2: 'Both partners count',
        you: 'If you are trying for a family, start with both of you. The drops are made with men’s needs firmly in mind.',
      },
      {
        tag: 'His approach', img: 'himalaya', alt: 'Himalayan mountains where shilajit forms',
        h: 'Fertility is built in the daily routine, not in one day.',
        p: 'Haroon works with the whole day: what you eat, how you sleep, how you move and how you handle stress. In Unani, the tradition he trained in, shilajit has been used for centuries to support male vitality and fertility.',
        h2: 'A routine you can keep',
        you: 'Three drops every morning is a habit that is easy to keep, month after month.',
      },
      {
        tag: 'The shilajit', img: 'skardu', alt: 'Skardu valley in Gilgit-Baltistan',
        h: 'Shilajit from Skardu is the heart of the formula.',
        p: 'The heart of the drops is Skardu shilajit, harvested by hand above 5,000 m and naturally rich in fulvic acid and minerals. Our resin measures 83.1% fulvic acid, and every serving of the drops carries 250 mg of it.',
        h2: 'Real shilajit in every serving',
        you: '250 mg of purified Skardu shilajit in every 3 to 4 drops, with the amount printed on the label.',
      },
      {
        tag: 'Zinc and selenium', img: 'stage', alt: 'Shilajit Drops bottle with elderberries',
        h: 'Zinc and selenium, the two minerals fertility depends on.',
        p: 'Both are in the formula. Zinc contributes to normal fertility and reproduction and to normal testosterone levels in the blood. Selenium contributes to normal spermatogenesis. Each serving gives you 20% of your daily zinc and 36% of your daily selenium.',
        h2: 'Minerals with a clear job',
        you: 'Two minerals with a recognised role in fertility, in every serving.',
      },
      {
        tag: 'Vitality and gut health', img: 'dissolve', alt: 'Shilajit resin dissolving in water',
        h: 'Energy, drive and a settled stomach belong together.',
        p: 'L-citrulline and Panax ginseng were chosen for vitality and drive. Black seed and sea moss have long been used for digestive comfort, because in Haroon’s experience a body that feels well inside is the starting point for everything else. It all comes in a light elderberry-flavoured liquid.',
        h2: 'Six partners for the shilajit',
        you: 'L-citrulline, Panax ginseng, zinc, selenium, black seed and sea moss, each with its amount on the label.',
      },
      {
        tag: 'Tested and trusted', img: 'lab', alt: 'Sample laboratory report for a batch of shilajit',
        h: 'Tested before it ever reaches you.',
        p: 'Every batch is tested by an independent laboratory, heavy metals included, and production follows GMP, ISO 22000 and ISO 9001 certified processes. That standard was one of Haroon’s conditions for putting his name to the drops.',
        h2: 'Safe to make part of your day',
        you: 'The lab report for your batch is one click away.',
      },
    ],
    ownTag: 'His own routine',
    ownH: 'The drops I take every morning.',
    quote: '“I take three drops in warm water every morning, before breakfast. Vitality and gut health are the two things I look after most in my own routine, and the drops are part of that routine.”',
    stats: [['30 ml', 'Amber glass'], ['3 drops', 'A day'], ['Lab', 'Tested every batch']],
    ticks: ['60-day money-back', `Free delivery over ${FREE_SHIP} kr`, 'Cancel a subscription anytime'],
    note: 'Food supplement. Not a substitute for a varied, balanced diet and a healthy lifestyle. Do not exceed the recommended daily dose. Keep out of reach of children. If you are pregnant, breastfeeding, taking medication or under medical care, ask your doctor before use.',
    barAria: 'Buy Shilajit Drops',
    barName: 'Shilajit Drops',
    barSave: `save ${OFF}%`,
    barFirst: 'on first subscription',
    buy: 'Buy now',
    portraitAlt: 'Haroon Ur Rashid in a white practitioner’s coat',
    packAlt: 'Shilajit Drops, elderberry flavour, 30 ml',
  },
  da: {
    metaTitle: 'Haroon Ur Rashid: 30 år med barnløshed og de dråber, han har udviklet',
    metaDesc: 'Unani-behandler Haroon Ur Rashid har i mere end 30 år hjulpet par med barnløshed. Syv punkter om hans arbejde og den Shilajit Dråber-formel, han har været med til at skabe.',
    eyebrow: 'Haroon Ur Rashid · Forsknings- og formuleringsteam',
    h1: '7 ting, jeg vil have, at par ved om fertilitet og vores Shilajit Dråber',
    lead: 'Haroon Ur Rashid er Unani-behandler og har i mere end 30 år hjulpet par med barnløshed.',
    cta: 'Se Shilajit Dråber',
    chips: ['Registreret hos National Council for Tibb', '30+ år med barnløshed', '60 dages pengene tilbage'],
    kicker: 'Specialist i barnløshed',
    statement: 'Haroons klinik er stedet, hvor par kommer, når de har prøvet at få børn. Den erfaring er det, der ligger i vores Shilajit Dråber.',
    forYou: 'Og for dig',
    reasons: [
      {
        tag: 'Hans ekspertise', img: 'consultation', alt: 'Haroon Ur Rashid i en konsultation med en patient',
        h: 'I mere end 30 år har mit arbejde handlet om par, der ønsker sig et barn.',
        p: 'Barnløshed er kernen i Haroons praksis. De fleste i hans klinik er par, der har prøvet at blive gravide. Han er registreret hos Pakistans National Council for Tibb og har arbejdet med mænd og kvinder med fertilitetsudfordringer i mere end tre årtier.',
        h2: 'Erfaring, du kan læne dig op ad',
        you: 'Formlen bag vores dråber kommer fra en, der har brugt hele sit arbejdsliv sammen med par i din situation.',
      },
      {
        tag: 'Mandlig fertilitet', img: 'clinic', alt: 'Haroon Ur Rashid ved sit skrivebord',
        h: 'Fertilitet handler om begge partnere, og mandens side bliver ofte overset.',
        p: 'Haroon ser altid på begge partnere, og hos mænd fokuserer han på sædkvalitet, hormonbalance, vitalitet og de vaner, der påvirker dem: søvn, stress, kost, alkohol og rygning.',
        h2: 'Begge partnere tæller',
        you: 'Hvis I prøver at få børn, så start med jer begge. Dråberne er lavet med mænds behov for øje.',
      },
      {
        tag: 'Hans tilgang', img: 'himalaya', alt: 'Himalaya-bjergene, hvor shilajit dannes',
        h: 'Fertilitet bygges i den daglige rutine, ikke på én dag.',
        p: 'Haroon arbejder med hele dagen: hvad du spiser, hvordan du sover, hvordan du bevæger dig, og hvordan du håndterer stress. I Unani, den tradition han er uddannet i, har shilajit i århundreder været brugt til at støtte mænds vitalitet og fertilitet.',
        h2: 'En rutine, du kan holde fast i',
        you: 'Tre dråber hver morgen er en vane, der er nem at holde, måned efter måned.',
      },
      {
        tag: 'Shilajitten', img: 'skardu', alt: 'Skardu-dalen i Gilgit-Baltistan',
        h: 'Shilajit fra Skardu er hjertet i formlen.',
        p: 'Hjertet i dråberne er shilajit fra Skardu, høstet med hånden over 5.000 m og naturligt rig på fulvinsyre og mineraler. Vores resin måler 83,1 % fulvinsyre, og hver portion dråber indeholder 250 mg.',
        h2: 'Ægte shilajit i hver portion',
        you: '250 mg renset shilajit fra Skardu i hver 3 til 4 dråber, med mængden trykt på etiketten.',
      },
      {
        tag: 'Zink og selen', img: 'stage', alt: 'Shilajit Dråber-flaske med hyldebær',
        h: 'Zink og selen, de to mineraler, fertilitet afhænger af.',
        p: 'Begge er med i formlen. Zink bidrager til normal fertilitet og reproduktion og til normale testosteronniveauer i blodet. Selen bidrager til normal sædproduktion. Hver portion giver dig 20 % af dit daglige behov for zink og 36 % af dit daglige behov for selen.',
        h2: 'Mineraler med en klar opgave',
        you: 'To mineraler med en anerkendt rolle for fertiliteten, i hver portion.',
      },
      {
        tag: 'Vitalitet og maven', img: 'dissolve', alt: 'Shilajit-resin, der opløses i vand',
        h: 'Energi, lyst og en rolig mave hører sammen.',
        p: 'L-citrullin og Panax ginseng er valgt for vitalitet og lyst. Sort kommen og søgræs har længe været brugt for en god fordøjelse, for efter Haroons erfaring er en krop, der har det godt indeni, udgangspunktet for alt andet. Det hele kommer i en let væske med hyldebærsmag.',
        h2: 'Seks partnere til shilajitten',
        you: 'L-citrullin, Panax ginseng, zink, selen, sort kommen og søgræs, hver med sin mængde på etiketten.',
      },
      {
        tag: 'Testet og betroet', img: 'lab', alt: 'Eksempel på laboratorierapport for et parti shilajit',
        h: 'Testet, før det når frem til dig.',
        p: 'Hvert parti testes af et uafhængigt laboratorium, også for tungmetaller, og produktionen følger GMP-, ISO 22000- og ISO 9001-certificerede processer. Den standard var et af Haroons krav for at sætte sit navn på dråberne.',
        h2: 'Trygt at gøre til en del af din dag',
        you: 'Laboratorierapporten for dit parti er et klik væk.',
      },
    ],
    ownTag: 'Hans egen rutine',
    ownH: 'De dråber, jeg tager hver morgen.',
    quote: '“Jeg tager tre dråber i varmt vand hver morgen før morgenmaden. Vitalitet og en sund mave er de to ting, jeg passer mest på i min egen rutine, og dråberne er en del af den rutine.”',
    stats: [['30 ml', 'Ravfarvet glas'], ['3 dråber', 'Om dagen'], ['Lab', 'Hvert parti testet']],
    ticks: ['60 dages pengene tilbage', `Gratis levering over ${FREE_SHIP} kr`, 'Opsig abonnementet når som helst'],
    note: 'Kosttilskud. Bør ikke erstatte en varieret og balanceret kost og en sund livsstil. Den anbefalede daglige dosis må ikke overskrides. Opbevares utilgængeligt for børn. Er du gravid, ammer, tager medicin eller er i behandling, så spørg din læge før brug.',
    barAria: 'Køb Shilajit Dråber',
    barName: 'Shilajit Dråber',
    barSave: `spar ${OFF} %`,
    barFirst: 'på første abonnement',
    buy: 'Køb nu',
    portraitAlt: 'Haroon Ur Rashid i hvid behandlerkittel',
    packAlt: 'Shilajit Dråber, hyldebærsmag, 30 ml',
  },
};

const tx = (lang) => T[lang] || T.en;

export const meta = (lang) => buildMeta({
  lang,
  path: PATH,
  title: tx(lang).metaTitle,
  description: tx(lang).metaDesc,
  image: IMG.clinic,
});

export default async function HaroonView({ lang }) {
  const t = tx(lang);
  let drops = null;
  try { drops = await getProduct(DROPS, lang); } catch { drops = null; }
  const price = drops?.amount != null ? formatMoney(drops.amount, drops.currency || 'DKK') : null;

  return (
    <div className="exh">
      <section className="exh-hero">
        <div className="exh-hero-in">
          <div className="exh-hero-tx">
            <p className="exh-eyebrow">{t.eyebrow}</p>
            <h1>{t.h1}</h1>
            <p className="exh-lead">{t.lead}</p>
            <LLink href={`/products/${DROPS}/`} className="exh-cta">{t.cta}</LLink>
            <ul className="exh-chips">
              {t.chips.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div className="exh-hero-img"><img src="/images/experts/haroon/coat.webp" alt={t.portraitAlt} width="858" height="1400" fetchPriority="high" /></div>
        </div>
      </section>

      <section className="exh-intro">
        <p className="exh-kicker">{t.kicker}</p>
        <p className="exh-statement">{t.statement}</p>
      </section>

      {t.reasons.map((r, i) => (
        <section key={r.tag} className={`exh-reason${i % 2 ? ' alt' : ''}`}>
          <div className="exh-r-in">
            <p className="exh-num"><span>{String(i + 1).padStart(2, '0')}</span>{r.tag}</p>
            <h2>{r.h}</h2>
            <figure className={`exh-fig exh-fig--${r.img}`}><img src={IMG[r.img]} alt={r.alt} loading="lazy" decoding="async" /></figure>
            <p className="exh-body">{r.p}</p>
            <hr />
            <h3>{r.h2}</h3>
            <div className="exh-you"><span>{t.forYou}</span><p>{r.you}</p></div>
          </div>
        </section>
      ))}

      <section className="exh-own">
        <div className="exh-own-in">
          <p className="exh-num light">{t.ownTag}</p>
          <h2>{t.ownH}</h2>
          <div className="exh-own-grid">
            <img src="/images/pdp/drops/pack-front.webp" alt={t.packAlt} width="219" height="640" loading="lazy" />
            <div>
              <blockquote>{t.quote}</blockquote>
              <p className="exh-own-by">Haroon Ur Rashid</p>
              <ul className="exh-stats">
                {t.stats.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}
              </ul>
              <LLink href={`/products/${DROPS}/`} className="exh-cta light">{t.cta}</LLink>
              <p className="exh-ticks">{t.ticks.map((k) => <span key={k}>{k}</span>)}</p>
            </div>
          </div>
        </div>
      </section>

      <p className="exh-note">{t.note}</p>

      <div className="exh-bar" role="region" aria-label={t.barAria}>
        <img src="/images/pdp/drops/pack-front.webp" alt="" width="44" height="64" />
        <div className="exh-bar-tx">
          <strong>{t.barName}</strong>
          <span>{price ? `${price} · ` : ''}<em>{t.barSave}</em> {t.barFirst}</span>
        </div>
        <LLink href={`/products/${DROPS}/`} className="exh-bar-btn">{t.buy}</LLink>
      </div>
    </div>
  );
}
