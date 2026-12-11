'use client';
// Product page: lab-verified bar, a video review card (under the buy box) and, below the first
// section, the review spotlight with topic filters and review cards (IM8-style).
// ALL reviews, videos and the rating are SAMPLE layout placeholders (shown with a Sample label)
// until real, verified customer reviews exist. Keywords are topics, never claims about effects.
import { useMemo, useRef, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import { Arrow } from './Arrow';
import { Stars } from './Icons';
import { pdpText, mediaDir } from '@/lib/pdp';

const TABS = ['all', 'allinone', 'energy', 'gut', 'sleep', 'focus', 'immunity', 'muscle', 'heart', 'skin', 'aging', 'hydration'];
// 3D icon per topic (Microsoft Fluent Emoji, MIT licence)
const TOPIC_IC = { allinone: 'star', energy: 'high-voltage', gut: 'herb', sleep: 'crescent-moon', focus: 'brain', immunity: 'shield', muscle: 'flexed-biceps', heart: 'red-heart', skin: 'sparkles', aging: 'hourglass-not-done', hydration: 'droplet' };
const TopicIc = ({ k, size = 20 }) => (TOPIC_IC[k] ? <img className="rsp-ic" src={`/images/icons3d/${TOPIC_IC[k]}.webp`} alt="" width={size} height={size} loading="lazy" decoding="async" /> : null);
const DUR = ['0:42', '1:05', '0:38', '0:51', '0:47', '0:56'];

const T = {
  en: {
    lab: 'Lab verified', labSub: 'Independent heavy-metal tests, report for every batch', labLink: 'See report',
    title: 'Customer reviews', videos: 'Video reviews', more: 'Show more reviews', sample: 'Sample',
    note: 'Sample reviews shown for layout. Real customer reviews appear here after launch.', filter: 'Filter reviews', prev: 'Previous reviews', next: 'Next reviews',
    count: (n) => `${n} ${n === 1 ? 'review' : 'reviews'}`,
    tabs: { all: 'All', allinone: 'All-in-One', energy: 'Energy', gut: 'Gut & Digestion', sleep: 'Sleep', focus: 'Focus & Mood', immunity: 'Immunity', muscle: 'Muscle & Joints', heart: 'Heart & Bone', skin: 'Skin & Hair', aging: 'Healthy Aging', hydration: 'Hydration' },
    extra: [
      ['One jar instead of a shelf full of bottles. That alone sold me.', ['allinone']],
      ['Part of my morning now, right after coffee and before a long day.', ['energy', 'allinone']],
      ['I take it after breakfast with a glass of water. It fits easily into my routine.', ['gut']],
      ['My evening cup of tea now comes with a little shilajit. A calm way to end the day.', ['sleep']],
      ['Two at my desk before the first meeting. A simple habit to keep.', ['focus', 'energy']],
      ['I chose it for the zinc and selenium, and I like that the amounts are printed clearly.', ['immunity']],
      ['Fits right into my training days, in my bag next to the shaker.', ['muscle']],
      ['My dad and I both take it in the morning now. A small ritual we share.', ['heart', 'aging']],
      ['Zinc and selenium on the label were the reason I picked this one.', ['skin', 'immunity']],
      ['At 58 I wanted something simple and honest. The lab report convinced me.', ['aging']],
      ['I stir it into my big water bottle every morning. It reminds me to drink.', ['hydration']],
      ['Clean label, nothing hidden. It is my one daily supplement.', ['allinone', 'focus']],
    ],
    own: [['energy'], ['allinone'], ['immunity', 'skin']],
    prefix: 'Sample review. ',
    vPill: 'Video reviews', vH: 'Real rituals,', vH2: 'filmed at home.', vP: 'Short clips of how Himalayan Drop fits into a morning, a workday or a gift. Sample videos until our first customer clips arrive.', sampleVideo: 'Sample video', mute: 'Sound on or off', play: 'Play video', pause: 'Pause video',
    sEyebrow: 'Customer reviews', sH: 'Every batch is lab-tested.', sH2: 'Here’s what that actually', sHem: 'feels like.',
    sP: ['Real words from real rituals.', ' Filter by what you care about: each topic shows what customers noticed most.'],
    trust: [['box', 'Reviews from real orders', 'Only customers who bought from us can leave a review.'], ['coin', 'Never paid for a review', 'We never pay for reviews or change what customers write.'], ['shield', 'Shown as written', 'Every approved review is published in full, good or bad.']],
    learn: 'Learn more', readMore: 'Read full review', readLess: 'Show less',
    heads: { allinone: 'One jar, every day', energy: 'Part of my morning', gut: 'Easy after breakfast', sleep: 'My evening ritual', focus: 'A desk-side habit', immunity: 'Every amount on the label', muscle: 'In my gym bag', heart: 'A ritual we share', skin: 'Picked for the label', aging: 'Simple and honest', hydration: 'In my water bottle' },
  },
  da: {
    lab: 'Laboratorieverificeret', labSub: 'Uafhængige tungmetaltest, rapport for hver batch', labLink: 'Se rapport',
    title: 'Kundeanmeldelser', videos: 'Videoanmeldelser', more: 'Vis flere anmeldelser', sample: 'Eksempel',
    note: 'Eksempler på anmeldelser vist til layout. Rigtige kundeanmeldelser vises her efter lanceringen.', filter: 'Filtrer anmeldelser', prev: 'Forrige anmeldelser', next: 'Næste anmeldelser',
    count: (n) => `${n} ${n === 1 ? 'anmeldelse' : 'anmeldelser'}`,
    tabs: { all: 'Alle', allinone: 'Alt-i-én', energy: 'Energi', gut: 'Mave & fordøjelse', sleep: 'Søvn', focus: 'Fokus & humør', immunity: 'Immunforsvar', muscle: 'Muskler & led', heart: 'Hjerte & knogler', skin: 'Hud & hår', aging: 'Sund aldring', hydration: 'Væske' },
    extra: [
      ['Én krukke i stedet for en hylde fuld af flasker. Det alene overbeviste mig.', ['allinone']],
      ['En del af min morgen nu, lige efter kaffen og før en lang dag.', ['energy', 'allinone']],
      ['Jeg tager den efter morgenmaden med et glas vand. Den passer nemt ind i min rutine.', ['gut']],
      ['Min aftente kommer nu med lidt shilajit. En rolig måde at slutte dagen på.', ['sleep']],
      ['To ved skrivebordet før det første møde. En enkel vane at holde fast i.', ['focus', 'energy']],
      ['Jeg valgte den for zink og selen, og jeg kan lide, at mængderne står tydeligt.', ['immunity']],
      ['Passer lige ind i mine træningsdage, i tasken ved siden af shakeren.', ['muscle']],
      ['Min far og jeg tager den begge om morgenen nu. Et lille fælles ritual.', ['heart', 'aging']],
      ['Zink og selen på etiketten var grunden til, at jeg valgte netop den.', ['skin', 'immunity']],
      ['Som 58-årig ville jeg have noget enkelt og ærligt. Laboratorierapporten overbeviste mig.', ['aging']],
      ['Jeg rører den i min store vandflaske hver morgen. Den minder mig om at drikke.', ['hydration']],
      ['Ren etiket, intet skjult. Det er mit ene daglige kosttilskud.', ['allinone', 'focus']],
    ],
    own: [['energy'], ['allinone'], ['immunity', 'skin']],
    prefix: 'Eksempel på anmeldelse. ',
    vPill: 'Videoanmeldelser', vH: 'Ægte ritualer,', vH2: 'filmet derhjemme.', vP: 'Korte klip af, hvordan Himalayan Drop passer ind i en morgen, en arbejdsdag eller en gave. Eksempelvideoer, indtil de første kundeklip kommer.', sampleVideo: 'Eksempelvideo', mute: 'Lyd til eller fra', play: 'Afspil video', pause: 'Sæt video på pause',
    sEyebrow: 'Kundeanmeldelser', sH: 'Hver batch er laboratorietestet.', sH2: 'Sådan føles det', sHem: 'i virkeligheden.',
    sP: ['Ægte ord fra ægte ritualer.', ' Filtrer efter det, du går op i: hvert emne viser, hvad kunderne lagde mest mærke til.'],
    trust: [['box', 'Anmeldelser fra rigtige ordrer', 'Kun kunder, der har købt hos os, kan skrive en anmeldelse.'], ['coin', 'Aldrig betalt for en anmeldelse', 'Vi betaler aldrig for anmeldelser og ændrer ikke, hvad kunderne skriver.'], ['shield', 'Vist som skrevet', 'Alle godkendte anmeldelser vises i fuld længde, gode som dårlige.']],
    learn: 'Læs mere', readMore: 'Læs hele anmeldelsen', readLess: 'Vis mindre',
    heads: { allinone: 'Én krukke, hver dag', energy: 'En del af min morgen', gut: 'Nem efter morgenmaden', sleep: 'Mit aftenritual', focus: 'En vane ved skrivebordet', immunity: 'Hver mængde på etiketten', muscle: 'I træningstasken', heart: 'Et ritual, vi deler', skin: 'Valgt for etiketten', aging: 'Enkel og ærlig', hydration: 'I min vandflaske' },
  },
};
const PLACES = { en: ['Copenhagen', 'London', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Vejle', 'Roskilde', 'Kolding', 'Herning', 'Horsens', 'Silkeborg'], da: ['København', 'London', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Vejle', 'Roskilde', 'Kolding', 'Herning', 'Horsens', 'Silkeborg'] };

export function LabBar() {
  const lang = useLang();
  const t = T[lang] || T.en;
  return (
    <Link href="/lab-results/" className="pdp-lab">
      <span className="pdp-lab-ic" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5.5c0 4.2-2.8 7.6-7 9.5-4.2-1.9-7-5.3-7-9.5V6z" /><path d="M8.7 12.2l2.3 2.3 4.4-4.6" /></svg>
      </span>
      <span className="pdp-lab-tx"><strong>{t.lab}</strong><span>{t.labSub}</span></span>
      <span className="pdp-lab-go">{t.labLink} <Arrow size={14} /></span>
    </Link>
  );
}

const TRUST_IC = {
  box: <><path d="M4 8.5 12 4l8 4.5v9L12 22l-8-4.5z" /><path d="M4 8.5 12 13l8-4.5M12 13v9" /></>,
  coin: <><circle cx="12" cy="12" r="8.5" /><path d="M14.6 9.2c-.6-.8-1.6-1.2-2.6-1.2-1.6 0-2.7.8-2.7 2s1.1 1.7 2.7 2 2.7.8 2.7 2-1.1 2-2.7 2c-1.1 0-2.1-.4-2.7-1.2M12 6.5V8M12 16v1.5" /><path d="M4.5 19.5 19.5 4.5" /></>,
  shield: <><path d="M12 3l7 3v5.5c0 4.2-2.8 7.6-7 9.5-4.2-1.9-7-5.3-7-9.5V6z" /><path d="M8.7 12.2l2.3 2.3 4.4-4.6" /></>,
};

// One portrait video: tap to play or pause, the speaker button toggles sound.
function Clip({ c, t }) {
  const v = useRef(null);
  const [on, setOn] = useState(false);
  const [muted, setMuted] = useState(true);
  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (el.paused) { el.play().then(() => setOn(true)).catch(() => {}); } else { el.pause(); setOn(false); }
  };
  return (
    <li className="pvc-clip">
      <div className={`pvc-media${on ? ' is-on' : ''}`}>
        <video ref={v} poster={c.poster} muted={muted} loop playsInline preload="none" onEnded={() => setOn(false)}>
          <source src={c.src.replace(/\.mp4$/, '.webm')} type="video/webm" />
          <source src={c.src} type="video/mp4" />
        </video>
        <span className="pvc-tag">{t.sample}</span>
        <button type="button" className="pvc-mute" aria-label={t.mute} aria-pressed={!muted} onClick={() => setMuted((m) => !m)}>
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
            {muted ? <path d="m16 9.5 5 5m0-5-5 5" /> : <path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />}
          </svg>
        </button>
        <button type="button" className="pvc-play" aria-label={on ? t.pause : t.play} onClick={toggle}>
          {on
            ? <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>
            : <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>}
        </button>
        <span className="pvc-dur">{c.dur}</span>
      </div>
      <p className="pvc-name"><strong>{c.cap}</strong><span>{t.sampleVideo}</span></p>
    </li>
  );
}

