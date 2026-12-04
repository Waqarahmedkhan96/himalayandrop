'use client';
// Reviews block for the IM8 home page: the rating, three review cards and a
// link to the Wall of Wellness. Cards are marked Sample while they are samples.
import Link from './LLink';
import { Stars } from './Icons';
import { useLang } from './LangProvider';
import Im8Rating from './Im8Rating';
import { IM8C } from '@/lib/im8-home3';
import { RATING_COPY } from '@/lib/im8-names';
import { Arrow } from './Arrow';

export default function Im8ReviewsTeaser({ reviews = [] }) {
  const lang = useLang();
  const c = (IM8C[lang] || IM8C.en).reviews;
  const s = (RATING_COPY[lang] || RATING_COPY.en).sample;
  return (
    <section className="im8-sec im8-rteaser" aria-labelledby="im8-rt-h">
      <header className="im8-head">
        <p className="im8-eyebrow">{c.eyebrow}</p>
        <h2 id="im8-rt-h">{c.title}</h2>
        <Im8Rating />
      </header>
      <div className="im8-rt-grid">
        {reviews.slice(0, 3).map((r, i) => (
          <figure key={i} className="im8-wcard rvw">
            <Stars rating={r.rating} />
            <blockquote>{r.text}</blockquote>
            <figcaption><strong>{r.name}</strong> {r.place} · {r.product}{r.sample && <em className="im8-sample sm">{s}</em>}</figcaption>
          </figure>
        ))}
      </div>
      <p className="im8-center"><Link href="/reviews/" className="im8-btn outl">{c.cta} <Arrow size={14} /></Link></p>
    </section>
  );
}
