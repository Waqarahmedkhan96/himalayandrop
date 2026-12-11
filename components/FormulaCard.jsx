'use client';
// Product page: the formula as a tabbed card (IM8-style).
// "Full formula" shows every ingredient with its amount; each ingredient tab explains what it is,
// how much is in one serving and links to its own article. Texts describe the ingredient only:
// the effect wording for zinc and selenium is the EU-authorised claim; nothing else claims an effect.
import { useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { Arrow } from './Arrow';
import { INGREDIENT_PHOTO } from '@/lib/ingredient-photos';
import { FORMULA_KEYS } from '@/lib/labdata';

const T = {
  en: {
    full: 'Full formula',
    intro: {
      resin: 'One ingredient and nothing else: pure shilajit resin, harvested above 5,000 m near Skardu, purified with spring water and slowly sun-dried. Every batch is tested by an independent laboratory before it is packed.',
      formula: 'Shilajit from Skardu, combined with six carefully dosed ingredients. Every amount below is what you get in one serving, exactly as it is printed on the label.',
    },
    more: (n) => `Read the full ${n} analysis`,
    perServing: 'per serving',
    why: 'Why it’s here',
    benefit: {
      shilajit: 'Naturally rich in fulvic acid and trace minerals.',
      citrulline: 'An amino acid widely used in sports nutrition.',
      zinc: 'Contributes to the normal function of the immune system.',
      selenium: 'Contributes to the protection of cells from oxidative stress.',
      blackseed: 'A seed valued in traditional herbal practice for over 2,000 years.',
      seamoss: 'A North Atlantic red seaweed with a long culinary tradition.',
      ginseng: 'Standardised to 5 % ginsenosides, the root’s key compounds.',
    },
    names: { shilajit: 'Shilajit', fulvic: 'Fulvic acid', citrulline: 'L-citrulline', zinc: 'Zinc', selenium: 'Selenium', blackseed: 'Black seed', seamoss: 'Sea moss', ginseng: 'Panax ginseng' },
    text: {
      shilajit: 'Shilajit is a dark, mineral-rich resin that slowly seeps from high mountain rock in the Himalayas. Ours is harvested above 5,000 m near Skardu, purified with spring water and sun-dried for up to 60 days. It has been part of Ayurvedic daily rituals for centuries. One serving contains {dose}, and every batch is tested for fulvic acid and heavy metals.',
      citrulline: 'L-citrulline is an amino acid found naturally in watermelon, where it was first discovered. It is one of the most studied amino acids in sports nutrition research. This formula contains {dose} in every serving.',
      zinc: 'Zinc is an essential mineral the body cannot store, so it has to come from food every day. Zinc contributes to normal cognitive function, to the maintenance of normal hair, nails and skin, and to the normal function of the immune system. One serving contains {dose}.',
      selenium: 'Selenium is a trace mineral found in Brazil nuts, fish and grains. Selenium contributes to the maintenance of normal hair and nails, to the normal function of the immune system and to the protection of cells from oxidative stress. One serving contains {dose}.',
      blackseed: 'Black seed (Nigella sativa) is a small seed that has been used in kitchens and traditional herbal practice across the Middle East and South Asia for more than 2,000 years. This formula contains {dose} in every serving.',
      seamoss: 'Sea moss (Chondrus crispus) is a red seaweed from the cold waters of the North Atlantic, long used in Irish and Caribbean kitchens. This formula contains {dose} in every serving.',
      ginseng: 'Panax ginseng root has been valued in East Asian herbal traditions for centuries. We use an extract standardised to 5 % ginsenosides, the compounds most often measured in research, at {dose} in every serving.',
    },
  },
  da: {
    full: 'Hele formlen',
    intro: {
      resin: 'Én ingrediens og intet andet: ren shilajit resin, høstet over 5.000 m ved Skardu, renset med kildevand og langsomt soltørret. Hver batch testes af et uafhængigt laboratorium, før den pakkes.',
      formula: 'Shilajit fra Skardu kombineret med seks omhyggeligt doserede ingredienser. Hver mængde herunder er det, du får i én portion, præcis som det står på etiketten.',
    },
    more: (n) => `Læs hele analysen af ${n.toLowerCase()}`,
    perServing: 'pr. portion',
    why: 'Derfor er den med',
    benefit: {
      shilajit: 'Naturligt rig på fulvinsyre og sporstoffer.',
      citrulline: 'En aminosyre, der er meget brugt i sportsernæring.',
      zinc: 'Bidrager til immunsystemets normale funktion.',
      selenium: 'Bidrager til at beskytte cellerne mod oxidativ stress.',
      blackseed: 'Et frø, der er værdsat i traditionel urtepraksis i over 2.000 år.',
      seamoss: 'En nordatlantisk rødalge med en lang tradition i køkkenet.',
      ginseng: 'Standardiseret til 5 % ginsenosider, rodens vigtigste stoffer.',
    },
    names: { shilajit: 'Shilajit', fulvic: 'Fulvinsyre', citrulline: 'L-citrullin', zinc: 'Zink', selenium: 'Selen', blackseed: 'Sortkommen', seamoss: 'Sea moss', ginseng: 'Panax ginseng' },
    text: {
      shilajit: 'Shilajit er en mørk, mineralrig resin, der langsomt siver ud af høje bjergklipper i Himalaya. Vores høstes over 5.000 m ved Skardu, renses med kildevand og soltørres i op til 60 dage. Den har været en del af ayurvediske daglige ritualer i århundreder. Én portion indeholder {dose}, og hver batch testes for fulvinsyre og tungmetaller.',
      citrulline: 'L-citrullin er en aminosyre, der findes naturligt i vandmelon, hvor den først blev opdaget. Den er en af de mest undersøgte aminosyrer inden for sportsernæring. Formlen indeholder {dose} i hver portion.',
      zinc: 'Zink er et essentielt mineral, som kroppen ikke kan lagre, så det skal komme fra kosten hver dag. Zink bidrager til normal kognitiv funktion, til at opretholde normalt hår, normale negle og normal hud og til immunsystemets normale funktion. Én portion indeholder {dose}.',
      selenium: 'Selen er et sporstof, der findes i paranødder, fisk og korn. Selen bidrager til at opretholde normalt hår og normale negle, til immunsystemets normale funktion og til at beskytte cellerne mod oxidativ stress. Én portion indeholder {dose}.',
      blackseed: 'Sortkommen (Nigella sativa) er et lille frø, der er brugt i køkkener og traditionel urtepraksis i Mellemøsten og Sydasien i mere end 2.000 år. Formlen indeholder {dose} i hver portion.',
      seamoss: 'Sea moss (Chondrus crispus) er en rødalge fra det kolde vand i Nordatlanten, længe brugt i irske og caribiske køkkener. Formlen indeholder {dose} i hver portion.',
      ginseng: 'Roden af Panax ginseng har været værdsat i østasiatiske urtetraditioner i århundreder. Vi bruger et ekstrakt standardiseret til 5 % ginsenosider, de stoffer der oftest måles i forskning, med {dose} i hver portion.',
    },
  },
};

const Photo = ({ k, size = 34 }) => (INGREDIENT_PHOTO[k]
  ? <img src={INGREDIENT_PHOTO[k]} alt="" width={size} height={size} loading="lazy" decoding="async" />
  : null);

export default function FormulaCard({ formula, kind }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const [tab, setTab] = useState('full');
  if (!formula?.rows?.length) return null;
  const single = formula.rows.length === 1;
  const keys = single ? ['shilajit'] : (FORMULA_KEYS[kind] || []).slice(0, formula.rows.length);
  // amount for each ingredient key, as printed on the label
  const dose = Object.fromEntries(keys.map((k, i) => [k, single ? null : formula.rows[i]?.[1]]));
  const tabs = ['full', ...keys];
  const cur = tab === 'full' ? null : tab;
  // Without an amount (pure resin) the sentence with the amount is left out.
  const fill = (s, d) => (d ? s.replace('{dose}', d) : s.replace(/\s?[^.]*\{dose\}[^.]*\./, '').trim());

  return (
    <div className="fcard">
      <div className="fcard-head">
        <span className="fcard-ico" aria-hidden="true"><img src="/images/icons3d/clipboard.webp" alt="" width="34" height="34" decoding="async" /></span>
        <h2>{formula.title}</h2>
        {formula.serving && <span className="fcard-serving">{formula.serving}</span>}
      </div>
      <div className="fcard-tabs" role="tablist" aria-label={formula.title}>
        {tabs.map((k) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
            {k !== 'full' && <Photo k={k} size={22} />}
            {k === 'full' ? t.full : t.names[k]}
          </button>
        ))}
      </div>
      <div className="fcard-body" role="tabpanel">
        {!cur ? (
          <>
            <p className="fcard-text">{single ? t.intro.resin : t.intro.formula}</p>
            <ul className="fcard-list">
              {formula.rows.map(([n, a], i) => (
                <li key={n}>
                  <button type="button" onClick={() => setTab(keys[i] || 'full')}>
                    <span className="fcard-ph"><Photo k={keys[i] || 'shilajit'} size={30} /></span>
                    <span className="fcard-n">{n}{t.benefit[keys[i]] && <small>{t.benefit[keys[i]]}</small>}</span>
                    <b><bdi>{a}</bdi></b>
                  </button>
                </li>
              ))}
            </ul>
            {formula.note && <p className="fcard-note">*{formula.note}</p>}
          </>
        ) : (
          <div className="fcard-ing">
            <div className="fcard-ing-top">
              <span className="fcard-big"><Photo k={cur} size={64} /></span>
              <div>
                <h3>{t.names[cur]}</h3>
                {dose[cur] && <span className="fcard-dose"><bdi>{dose[cur]}</bdi> {t.perServing}</span>}
              </div>
            </div>
            {t.benefit[cur] && <p className="fcard-why"><img src="/images/icons3d/gem-stone.webp" alt="" width="22" height="22" /><span><strong>{t.why}</strong>{t.benefit[cur]}</span></p>}
            <p className="fcard-text">{fill(t.text[cur], dose[cur])}</p>
            <Link href={`/ingredients/#${cur}`} className="fcard-more">{t.more(t.names[cur])} <Arrow size={14} /></Link>
          </div>
        )}
      </div>
    </div>
  );
}