// Card under the buy box: pill, heading and three portrait videos.
export function PdpVideoCard({ product, kind }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const rv = pdpText(lang).reviews;
  const dir = mediaDir(product.handle, kind);
  const clips = rv.caps.slice(0, 3).map((cap, i) => ({ cap, dur: DUR[i], src: `${dir}/video-${i + 1}.mp4`, poster: `${dir}/video-${i + 1}.webp` }));
  return (
    <section className="pvc" aria-labelledby="pvc-title">
      <span className="pvc-pill">{t.vPill}</span>
      <h2 id="pvc-title">{t.vH} <em>{t.vH2}</em></h2>
      <p className="pvc-p">{t.vP}</p>
      <ul className="pvc-row" data-lenis-prevent-touch="">
        {clips.map((c) => <Clip key={c.cap} c={c} t={t} />)}
      </ul>
    </section>
  );
}

function SpotCard({ x, t }) {
  const [open, setOpen] = useState(false);
  const main = x.tags[0];
  return (
    <article className={`rsp-card${open ? ' open' : ''}`}>
      <header>
        <span className="rsp-av" aria-hidden="true">{x.r.name.charAt(0)}</span>
        <span className="rsp-who">
          <strong>{x.r.name} <em>{t.sample}</em></strong>
          <span>{x.r.place}</span>
        </span>
        <span className="rsp-topic"><TopicIc k={main} size={16} />{t.tabs[main]}</span>
      </header>
      <Stars rating={x.r.rating} />
      <h3>{t.heads[main]}</h3>
      <blockquote>“{x.r.text}”</blockquote>
      <button type="button" className="rsp-read" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? t.readLess : t.readMore}
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <ul className="rsp-pills">{x.tags.map((k) => <li key={k}>{t.tabs[k]}</li>)}</ul>
    </article>
  );
}

