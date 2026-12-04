'use client';
// Ambassador carousel (IM8 style): a row of portraits that jump to a slide, a
// 01/06 counter and previous/next buttons. Sample people until real partners
// exist (see lib/im8-wall.js and the SAMPLE flag in lib/im8-home2.js).
import { useRef, useState } from 'react';
import { useLang } from './LangProvider';
import { IM8H, SAMPLE } from '@/lib/im8-home2';
import { IM8C } from '@/lib/im8-home3';
import { WALL, WALL_PEOPLE } from '@/lib/im8-wall';
import { Arrow } from './Arrow';

const pad = (n) => String(n).padStart(2, '0');

export default function Im8People() {
  const lang = useLang();
  const h = IM8H[lang] || IM8H.en;
  const w = WALL[lang] || WALL.en;
  const c = (IM8C[lang] || IM8C.en).car;
  const quotes = [...h.people.quotes, ...w.quotes];
  const track = useRef(null);
  const [idx, setIdx] = useState(0);
  const rtl = lang === 'ar' || lang === 'ur';

  const go = (i) => {
    const el = track.current; if (!el) return;
    const n = Math.max(0, Math.min(WALL_PEOPLE.length - 1, i));
    const card = el.children[n];
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: 'smooth' });
    setIdx(n);
  };
  const onScroll = () => {
    const el = track.current; if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, d = 1e9;
    [...el.children].forEach((ch, i) => { const dist = Math.abs(ch.offsetLeft - el.offsetLeft + ch.clientWidth / 2 - mid); if (dist < d) { d = dist; best = i; } });
    setIdx(best);
  };

  return (
    <section className="im8-sec im8-people" aria-labelledby="im8-people-h">
      <header className="im8-head">
        <p className="im8-eyebrow">{h.people.eyebrow}</p>
        <h2 id="im8-people-h">{h.people.title}</h2>
        <p>{h.people.sub}</p>
        {SAMPLE && <span className="im8-sample">Sample content, replace with real partners before launch</span>}
      </header>
      <div className="im8-pfaces" role="tablist">
        {WALL_PEOPLE.map((p, i) => (
          <button key={p.handle} type="button" role="tab" aria-selected={i === idx} aria-label={p.name} className={i === idx ? 'on' : ''} onClick={() => go(i)} style={{ background: p.hue }}>{p.name.charAt(0)}</button>
        ))}
      </div>
      <div className="im8-people-track" ref={track} onScroll={onScroll}>
        {WALL_PEOPLE.map((p, i) => (
          <figure key={p.handle} className="im8-person">
            <div className="im8-person-top">
              <span className="im8-avatar" style={{ background: p.hue }} aria-hidden="true">{p.name.charAt(0)}</span>
              <div><strong>{p.name}</strong><span dir="ltr">{p.handle}</span></div>
            </div>
            <blockquote>{quotes[i]}</blockquote>
            <figcaption>{p.product} · {p.city}</figcaption>
          </figure>
        ))}
      </div>
      <div className="im8-pctl">
        <button type="button" onClick={() => go(idx + (rtl ? 1 : -1))} aria-label={c.prev} className="prev"><Arrow size={14} /></button>
        <span dir="ltr">{pad(idx + 1)} / {pad(WALL_PEOPLE.length)}</span>
        <button type="button" onClick={() => go(idx + (rtl ? -1 : 1))} aria-label={c.next}><Arrow size={14} /></button>
      </div>
    </section>
  );
}
