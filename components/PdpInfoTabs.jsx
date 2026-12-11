'use client';

// Product page: one card with three tabs (How to use, Caution, FAQs). Every answer is open,
// separated by thin lines, like a printed leaflet. Text follows the label; no health claims.
import { useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { Arrow } from './Arrow';
import { pdpText } from '@/lib/pdp';

const T = {
  en: {
    tabs: [['how', 'How to use', 'Your daily ritual'], ['caution', 'Caution', 'Read before use'], ['faq', 'FAQs', 'Good to know']],
    storage: 'How should I store it?',
    guide: 'See the full guide',
    caution: [
      ['Who is it for?', 'Adults only. Not suitable for children, or during pregnancy or breastfeeding.'],
      ['Taking medication?', 'If you take prescription medication or have a medical condition, ask your doctor or pharmacist before you start.'],
      ['How much per day?', 'Do not exceed the recommended daily dose. Food supplements should not be used as a substitute for a varied, balanced diet and a healthy lifestyle.'],
      ['Keep out of reach', 'Keep out of the reach of young children.'],
    ],
    label: 'As printed on the label',
    q: {
      take: 'How do I take it?', last: 'How long does one pack last?', age: 'Does age matter?', meds: 'Can I take it with medication?',
      cycle: 'Do I need to take breaks?', combine: 'Can I combine it with other supplements?', taste: 'What does it taste like?', tested: 'How is each batch tested?',
    },
    a: {
      age: 'It is made for adults of any age. It is not for children.',
      meds: 'If you take prescription medication, blood thinners or thyroid medication, or have a medical condition, ask your doctor or pharmacist first.',
      cycle: 'There is no fixed rule. Many people take it every day as part of their routine; others prefer, for example, eight weeks on and one week off. Always stay within the daily dose on the label.',
    },
  },
  da: {
    tabs: [['how', 'Sådan bruger du det', 'Dit daglige ritual'], ['caution', 'Advarsler', 'Læs før brug'], ['faq', 'Spørgsmål', 'Godt at vide']],
    storage: 'Hvordan opbevarer jeg det?',
    guide: 'Se hele vejledningen',
    caution: [
      ['Hvem er det til?', 'Kun til voksne. Ikke egnet til børn eller under graviditet og amning.'],
      ['Tager du medicin?', 'Tager du receptpligtig medicin eller har en sygdom, så spørg din læge eller apoteket, før du starter.'],
      ['Hvor meget om dagen?', 'Den anbefalede daglige dosis må ikke overskrides. Kosttilskud bør ikke erstatte en varieret, afbalanceret kost og en sund livsstil.'],
      ['Opbevares utilgængeligt', 'Opbevares utilgængeligt for små børn.'],
    ],
    label: 'Som trykt på etiketten',
    q: {
      take: 'Hvordan tager jeg det?', last: 'Hvor længe holder en pakke?', age: 'Betyder alder noget?', meds: 'Kan jeg tage det sammen med medicin?',
      cycle: 'Skal jeg holde pauser?', combine: 'Kan jeg kombinere det med andre kosttilskud?', taste: 'Hvordan smager det?', tested: 'Hvordan testes hver batch?',
    },
    a: {
      age: 'Det er lavet til voksne i alle aldre. Det er ikke til børn.',
      meds: 'Tager du receptpligtig medicin, blodfortyndende eller stofskiftemedicin, eller har du en sygdom, så spørg din læge eller apoteket først.',
      cycle: 'Der er ingen fast regel. Mange tager det hver dag som en del af deres rutine; andre foretrækker for eksempel otte uger med og en uge uden. Hold dig altid inden for den daglige dosis på etiketten.',
    },
  },
};

// 3D icons (Microsoft Fluent Emoji, MIT licence)
const ICON = { how: 'hot-beverage', caution: 'warning', faq: 'light-bulb' };

export default function PdpInfoTabs({ product, kind, steps }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const fq = pdpText(lang).faq;
  const [tab, setTab] = useState('how');
  const [open, setOpen] = useState(-1);

  const rows = {
    how: [
      ...(steps || []).map(([, title, text], i) => ({ n: i + 1, q: title, a: text })),
      product.storage && { q: t.storage, a: product.storage },
    ],
    caution: [
      ...t.caution.map(([q, a]) => ({ q, a })),
      product.caution && { q: t.label, a: product.caution },
    ],
    faq: [
      product.directions && { q: t.q.take, a: product.directions },
      { q: t.q.last, a: fq.a.last[kind] || fq.a.last.resin },
      { q: t.q.age, a: t.a.age },
      { q: t.q.meds, a: t.a.meds },
      { q: t.q.cycle, a: t.a.cycle },
      { q: t.q.combine, a: fq.a.combine },
      { q: t.q.taste, a: fq.a.taste[kind] || fq.a.taste.resin },
      { q: t.q.tested, a: fq.a.tested },
    ],
  };

  return (
    <section className="ptabs" aria-label={t.tabs.map((x) => x[1]).join(', ')}>
      <div className="ptabs-bar" role="tablist">
        {t.tabs.map(([k, name]) => (
          <button
            key={k}
            type="button"
            role="tab"
            id={`ptab-${k}`}
            aria-selected={tab === k}
            aria-controls={`ptab-p-${k}`}
            className={tab === k ? 'on' : ''}
            onClick={() => { setTab(k); setOpen(-1); }}
          >
            <img src={`/images/icons3d/${ICON[k]}.webp`} alt="" width="30" height="30" decoding="async" />
            <span className="ptabs-name">{name}</span>
          </button>
        ))}
      </div>
      <div className="ptabs-panel" role="tabpanel" id={`ptab-p-${tab}`} aria-labelledby={`ptab-${tab}`}>
        {tab !== 'how' ? (
          <div className="ptabs-list">
            {rows[tab].filter(Boolean).map((r, i) => (
              <div key={r.q} className={`ptabs-row ptabs-acc${open === i ? ' open' : ''}`}>
                <h3>
                  <button type="button" aria-expanded={open === i} aria-controls={`pfaq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                    {r.q}
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                </h3>
                <div className="ptabs-ans" id={`pfaq-${i}`} role="region" hidden={open !== i}><p>{r.a}</p></div>
              </div>
            ))}
          </div>
        ) : (
          <dl className="ptabs-list">
            {rows[tab].filter(Boolean).map((r) => (
              <div key={r.q} className="ptabs-row">
                <dt>{r.n && <i aria-hidden="true">{r.n}</i>}{r.q}</dt>
                <dd>{r.a}</dd>
              </div>
            ))}
          </dl>
        )}
        {tab === 'how' && <Link href={`/how-to-use/#${kind}`} className="ptabs-more">{t.guide} <Arrow size={14} /></Link>}
      </div>
    </section>
  );
}
