// Expert page: why Haroon Ur Rashid works with Himalayan Drop, in seven reasons, with his own
// morning routine and a buy bar for Shilajit Drops. English copy; other languages fall back to it,
// like the About page it is linked from.
//
// WORDING RULES (EU 1924/2006): Haroon's fertility work is described as his practice, never as
// something the product does. No sentence may say or suggest that shilajit or the drops help
// fertility, hormones, digestion or energy. His own use is described as part of his routine.
import LLink from '@/components/LLink';
import { getProduct, formatMoney } from '@/lib/shopify';
import { buildMeta } from '@/lib/seo';
import { OFFERS, FREE_SHIP } from '@/lib/subscription';

const PATH = '/about/haroon-ur-rashid/';
const DROPS = 'shilajit-drops';
const OFF = OFFERS[DROPS].firstPct;

export const meta = (lang) => buildMeta({
  lang,
  path: PATH,
  title: 'Haroon Ur Rashid: 7 reasons he works with Himalayan Drop',
  description: 'Unani medicine practitioner Haroon Ur Rashid on why he joined Himalayan Drop’s research and formulation team, and the shilajit drops in his own morning routine.',
  image: '/images/experts/haroon/clinic.webp',
});

const REASONS = [
  {
    tag: 'His practice',
    h: 'For more than 30 years, my work has been with couples who want a family.',
    img: ['/images/experts/haroon/consultation.webp', 'Haroon Ur Rashid in a consultation with a patient'],
    p: 'Haroon is a Unani medicine practitioner registered with Pakistan’s National Council for Tibb. Most of the people who come to his clinic are men and women with fertility concerns, and his work also covers sexual health, men’s hormonal health and digestive health. He looks at the whole day: food, sleep, movement, stress and the small habits that are repeated every morning.',
    h2: 'Why our audiences meet',
    you: 'Himalayan Drop is made for adults who want a simple, steady daily routine. That is the same person Haroon sees in his clinic every week, so his experience shapes how we talk to you.',
  },
  {
    tag: 'Unani tradition',
    h: 'Shilajit has a long place in the tradition I trained in.',
    img: ['/images/authentic/himalaya.webp', 'Himalayan mountains where shilajit forms'],
    p: 'Unani is the Greco-Arabic tradition of medicine, and shilajit has been part of it, and of Ayurveda, for centuries. Haroon brings that knowledge to our team: how the resin has been used, why practitioners chose it and how it was prepared and combined with other ingredients.',
    h2: 'Tradition, told honestly',
    you: 'We describe traditional use as tradition. We never present it as a medical promise, because a food supplement is not a medicine.',
  },
  {
    tag: 'Origin',
    h: 'Where the resin comes from is the first thing I ask.',
    img: ['/images/authentic/skardu.webp', 'Skardu valley in Gilgit-Baltistan'],
    p: 'The resin in our drops is harvested above 5,000 m in Skardu, Gilgit-Baltistan, and collected by hand. Haroon has known this region and its resin all his working life. A clear origin, from one region and one team, was one of his conditions for joining.',
    h2: 'One source you can trace',
    you: 'Every batch starts in the same high valleys and moves through one team from the mountain to the jar.',
  },
  {
    tag: 'Purification',
    h: 'Raw resin is not ready to use. Careful purification is.',
    img: ['/images/authentic/filter.webp', 'Shilajit resin being purified and filtered'],
    p: 'Raw shilajit carries rock, sand and plant matter. Our resin is dissolved, filtered and slowly dried at low heat, the traditional way, before it goes into any product. Haroon reviews the preparation notes so the process stays close to how the resin has always been prepared.',
    h2: 'Prepared the slow way',
    you: 'Slow, low-heat preparation, checked by someone who has worked with shilajit for decades.',
  },
  {
    tag: 'Independent testing',
    h: 'I only recommend what an independent lab has checked.',
    img: ['/images/certs/lab-report-sample.webp', 'Sample laboratory report for a batch of shilajit'],
    p: 'Every batch is tested by an independent laboratory. Heavy metals are tested and published by LOT number, and the fulvic acid content of our Skardu resin is measured at 83.1%. Production follows GMP, ISO 22000 and ISO 9001 certified processes.',
    h2: 'Numbers you can check',
    you: 'The report for your batch is one click away, so you never have to take our word for it.',
  },
  {
    tag: 'Formulation',
    h: 'A short label, with every amount on it.',
    img: ['/images/pdp/drops/stage.webp', 'Shilajit Drops bottle with elderberries'],
    p: 'As part of our research and formulation team, Haroon helped choose what goes into Shilajit Drops: purified shilajit with L-citrulline, Panax ginseng, zinc, selenium, black seed and sea moss, in an elderberry-flavoured liquid. Each of these has a long history of use, and every amount is printed on the label.',
    h2: 'Nothing hidden',
    you: 'Three drops a day, in water or tea. You know exactly what is in each serving.',
  },
  {
    tag: 'Honest words',
    h: 'No promises the evidence does not support.',
    img: ['/images/experts/haroon/clinic.webp', 'Haroon Ur Rashid at his desk'],
    p: 'Haroon helps us describe ingredients the way they have been understood, and no further. Under EU rules, shilajit has no authorised health claim, so we do not make one. That restraint is part of why he chose to put his name to Himalayan Drop.',
    h2: 'Clear, careful language',
    you: 'If something about a product is not proven, we will not tell you it is.',
  },
];

