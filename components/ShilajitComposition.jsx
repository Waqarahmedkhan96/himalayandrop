'use client';
// "The Composition of Himalayan Shilajit": a dark specimen panel. Six parts of the resin
// sit on a ring around the resin itself; pick one on the ring or in the list and its
// figure shows in the centre and its note opens in the list. Icons are drawn here (SVG).
import { useState } from 'react';
import { useLang } from './LangProvider';
import { tr } from '@/lib/i18n';
import { useHandle } from './OriginContext';
import { isHimalayan, localizeOrigin } from '@/lib/origin';

const HEAD = {
  en: { title: 'The Composition of Himalayan Shilajit.', lead: 'Genuine resin is not one compound. Cut through it and you find six parts of the same mountain material, formed together over centuries. Tap a layer to see what it is.', cap: 'Illustration of one resin sample, not to scale.', core: 'Layers of the resin', foot: 'Fulvic acid measured by an independent laboratory with HPLC-UV. Heavy metals are tested for every batch and published by LOT number.' },
  da: { title: 'Sammensætningen af Himalaya-shilajit.', lead: 'Ægte resin er ikke ét stof. Skærer man igennem den, finder man seks dele af det samme bjergmateriale, dannet sammen over århundreder. Tryk på et lag for at se, hvad det er.', cap: 'Illustration af én resinprøve, ikke i skala.', core: 'Resinens lag', foot: 'Fulvosyre målt af et uafhængigt laboratorium med HPLC-UV. Tungmetaller testes for hvert parti og offentliggøres efter LOT-nummer.' },
};

