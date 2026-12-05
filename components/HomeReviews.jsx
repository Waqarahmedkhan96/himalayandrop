'use client';
// Home reviews: topic tabs, a swipeable row of review cards, then the video reviews.
// Everything here is SAMPLE until real reviews exist (lib/reviews.js). Tab names are topics and
// stacks, never claims about what the product does.
import { useMemo, useRef, useState } from 'react';
import Link from './LLink';
import { useLang } from './LangProvider';
import ReviewCard from './ReviewCard';
import VideoReels from './VideoReels';
import { Arrow } from './Arrow';
import { getReviews, REVIEW_TAGS } from '@/lib/reviews';
import { pdpText, mediaDir } from '@/lib/pdp';
import { RATING_COPY } from '@/lib/rating';

const TABS = ['all', 'hygge', 'viking', 'nordlys', 'skal', 'energy', 'sleep', 'vitality', 'drive', 'skin', 'gut'];

const T = {
  en: { eyebrow: 'Reviews', title: 'In their own words', note: 'Sample reviews shown for layout. Real customer reviews appear here after launch.', label: 'Filter reviews', count: (n) => `${n} ${n === 1 ? 'review' : 'reviews'}`, prev: 'Previous reviews', next: 'Next reviews', all: 'Read all reviews',
    tabs: { all: 'All', hygge: 'Hygge', viking: 'Viking', nordlys: 'Nordlys', skal: 'Skål', energy: 'Energy', sleep: 'Sleep', vitality: 'Vitality', drive: 'Drive', skin: 'Skin & Hair', gut: 'Gut & Digestion' } },
  da: { eyebrow: 'Anmeldelser', title: 'Med deres egne ord', note: 'Eksempler på anmeldelser vist til layout. Rigtige kundeanmeldelser vises her efter lanceringen.', label: 'Filtrer anmeldelser', count: (n) => `${n} ${n === 1 ? 'anmeldelse' : 'anmeldelser'}`, prev: 'Forrige anmeldelser', next: 'Næste anmeldelser', all: 'Læs alle anmeldelser',
    tabs: { all: 'Alle', hygge: 'Hygge', viking: 'Viking', nordlys: 'Nordlys', skal: 'Skål', energy: 'Energi', sleep: 'Søvn', vitality: 'Vitalitet', drive: 'Drive', skin: 'Hud & hår', gut: 'Mave & fordøjelse' } },
};

export default function HomeReviews() {
  const lang = useLang();
  const t = T[lang] || T.en;
  const reviews = getReviews(lang);
  const [f, setF] = useState('all');
  const row = useRef(null);

  const counts = useMemo(() => Object.fromEntries(TABS.map((k) => [k, k === 'all' ? reviews.length : REVIEW_TAGS.filter((tg) => tg.includes(k)).length])), [reviews.length]);
  const shown = reviews.filter((r, i) => f === 'all' || (REVIEW_TAGS[i] || []).includes(f));

  const rv = pdpText(lang).reviews;
  const c = RATING_COPY[lang] || RATING_COPY.en;
  const DIRS = ['gold-resin', 'gummies', 'drops', 'capsules', 'silver-resin', 'gold-resin'];
  const DUR = ['0:42', '1:05', '0:38', '0:51', '0:47', '0:56'];
  const clips = rv.caps.map((cap, i) => {
    const d = mediaDir(DIRS[i % DIRS.length]);
    return { cap, dur: DUR[i], src: `${d}/video-${i + 1}.mp4`, poster: `${d}/video-${i + 1}.webp` };
  });

  const step = (dir) => {
    const el = row.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.firstElementChild?.getBoundingClientRect().width || 300), behavior: 'smooth' });
  };
  const pick = (k) => { setF(k); row.current?.scrollTo({ left: 0 }); };

  return (
    <section id="reviews" className="hr" aria-labelledby="hr-title">
      <div className="hr-in">
        <header className="hr-head">
          <span className="hr-eyebrow">{t.eyebrow}</span>
          <h2 id="hr-title">{t.title}</h2>
          <p className="hr-note">{t.note}</p>
        </header>

        <div className="hr-tabs" role="group" aria-label={t.label}>
          {TABS.map((k) => (
            <button key={k} type="button" aria-pressed={f === k} onClick={() => pick(k)}>
              {t.tabs[k]} <span>{counts[k]}</span>
            </button>
          ))}
        </div>

        <div className="hr-bar">
          <span className="hr-count" aria-live="polite">{t.count(shown.length)}</span>
          <span className="hr-arrows">
            <button type="button" onClick={() => step(-1)} aria-label={t.prev}><Arrow size={16} /></button>
            <button type="button" onClick={() => step(1)} aria-label={t.next}><Arrow size={16} /></button>
          </span>
        </div>

        <ul className="hr-row" ref={row}>
          {shown.map((r, i) => (
            <li key={`${f}-${i}`}><ReviewCard r={r} /></li>
          ))}
        </ul>

        <div className="hr-videos">
          <h3>{rv.videosH}</h3>
          <VideoReels items={clips} sample={c.sample} play={rv.play} />
        </div>

        <div className="hr-all"><Link href="/reviews/" className="btn">{t.all} <Arrow /></Link></div>
      </div>
    </section>
  );
}