// Full-width section after the first product section.
export default function ReviewSpotlight({ product, kind }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const rv = pdpText(lang).reviews;
  const row = useRef(null);
  const [f, setF] = useState('all');

  const all = useMemo(() => {
    const own = (rv.text[kind] || rv.text.resin).map((text, i) => [text.replace(/^[^.]*\.\s*/, ''), t.own[i]]);
    const list = [...own, ...t.extra];
    return list.map(([text, tags], i) => ({
      tags,
      r: { name: rv.name, place: `${(PLACES[lang] || PLACES.en)[i % 12]} · ${product.title}`, rating: i % 5 === 3 ? 4 : 5, text, sample: true },
    }));
  }, [rv, kind, t, lang, product.title]);

  const counts = Object.fromEntries(TABS.map((k) => [k, k === 'all' ? all.length : all.filter((x) => x.tags.includes(k)).length]));
  const shown = all.filter((x) => f === 'all' || x.tags.includes(f));
  const step = (d) => { const el = row.current; if (el) el.scrollBy({ left: d * (document.dir === 'rtl' ? -1 : 1) * (el.firstElementChild?.getBoundingClientRect().width || 320), behavior: 'smooth' }); };
  const pick = (k) => { setF(k); row.current?.scrollTo({ left: 0 }); };

  return (
    <section className="rsp" id="reviews" aria-labelledby="rsp-title">
      <div className="container rsp-in">
        <div className="rsp-head">
          <div>
            <span className="rsp-eyebrow">{t.sEyebrow}</span>
            <h2 id="rsp-title">{t.sH}<br />{t.sH2} <em>{t.sHem}</em></h2>
          </div>
          <p className="rsp-lead"><strong>{t.sP[0]}</strong>{t.sP[1]} <span className="rsp-sample">{t.sample}</span></p>
        </div>

        <div className="rsp-trust">
          {t.trust.map(([ic, h, p]) => (
            <div key={h} className="rsp-t">
              <span className="rsp-t-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{TRUST_IC[ic]}</svg></span>
              <span><strong>{h}</strong><span>{p}</span></span>
            </div>
          ))}
          <Link href="/reviews/" className="rsp-learn">{t.learn} <Arrow size={14} /></Link>
        </div>

        <div className="rsp-tabs" role="group" aria-label={t.filter}>
          {TABS.map((k) => (
            <button key={k} type="button" aria-pressed={f === k} onClick={() => pick(k)}>
              {k !== 'all' && <TopicIc k={k} />}
              {t.tabs[k]} <span>{counts[k]}</span>
            </button>
          ))}
        </div>
        <div className="rsp-bar">
          <span className="rsp-count" aria-live="polite">{t.count(shown.length)}</span>
          <span className="rsp-arrows">
            <button type="button" onClick={() => step(-1)} aria-label={t.prev}><Arrow size={15} /></button>
            <button type="button" onClick={() => step(1)} aria-label={t.next}><Arrow size={15} /></button>
          </span>
        </div>
        <div className="rsp-row" ref={row} data-lenis-prevent-touch="">
          {shown.map((x, i) => <SpotCard key={`${f}-${i}`} x={x} t={t} />)}
        </div>
        <div className="rsp-more"><Link href="/reviews/" className="btn">{t.more} <Arrow /></Link></div>
        <p className="rsp-note">{t.note}</p>
      </div>
    </section>
  );
}