export default async function HaroonView({ lang }) {
  let drops = null;
  try { drops = await getProduct(DROPS, lang); } catch { drops = null; }
  const price = drops?.amount != null ? formatMoney(drops.amount, drops.currency || 'DKK') : null;

  return (
    <div className="exh">
      <section className="exh-hero">
        <div className="exh-hero-in">
          <div className="exh-hero-tx">
            <p className="exh-eyebrow">Haroon Ur Rashid · Research and formulation team</p>
            <h1>7 reasons I work with Himalayan Drop as a Unani practitioner</h1>
            <p className="exh-lead">Haroon Ur Rashid is a Unani medicine practitioner with more than 30 years of experience supporting couples with fertility concerns.</p>
            <LLink href={`/products/${DROPS}/`} className="exh-cta">Explore Shilajit Drops</LLink>
            <ul className="exh-chips">
              <li>Registered with the National Council for Tibb</li>
              <li>30+ years in practice</li>
              <li>60-day money-back</li>
            </ul>
          </div>
          <div className="exh-hero-img"><img src="/images/experts/haroon/coat.webp" alt="Haroon Ur Rashid in a white practitioner’s coat" width="858" height="1400" fetchPriority="high" /></div>
        </div>
      </section>

      <section className="exh-intro">
        <p className="exh-kicker">Research and formulation team</p>
        <p className="exh-statement">Haroon Ur Rashid is a Unani medicine practitioner whose clinical work centres on fertility, sexual health and men’s health.</p>
      </section>

      {REASONS.map((r, i) => (
        <section key={r.tag} className={`exh-reason${i % 2 ? ' alt' : ''}`}>
          <div className="exh-r-in">
            <p className="exh-num"><span>{String(i + 1).padStart(2, '0')}</span>{r.tag}</p>
            <h2>{r.h}</h2>
            <figure className="exh-fig"><img src={r.img[0]} alt={r.img[1]} loading="lazy" decoding="async" /></figure>
            <p className="exh-body">{r.p}</p>
            <hr />
            <h3>{r.h2}</h3>
            <div className="exh-you"><span>And for you</span><p>{r.you}</p></div>
          </div>
        </section>
      ))}

      <section className="exh-own">
        <div className="exh-own-in">
          <p className="exh-num light">His own routine</p>
          <h2>The drops I take every morning.</h2>
          <div className="exh-own-grid">
            <img src="/images/pdp/drops/pack-front.webp" alt="Shilajit Drops, elderberry flavour, 30 ml" width="219" height="640" loading="lazy" />
            <div>
              <blockquote>“I take three drops in warm water every morning, before breakfast. Vitality and gut health are the two things I look after most in my own routine, and the drops are part of that routine.”</blockquote>
              <p className="exh-own-by">Haroon Ur Rashid</p>
              <ul className="exh-stats">
                <li><strong>30 ml</strong><span>Amber glass</span></li>
                <li><strong>3 drops</strong><span>A day</span></li>
                <li><strong>Lab</strong><span>Tested every batch</span></li>
              </ul>
              <LLink href={`/products/${DROPS}/`} className="exh-cta light">Explore Shilajit Drops</LLink>
              <p className="exh-ticks"><span>60-day money-back</span><span>Free delivery over {FREE_SHIP} kr</span><span>Cancel a subscription anytime</span></p>
            </div>
          </div>
        </div>
      </section>

      <p className="exh-note">Food supplement. Not a substitute for a varied, balanced diet and a healthy lifestyle. Haroon Ur Rashid describes his own routine; this is not medical advice, and shilajit has no authorised health claim in the EU. If you are pregnant, breastfeeding, taking medication or under medical care, ask your doctor before use.</p>

      <div className="exh-bar" role="region" aria-label="Buy Shilajit Drops">
        <img src="/images/pdp/drops/pack-front.webp" alt="" width="44" height="64" />
        <div className="exh-bar-tx">
          <strong>Shilajit Drops</strong>
          <span>{price ? `${price} · ` : ''}<em>save {OFF}%</em> on first subscription</span>
        </div>
        <LLink href={`/products/${DROPS}/`} className="exh-bar-btn">Buy now</LLink>
      </div>
    </div>
  );
}