// [figure, figure label, title, one line, note]
const PARTS = [
  { k: 'resin',
    en: ['5,000 m', 'harvest altitude', 'Authentic Himalayan resin', 'Harvested above 5,000 m. Sold as pure resin.', 'Shilajit forms over centuries as plant matter breaks down and gets pressed between layers of mountain rock. Ours is collected above 5,000 metres in the Himalayas, purified with the traditional Ayurvedic process and sold the way it comes out of the rock: as resin. No powder, no fillers. One ingredient on the label.'],
    da: ['5.000 m', 'høsthøjde', 'Ægte Himalaya-resin', 'Høstet over 5.000 m. Solgt som ren resin.', 'Shilajit dannes over århundreder, når plantemateriale nedbrydes og presses mellem lag af bjergsten. Vores samles over 5.000 meter i Himalaya, renses med den traditionelle ayurvediske proces og sælges, som den kommer ud af klippen: som resin. Intet pulver, ingen fyldstoffer. Én ingrediens på etiketten.'] },
  { k: 'minerals',
    en: ['85+', 'nutrients & minerals', 'Nutrients & ionic minerals', 'Formed in rock, so it carries the rock’s minerals.', 'Shilajit spends centuries between layers of mountain rock and picks up a wide range of naturally occurring trace minerals along the way, next to its organic compounds. Nothing is added or fortified. Rock can also carry heavy metals, so every batch is tested for lead, cadmium and mercury against EU limits, and the results are published by LOT number.'],
    da: ['85+', 'næringsstoffer & mineraler', 'Næringsstoffer & ioniske mineraler', 'Dannet i klippe, så den bærer klippens mineraler.', 'Shilajit ligger i århundreder mellem lag af bjergsten og optager undervejs en bred vifte af naturligt forekommende sporstoffer ved siden af sine organiske stoffer. Intet er tilsat eller beriget. Klippe kan også indeholde tungmetaller, så hvert parti testes for bly, cadmium og kviksølv efter EU-grænser, og resultaterne offentliggøres efter LOT-nummer.'] },
  { k: 'fulvic',
    en: ['83.1%', 'fulvic acid, lab measured', 'Fulvic acid', '83.1%, measured by an independent lab.', 'Fulvic acid is a group of small, water-soluble organic acids that form as plant matter breaks down over time. It is the compound shilajit is best known for, and the reason real resin dissolves in warm water. We don’t estimate it: the figure is measured by an independent lab with HPLC-UV.'],
    da: ['83,1 %', 'fulvosyre, målt i laboratorium', 'Fulvosyre', '83,1 %, målt af et uafhængigt laboratorium.', 'Fulvosyre er en gruppe små, vandopløselige organiske syrer, der dannes, når plantemateriale nedbrydes over tid. Det er det stof, shilajit er mest kendt for, og grunden til at ægte resin opløses i varmt vand. Vi gætter ikke: tallet er målt af et uafhængigt laboratorium med HPLC-UV.'] },
  { k: 'amino',
    en: ['18+', 'amino acids', 'Amino acids', 'Still there from the plants it formed from.', 'Shilajit starts out as plant matter, and part of that origin stays in the resin as a range of naturally occurring amino acids. They are present in small, natural amounts, so this isn’t a protein supplement. It is one more layer of the complex natural profile of real resin.'],
    da: ['18+', 'aminosyrer', 'Aminosyrer', 'Stadig til stede fra de planter, den er dannet af.', 'Shilajit begynder som plantemateriale, og en del af den oprindelse bliver i resinen som en række naturligt forekommende aminosyrer. De findes i små, naturlige mængder, så det er ikke et proteintilskud. Det er endnu et lag i ægte resins komplekse, naturlige profil.'] },
  { k: 'dbp',
    en: ['DBP · DCP', 'marker compounds', 'Dibenzo-alpha-pyrones', 'The fingerprint of real shilajit.', 'Dibenzo-alpha-pyrones (DBPs) and DBP-chromoproteins (DCPs) are compounds found naturally in shilajit. Researchers use them, together with fulvic acid, as marker compounds when they analyse genuine resin. They are part of why shilajit is studied as a complex natural material rather than a single ingredient.'],
    da: ['DBP · DCP', 'markørstoffer', 'Dibenzo-alfa-pyroner', 'Ægte shilajits fingeraftryk.', 'Dibenzo-alfa-pyroner (DBP) og DBP-kromoproteiner (DCP) er stoffer, der findes naturligt i shilajit. Forskere bruger dem sammen med fulvosyre som markørstoffer, når de analyserer ægte resin. De er en del af grunden til, at shilajit studeres som et komplekst naturligt materiale og ikke som én enkelt ingrediens.'] },
  { k: 'humic',
    en: ['Humic', 'acid complex', 'Humic acid complex', 'Fulvic acid’s bigger relative.', 'Humic acids are the larger, heavier molecules that form alongside fulvic acid as plant matter breaks down. Together they make up most of the resin’s organic matter. Humic acids are also a big part of why real shilajit is deep black, thick and sticky.'],
    da: ['Humus', 'syrekompleks', 'Humussyrekompleks', 'Fulvosyrens større slægtning.', 'Humussyrer er de større, tungere molekyler, der dannes sammen med fulvosyre, når plantemateriale nedbrydes. Sammen udgør de det meste af resinens organiske stof. Humussyrer er også en stor del af grunden til, at ægte shilajit er dybsort, tyk og klæbrig.'] },
];

