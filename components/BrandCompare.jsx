'use client';
// Home "Himalayan Drop vs. the market": one head-to-head about the brand, not a product.
// Market column is based on independent tests and buying guides (ConsumerLab, a 2025 thallium
// study, quality guides): labels often omit fulvic acid %, origin is vague, heavy-metal and
// batch reports are not always shared. It names no brand.
import { useLang } from './LangProvider';
import { Icon } from './Icons';
import { Check, Dash, MarketJar, Ridge } from './Comparison';

const T = {
  en: {
    eyebrow: 'Choose with confidence', h: 'Himalayan Drop', hg: 'vs. the market.', p: 'How we make shilajit, compared with what you often find elsewhere.',
    market: 'Typical shilajit brands', elsewhere: 'Elsewhere', ours: 'Our standard', vs: 'VS', aria: 'Himalayan Drop compared with typical shilajit brands',
    note: 'The market column reflects common findings from independent tests and buying guides, not any specific brand.',
    rows: [
      ['Formulation', 'Formulated with Ayurvedic and homoeopathic practitioners', 'Who formulated it is rarely stated'],
      ['Origin', 'Named region and altitude: Skardu, Pakistan, above 5,000 m', 'Often just “Himalayan”, with no region or altitude'],
      ['Fulvic acid', 'Fulvic acid percentage stated for each product', 'Percentage often missing from the label'],
      ['Purification', 'Mineral water, filtered several times, in the traditional way', 'Method rarely explained'],
      ['Drying', 'Sun-dried slowly, for up to 60 days', 'Often dried quickly with heat'],
      ['Testing', 'Double heavy-metal testing by independent labs', 'Heavy-metal results not always shared'],
      ['Transparency', 'Lab reports on our lab results page', 'No report unless you ask'],
    ],
  },
  da: {
    eyebrow: 'Vælg med ro i maven', h: 'Himalayan Drop', hg: 'mod markedet.', p: 'Hvordan vi laver shilajit, sammenlignet med det, du ofte finder andre steder.',
    market: 'Typiske shilajit-mærker', elsewhere: 'Andre steder', ours: 'Vores standard', vs: 'MOD', aria: 'Himalayan Drop sammenlignet med typiske shilajit-mærker',
    note: 'Kolonnen for markedet afspejler almindelige fund fra uafhængige tests og købsguider, ikke et bestemt brand.',
    rows: [
      ['Formulering', 'Formuleret sammen med ayurvediske og homøopatiske behandlere', 'Det oplyses sjældent, hvem der har formuleret det'],
      ['Oprindelse', 'Navngivet område og højde: Skardu, Pakistan, over 5.000 m', 'Ofte blot “Himalaya”, uden område eller højde'],
      ['Fulvinsyre', 'Fulvinsyreprocent oplyst for hvert produkt', 'Procenten mangler ofte på etiketten'],
      ['Rensning', 'Mineralvand, filtreret flere gange, på den traditionelle måde', 'Metoden forklares sjældent'],
      ['Tørring', 'Soltørret langsomt, i op til 60 dage', 'Ofte tørret hurtigt med varme'],
      ['Test', 'Dobbelt tungmetaltest hos uafhængige laboratorier', 'Tungmetalresultater deles ikke altid'],
      ['Gennemsigtighed', 'Laboratorierapporter på vores side med laboratorieresultater', 'Ingen rapport, medmindre du spørger'],
    ],
  },
};
const ICONS = ['leaf', 'pin', 'crystal', 'filter', 'sun', 'flask', 'box'];

export default function BrandCompare() {
  const lang = useLang();
  const t = T[lang] || T.en;
  return (
    <section id="compare" className="section cmp-section" aria-labelledby="bc-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 id="bc-title">{t.h} <em className="gold-text">{t.hg}</em></h2>
          <p>{t.p}</p>
        </div>
        <div className="hh-panel">
          <Ridge />
          <div className="hh-heads">
            <div className="hh-h hh-l">
              <MarketJar />
              <strong>{t.market}</strong>
              <small>{t.elsewhere}</small>
            </div>
            <span className="hh-vs" aria-hidden="true">{t.vs}</span>
            <div className="hh-h hh-r">
              <img loading="lazy" decoding="async" src="/images/bundles/jars-complete-collection.webp" alt="" className="hh-product" />
              <strong>Himalayan Drop</strong>
              <small>{t.ours}</small>
            </div>
          </div>
          <div className="hh-rows" role="table" aria-label={t.aria}>
            {t.rows.map(([label, ours, market], i) => (
              <div className="hh-row" role="row" key={label}>
                <div className="hh-mid" role="rowheader">
                  <span className="hh-ic"><Icon name={ICONS[i]} size={22} /></span>
                  <b>{label}</b>
                </div>
                <div className="hh-th" role="cell"><span>{market}</span><Dash /></div>
                <div className="hh-us" role="cell"><Check /><span>{ours}</span></div>
              </div>
            ))}
          </div>
        </div>
        <p className="cmp-note">{t.note}</p>
      </div>
    </section>
  );
}
