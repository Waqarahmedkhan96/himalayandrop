'use client';
// Product page: narrow lab-verified bar, then video reviews and keyword-tagged review cards.
// ALL reviews, videos and the rating are SAMPLE layout placeholders (shown with a Sample label)
// until real, verified customer reviews exist. Keywords are topics, never claims about effects.
import { useMemo, useRef, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import ReviewCard from './ReviewCard';
import VideoReels from './VideoReels';
import { Arrow } from './Arrow';
import { Stars } from './Icons';
import { pdpText, mediaDir } from '@/lib/pdp';

const TABS = ['all', 'quality', 'packaging', 'lab', 'ease', 'delivery', 'gift'];
const DUR = ['0:42', '1:05', '0:38', '0:51', '0:47', '0:56'];

const T = {
  en: {
    lab: 'Lab verified', labSub: 'Independent heavy-metal tests, report for every batch', labLink: 'See report',
    title: 'Customer reviews', videos: 'Video reviews', more: 'Show more reviews', sample: 'Sample', total: '500+ reviews',
    note: 'Sample reviews shown for layout. Real customer reviews appear here after launch.', filter: 'Filter reviews', prev: 'Previous reviews', next: 'Next reviews',
    count: (n) => `${n} ${n === 1 ? 'review' : 'reviews'}`,
    tabs: { all: 'All', quality: 'Quality', packaging: 'Packaging', lab: 'Lab report', ease: 'Easy to use', delivery: 'Delivery', gift: 'Gift' },
    extra: [
      ['Arrived in two days, packed so carefully that nothing could move.', ['delivery', 'packaging']],
      ['The lab report for my batch was easy to find and easy to read.', ['lab', 'quality']],
      ['Beautiful presentation. I bought one for myself and one as a gift.', ['gift', 'packaging']],
      ['Clear instructions on the label. It was part of my routine from day one.', ['ease']],
      ['You can tell it is made with care. The quality shows in every detail.', ['quality']],
      ['Fast shipping and clear tracking from order to door.', ['delivery']],
      ['I like that the label says exactly where it comes from.', ['quality', 'lab']],
      ['A gift my partner actually used. Elegant box, no fuss.', ['gift']],
      ['Simple to use every day, and it looks great on the counter.', ['ease', 'packaging']],
    ],
    own: [['quality', 'ease'], ['packaging', 'lab'], ['ease', 'quality']],
    prefix: 'Sample review. ',
  },
  da: {
    lab: 'Laboratorieverificeret', labSub: 'Uafhængige tungmetaltest, rapport for hver batch', labLink: 'Se rapport',
    title: 'Kundeanmeldelser', videos: 'Videoanmeldelser', more: 'Vis flere anmeldelser', sample: 'Eksempel', total: '500+ anmeldelser',
    note: 'Eksempler på anmeldelser vist til layout. Rigtige kundeanmeldelser vises her efter lanceringen.', filter: 'Filtrer anmeldelser', prev: 'Forrige anmeldelser', next: 'Næste anmeldelser',
    count: (n) => `${n} ${n === 1 ? 'anmeldelse' : 'anmeldelser'}`,
    tabs: { all: 'Alle', quality: 'Kvalitet', packaging: 'Emballage', lab: 'Laboratorierapport', ease: 'Nem at bruge', delivery: 'Levering', gift: 'Gave' },
    extra: [
      ['Kom på to dage, pakket så omhyggeligt, at intet kunne flytte sig.', ['delivery', 'packaging']],
      ['Laboratorierapporten for min batch var nem at finde og nem at læse.', ['lab', 'quality']],
      ['Smuk præsentation. Jeg købte en til mig selv og en som gave.', ['gift', 'packaging']],
      ['Tydelig vejledning på etiketten. Den var en del af min rutine fra første dag.', ['ease']],
      ['Man kan mærke, at den er lavet med omhu. Kvaliteten ses i hver detalje.', ['quality']],
      ['Hurtig forsendelse og tydelig sporing fra bestilling til dør.', ['delivery']],
      ['Jeg kan godt lide, at etiketten fortæller præcis, hvor den kommer fra.', ['quality', 'lab']],
      ['En gave, min partner faktisk brugte. Elegant æske, uden besvær.', ['gift']],
      ['Nem at bruge hver dag, og den ser godt ud på bordet.', ['ease', 'packaging']],
    ],
    own: [['quality', 'ease'], ['packaging', 'lab'], ['ease', 'quality']],
    prefix: 'Eksempel på anmeldelse. ',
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

export default function PdpReviews({ product, kind }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const rv = pdpText(lang).reviews;
  const dir = mediaDir(product.handle, kind);
  const row = useRef(null);
  const [f, setF] = useState('all');

  const all = useMemo(() => {
    const own = (rv.text[kind] || rv.text.resin).map((text, i) => [text.replace(/^[^.]*\.\s*/, ''), t.own[i]]);
    const list = [...own, ...t.extra];
    return list.map(([text, tags], i) => ({
      tags,
      r: { name: rv.name, place: (PLACES[lang] || PLACES.en)[i % 12], product: product.title, rating: i % 5 === 3 ? 4 : 5, text: t.prefix + text, sample: true },
    }));
  }, [rv, kind, t, lang, product.title]);

  const counts = Object.fromEntries(TABS.map((k) => [k, k === 'all' ? all.length : all.filter((x) => x.tags.includes(k)).length]));
  const shown = all.filter((x) => f === 'all' || x.tags.includes(f));
  const clips = rv.caps.map((cap, i) => ({ cap, dur: DUR[i], src: `${dir}/video-${i + 1}.mp4`, poster: `${dir}/video-${i + 1}.webp` }));
  const step = (d) => { const el = row.current; if (el) el.scrollBy({ left: d * (el.firstElementChild?.getBoundingClientRect().width || 280), behavior: 'smooth' }); };
  const pick = (k) => { setF(k); row.current?.scrollTo({ left: 0 }); };

  return (
    <section className="pdpr" id="reviews" aria-labelledby="pdpr-title">
      <div className="pdpr-head">
        <h2 id="pdpr-title">{t.title}</h2>
        <Link href="/reviews/" className="pdpr-rate">
          <strong>4.9</strong> <Stars rating={5} /> <span>{t.total}</span> <em>{t.sample}</em>
        </Link>
      </div>

      <h3 className="pdpr-sub">{t.videos}</h3>
      <VideoReels items={clips} sample={t.sample} play={rv.play} />

      <div className="pdpr-tabs" role="group" aria-label={t.filter}>
        {TABS.map((k) => (
          <button key={k} type="button" aria-pressed={f === k} onClick={() => pick(k)}>{t.tabs[k]} <span>{counts[k]}</span></button>
        ))}
      </div>
      <div className="pdpr-bar">
        <span className="pdpr-count" aria-live="polite">{t.count(shown.length)}</span>
        <span className="pdpr-arrows">
          <button type="button" onClick={() => step(-1)} aria-label={t.prev}><Arrow size={15} /></button>
          <button type="button" onClick={() => step(1)} aria-label={t.next}><Arrow size={15} /></button>
        </span>
      </div>
      <ul className="pdpr-row" ref={row} data-lenis-prevent="">
        {shown.map((x, i) => <li key={`${f}-${i}`}><ReviewCard r={x.r} /></li>)}
      </ul>
      <div className="pdpr-more"><Link href="/reviews/" className="btn">{t.more} <Arrow /></Link></div>
      <p className="pdpr-note">{t.note}</p>
    </section>
  );
}
