// About page, modelled on a brand "about us" layout: three pillars, the team, the name, approach,
// quality, trusted-by videos, bundles and newsletter. English and Danish; other languages fall back to English.
import AboutTeam from '@/components/AboutTeam';
import AboutReels from '@/components/AboutReels';
import HomeBundlesMD from '@/components/HomeBundlesMD';
import Newsletter from '@/components/Newsletter';
import { getDemoBundles } from '@/lib/bundles';
import { getProduct, isShopifyConnected } from '@/lib/shopify';
import { pageMeta } from '@/lib/seo';

export const meta = (lang) => pageMeta('about', lang, '/about/');

const TOP3 = ['bundle-summit-set', 'bundle-daily-ritual', 'bundle-ritual-duo'];
async function getTop3(lang) {
  const demo = TOP3.map((h) => getDemoBundles(lang).find((b) => b.handle === h)).filter(Boolean)
    .map((b) => ({ ...b, jars: `/images/bundles/jars-${b.handle.replace('bundle-', '')}.webp` }));
  if (!isShopifyConnected) return demo;
  return Promise.all(demo.map(async (b) => {
    try {
      const p = await getProduct(b.handle, lang);
      return p ? { ...b, amount: p.amount ?? b.amount, currency: p.currency, variantId: p.variantId, available: p.available } : b;
    } catch { return b; }
  }));
}

const T = {
  en: {
    pillars: ['Inspired by Ayurveda', 'Driven by Nature', 'Driven by a Passion for Life'],
    hero: ['Himalayan Drop brings together ', 'Himalayan tradition', ' and ', 'Danish care', ', with independent testing behind every batch.'],
    mindsEyebrow: 'Driven by experience', mindsH: 'Meet the brilliant minds behind Himalayan Drop', mindsSub: 'A collaboration between traditional herbal knowledge, nutrition and the people who work on the mountain.',
    caps: ['Inspired by the mountains and the origins of shilajit.', 'A small part of nature, brought into your daily routine.'],
    nameH: 'The story behind our name', name: ['Shilajit is a natural resin-like substance found in mountain regions. It has a long history in Ayurveda, a traditional system of wellness from South Asia.', 'Himalayan Drop brings this heritage together with careful sourcing and independent testing, for a simple daily ritual.'],
    apEyebrow: 'Our approach', apH: 'Rooted in tradition. Guided by care.', ap: 'Inspired by the long history of shilajit in South Asian traditions, we bring together careful sourcing and independent testing. From the mountains to your daily ritual, every detail matters.',
    apAlt: 'A scientist pipetting a shilajit sample in a laboratory',
    qAlt: ['Shilajit resin on mountain rock', 'A sample vial being filled with a dropper'],
    qEyebrow: 'Our commitment to quality', qH: 'Carefully sourced. Independently tested.', q: 'We believe quality starts at the source. Our shilajit is carefully selected and independently tested, so you can explore the details behind every batch.',
    trustH: 'Trusted by nutrition experts, athletes and more',
  },
  da: {
    pillars: ['Inspireret af ayurveda', 'Drevet af naturen', 'Drevet af en passion for livet'],
    hero: ['Himalayan Drop forener ', 'Himalayas traditioner', ' med ', 'dansk omhu', ', med uafhængige test bag hvert parti.'],
    mindsEyebrow: 'Drevet af erfaring', mindsH: 'Mød de skarpe hjerner bag Himalayan Drop', mindsSub: 'Et samarbejde mellem traditionel urteviden, ernæring og de mennesker, der arbejder på bjerget.',
    caps: ['Inspireret af bjergene og shilajits oprindelse.', 'En lille del af naturen, bragt ind i din daglige rutine.'],
    nameH: 'Historien bag vores navn', name: ['Shilajit er et naturligt, harpikslignende stof, der findes i bjergområder. Det har en lang historie i ayurveda, et traditionelt sundhedssystem fra Sydasien.', 'Himalayan Drop forener denne arv med omhyggeligt indkøb og uafhængige test, til et enkelt dagligt ritual.'],
    apEyebrow: 'Vores tilgang', apH: 'Rodfæstet i traditionen. Båret af omhu.', ap: 'Inspireret af shilajits lange historie i sydasiatiske traditioner forener vi omhyggeligt indkøb og uafhængige test. Fra bjergene til dit daglige ritual tæller hver detalje.',
    apAlt: 'En forsker pipetterer en shilajit-prøve i et laboratorium',
    qAlt: ['Shilajit-resin på bjergklippe', 'Et prøveglas fyldes med en pipette'],
    qEyebrow: 'Vores løfte om kvalitet', qH: 'Omhyggeligt udvalgt. Uafhængigt testet.', q: 'Vi mener, at kvalitet starter ved kilden. Vores shilajit er nøje udvalgt og uafhængigt testet, så du kan se detaljerne bag hvert parti.',
    trustH: 'Betroet af ernæringseksperter, atleter og flere',
  },
};

const PILLARS = ['/images/about/ayurveda.webp', '/images/about/nature.webp', '/images/about/passion.webp'];

export default async function AboutView({ lang }) {
  const top3 = await getTop3(lang);
  const t = T[lang] || T.en;
  return (
    <div className="ab">
      <section className="ab-hero">
        <h1>{t.hero[0]}<em>{t.hero[1]}</em>{t.hero[2]}<em>{t.hero[3]}</em>{t.hero[4]}</h1>
        <div className="ab-pillars">
          {PILLARS.map((src, i) => <img key={src} src={src} alt={t.pillars[i]} width="1100" height="733" loading="eager" />)}
        </div>
      </section>

      <section className="ab-sec ab-minds">
        <p className="ab-eyebrow">{t.mindsEyebrow}</p>
        <h2>{t.mindsH}</h2>
        <p className="ab-sub">{t.mindsSub}</p>
        <AboutTeam />
      </section>

      <section className="ab-name">
        <div className="ab-word" aria-label="Himalayan Drop">
          <div><span>HIMALAYAN</span><i aria-hidden="true" /></div>
          <div><span>DROP</span><i aria-hidden="true" /></div>
        </div>
        <div className="ab-caps">
          <p>{t.caps[0]}</p>
          <p>{t.caps[1]}</p>
        </div>
        <div className="ab-story">
          <h2>{t.nameH}</h2>
          <p>{t.name[0]}</p>
          <p>{t.name[1]}</p>
        </div>
      </section>

      <section className="ab-split">
        <div className="ab-copy">
          <p className="ab-eyebrow">{t.apEyebrow}</p>
          <h2>{t.apH}</h2>
          <p>{t.ap}</p>
        </div>
        <img className="ab-photo" src="/images/about/approach.webp" alt={t.apAlt} width="850" height="674" loading="lazy" />
      </section>

      <section className="ab-split flip">
        <div className="ab-stack">
          <img className="a" src="/images/about/quality-1.webp" alt={t.qAlt[0]} width="463" height="730" loading="lazy" />
          <img className="b" src="/images/about/quality-2.webp" alt={t.qAlt[1]} width="369" height="367" loading="lazy" />
        </div>
        <div className="ab-copy">
          <p className="ab-eyebrow">{t.qEyebrow}</p>
          <h2>{t.qH}</h2>
          <p>{t.q}</p>
        </div>
      </section>

      <section className="ab-sec ab-join">
        <Newsletter />
      </section>

      <section className="ab-sec ab-trust">
        <h2>{t.trustH}</h2>
        <AboutReels />
      </section>

      <HomeBundlesMD bundles={top3} />
    </div>
  );
}