// Line icons, drawn for this section (32 x 32, stroke only).
function PartIcon({ k }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  let d;
  switch (k) {
    case 'resin': d = (<>
      <path {...p} d="M3 27 12 11l4.5 7L20 13l9 14Z" />
      <path {...p} d="M10.5 13.6 12 11l2 3.2" />
      <path {...p} d="M20 21.2c-1.6 0-2.7-1.1-2.7-2.6 0-1.7 2.7-4.6 2.7-4.6s2.7 2.9 2.7 4.6c0 1.5-1.1 2.6-2.7 2.6Z" />
    </>); break;
    case 'minerals': d = (<>
      <path {...p} d="M9 27 6 15l4-6 4 6-2 12Z" />
      <path {...p} d="M14 15 18 5l5 9-3 13h-8" />
      <path {...p} d="M23 14l4 3-2 10h-5" />
      <path {...p} d="M10 9v18M18 5l2 22" />
    </>); break;
    case 'fulvic': d = (<>
      <path {...p} d="m16 4 7 4v8l-7 4-7-4V8Z" />
      <circle {...p} cx="16" cy="12" r="2.2" />
      <path {...p} d="M5 24c2.2-2 4.3-2 6.5 0s4.3 2 6.5 0 4.3-2 6.5 0M8 28.5c2-1.6 4-1.6 6 0s4 1.6 6 0" />
    </>); break;
    case 'amino': d = (<>
      <circle {...p} cx="6" cy="22" r="2.6" /><circle {...p} cx="13" cy="12" r="2.6" />
      <circle {...p} cx="20" cy="20" r="2.6" /><circle {...p} cx="27" cy="9" r="2.6" />
      <path {...p} d="m7.6 19.8 3.8-5.6M14.8 14l3.4 3.8M21.4 17.8l4.1-6.6" />
      <path {...p} d="M13 9.4V5.5M20 22.6v4" />
    </>); break;
    case 'dbp': d = (<>
      <path {...p} d="m9 6 6 3.5v7L9 20l-6-3.5v-7Z" />
      <path {...p} d="m21 13 6 3.5v7L21 27l-6-3.5v-7Z" />
      <path {...p} d="M15 9.5 21 13M15 16.5v7" />
      <path {...p} d="M25 6.5c1.6.4 2.6 1.6 2.6 3.2" />
    </>); break;
    default: d = (<>
      <circle {...p} cx="16" cy="16" r="3" />
      <circle {...p} cx="6" cy="8" r="2" /><circle {...p} cx="26" cy="7" r="2" />
      <circle {...p} cx="7" cy="25" r="2" /><circle {...p} cx="26" cy="25" r="2" /><circle {...p} cx="16" cy="4.5" r="1.6" />
      <path {...p} d="m7.6 9.4 6.1 4.6M24.4 8.4l-6.1 5.4M8.6 23.8l5.2-5.6M24.4 23.8l-6-5.6M16 6.1V13" />
    </>);
  }
  return <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">{d}</svg>;
}

// Relative band heights in the core (illustration only).
const WEIGHT = { resin: 1.35, minerals: 1, fulvic: 1.3, amino: 0.8, dbp: 0.85, humic: 1.15 };

export default function ShilajitComposition() {
  const lang = useLang();
  const head = tr(HEAD, lang);
  const [cur, setCur] = useState(2);
  const himalayan = isHimalayan(useHandle());
  // Each resin shows its own figures: the Himalayan Gold Edition gets its 3,500 m and 71.3 % (lib/origin.js).
  const parts = PARTS.map((x) => ({ k: x.k, t: himalayan ? localizeOrigin(tr(x, lang), lang) : tr(x, lang) }));
  const act = parts[cur];
  return (
    <section className="section cx-section" aria-labelledby="cx-title">
      <div className="cx-wrap">
        <div className="cx-copy">
          <h2 id="cx-title">{head.title}</h2>
          <p className="cx-lead">{head.lead}</p>
          <div className="cx-detail" key={act.k} aria-live="polite">
            <p className="cx-fig">{act.t[0]}<span>{act.t[1]}</span></p>
            <h3>{act.t[2]}</h3>
            <p className="cx-one">{act.t[3]}</p>
            <p className="cx-body">{act.t[4]}</p>
          </div>
        </div>
        <figure className="cx-figure">
          <div className="cx-core" role="group" aria-label={head.core}>
            {parts.map(({ k, t }, i) => (
              <button key={k} type="button" className={`cx-layer cx-${k}${i === cur ? ' is-on' : ''}`} style={{ flexGrow: WEIGHT[k] }}
                aria-pressed={i === cur} onClick={() => setCur(i)}>
                <span className="cx-band" aria-hidden="true" />
                <span className="cx-lead-line" aria-hidden="true" />
                <span className="cx-label">
                  <span className="cx-ico"><PartIcon k={k} /></span>
                  <span className="cx-name">{t[2]}{k !== 'humic' && <small>{t[0]}</small>}</span>
                </span>
              </button>
            ))}
          </div>
          <figcaption>{head.cap}</figcaption>
        </figure>
      </div>
    </section>
  );
}
