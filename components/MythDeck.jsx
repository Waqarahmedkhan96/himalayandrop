'use client';
// Myth vs fact carousel.
// A wheel of landscape cards turning around a centre off to the side. Desktop and tablet: drag
// up/down. Phones: a smaller wheel, swipe sideways. Also the buttons, keys or tap a card.
// A new front card shows the myth first; after a few seconds (a gold bar shows
// the time) or on a tap, it turns over to the fact. In the envelope design the
// seal breaks, the flap opens and the letter with the fact slides out (app/myth-letter.css). Text: lib/pdp.js (myths).
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLang } from './LangProvider';
import RealIcon from './RealIcon';
import { prefersReducedMotion } from '@/lib/gsap';
import { usePdp } from './OriginContext';
import { pdpText } from '@/lib/pdp';

const T = {
  en: { hint: 'Drag, swipe or tap a card', prev: 'Previous myth', next: 'Next myth', of: 'of', reveal: 'Tap the card to see the fact', again: 'Tap again for the myth' },
  da: { hint: 'Træk, swipe eller tryk på et kort', prev: 'Forrige myte', next: 'Næste myte', of: 'af', reveal: 'Tryk på kortet for at se fakta', again: 'Tryk igen for myten' },
  de: { hint: 'Ziehen, wischen oder eine Karte antippen', prev: 'Vorheriger Mythos', next: 'Nächster Mythos', of: 'von', reveal: 'Tippe auf die Karte für den Fakt', again: 'Nochmal tippen für den Mythos' },
  fr: { hint: 'Faites glisser ou touchez une carte', prev: 'Mythe précédent', next: 'Mythe suivant', of: 'sur', reveal: 'Touchez la carte pour voir la réalité', again: 'Touchez à nouveau pour le mythe' },
  es: { hint: 'Arrastra, desliza o toca una tarjeta', prev: 'Mito anterior', next: 'Mito siguiente', of: 'de', reveal: 'Toca la tarjeta para ver la realidad', again: 'Toca otra vez para el mito' },
  ar: { hint: 'اسحب أو اضغط على بطاقة', prev: 'الخرافة السابقة', next: 'الخرافة التالية', of: 'من', reveal: 'اضغط على البطاقة لرؤية الحقيقة', again: 'اضغط مجدداً لرؤية الخرافة' },
};

const FINISH = ['velvet', 'gold', 'paper', 'ink', 'rose'];
const READ_MS = 5000; // time to read the myth before the card turns over
const KIND_ICON = { resin: 'glass', gummies: 'tin', drops: 'dropper', capsules: 'capsule' };

function Emblem() {
  return (
    <svg className="bd-emblem" viewBox="0 0 44 32" aria-hidden="true">
      <rect x="0.5" y="0.5" width="43" height="31" rx="7" />
      <path d="M5 25 L16 11 L22 18 L27 12 L39 25" />
      <path d="M13 15 L16 11 L19 15" />
    </svg>
  );
}
const Cross = () => <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>;
const Tick = () => <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Arrow = ({ d }) => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export default function MythDeck({ kind }) {
  const lang = useLang();
  const t = T[lang] || T.en;
  const m = usePdp(lang).myths;
  const items = [
    [m.shared[0], 'crystal'],
    [m[kind] || m.resin, KIND_ICON[kind] || 'glass'],
    [m.shared[1], 'people'],
    [m.powder, 'spoon'],
    [m.shared[2], 'scale'],
  ].filter(([x]) => x).map(([[myth, fact], icon]) => ({ myth, fact, icon }));
  const n = items.length;
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [auto, setAuto] = useState(true);
  const [look, setLook] = useState('envelope'); // envelope is the default design; Classic stays as a button
  const wheel = true; // the wheel is used at every width; phones get a smaller one
  const [narrow, setNarrow] = useState(false);
  const root = useRef(null);
  const drag = useRef(null);
  const stage = useRef(null);

  const prevD = useRef(null);

  // A card that wraps round from one end of the deck to the other must not sweep back across the
  // wheel. Its position (--d) jumps by almost the whole circle, so the CSS transition would carry it
  // the long way round, the opposite way to the others. Mark it, so it jumps while invisible and
  // then fades in at its new place.
  useLayoutEffect(() => {
    const els = stage.current?.querySelectorAll('[data-i]');
    if (!els) return undefined;
    const now = Array.from(els, (_, i) => { let d = i - active; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; });
    const jumped = [];
    if (prevD.current) now.forEach((d, i) => { if (Math.abs(d - prevD.current[i]) > n / 2) { els[i].dataset.jump = '1'; jumped.push(els[i]); } });
    prevD.current = now;
    if (!jumped.length) return undefined;
    let r2;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => jumped.forEach((el) => { delete el.dataset.jump; })); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); jumped.forEach((el) => { delete el.dataset.jump; }); };
  }, [active, n]);

  const go = useCallback((i) => { setActive(((i % n) + n) % n); setRevealed(false); setAuto(true); }, [n]);

  // Phones: the page scrolls up/down, so the wheel is turned by swiping sideways there.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767.98px)');
    const set = () => setNarrow(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  // Only run the reading timer while the deck is on screen, so nothing opens or moves while the
  // page is scrolled past it.
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return undefined; }
    const io = new IntersectionObserver(([en]) => setInView(en.intersectionRatio >= 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Give people time to read the myth, then turn the card over.
  useEffect(() => {
    if (revealed || !auto || !inView || prefersReducedMotion()) return undefined;
    const id = setTimeout(() => setRevealed(true), READ_MS);
    return () => clearTimeout(id);
  }, [active, revealed, auto, inView]);

  // No entrance animation on scroll: the section is simply there when you reach it.

  const rtl = lang === 'ar';
  // Every move goes the way it is asked for. Phones: the deck turns sideways and follows the finger,
  // and the arrow buttons move it the way they point (next waits on the side the next arrow points
  // away from). Desktop: the wheel turns up and down, following the mouse and the Up/Down keys.
  const sideways = (d, e) => narrow && d.type !== 'mouse' && Math.abs(e.clientX - d.x) > Math.abs(e.clientY - d.y);
  const onDown = (e) => {
    drag.current = { x: e.clientX, y: e.clientY, type: e.pointerType, moved: false, card: e.target.closest?.('[data-i]') };
    stage.current?.setPointerCapture?.(e.pointerId);
  };
  const setPull = (side, c) => {
    stage.current?.style.setProperty('--swipe', side ? `${c * 0.06}deg` : '0deg');
    stage.current?.style.setProperty('--pull', side ? '0px' : `${c * 0.5}px`);
    stage.current?.style.setProperty('--pull-deg', side ? '0deg' : `${(rtl ? 1 : -1) * c * 0.08}deg`);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const side = sideways(d, e);
    const a = side ? e.clientX - d.x : e.clientY - d.y;
    if (Math.abs(a) > 6) d.moved = true;
    // Phones: an up/down swipe scrolls the page and leaves the deck alone.
    if (narrow && d.type !== 'mouse' && !side) return;
    setPull(side, Math.max(-80, Math.min(80, a)));
  };
  const onUp = (e) => {
    const d = drag.current;
    drag.current = null;
    setPull(false, 0);
    if (!d) return;
    const side = sideways(d, e);
    if (side) {
      const dx = e.clientX - d.x;
      // Finger right moves the deck right: in LTR the next card waits on the left.
      if (Math.abs(dx) > 40) { go(active + ((rtl ? -dx : dx) > 0 ? 1 : -1)); return; }
    } else if (!(narrow && d.type !== 'mouse')) {
      const dy = e.clientY - d.y;
      if (Math.abs(dy) > 40) { go(active + (dy < 0 ? 1 : -1)); return; }
    }
    if (d.moved || !d.card) return;
    const i = Number(d.card.dataset.i);
    if (i === active) { setRevealed((r) => !r); setAuto(false); } else go(i);
  };
  // The browser took the touch over (for example to scroll the page): drop the drag, no move.
  const onCancel = () => { drag.current = null; setPull(false, 0); };
  const onKey = (e) => {
    // Up moves the wheel up (next on desktop); Right/Left follow the arrow buttons.
    const fwd = narrow ? ['ArrowRight', 'ArrowDown'] : ['ArrowUp', 'ArrowRight'];
    const back = narrow ? ['ArrowLeft', 'ArrowUp'] : ['ArrowDown', 'ArrowLeft'];
    if (rtl && narrow) { fwd[0] = 'ArrowLeft'; back[0] = 'ArrowRight'; }
    if (fwd.includes(e.key)) { e.preventDefault(); go(active + 1); }
    if (back.includes(e.key)) { e.preventDefault(); go(active - 1); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setRevealed((r) => !r); setAuto(false); }
  };

  const cur = items[active];
  const lookLabels = lang === 'da' ? ['Klassisk', 'Kuvert'] : ['Classic', 'Envelope'];

  return (
    <section className={`bd-section md-section ${wheel ? 'is-wheel' : 'is-fan'}${look === 'envelope' ? ' md-env' : ''}${look === 'envelope' && revealed ? ' md-open' : ''}`} ref={root} aria-roledescription="carousel">
      <div className="container bd-grid">
        <div className="bd-copy">
          <p className="eyebrow">{m.eyebrow}</p>
          <h2>{m.h} <em className="gold-text">{m.hg}</em></h2>
          <div className="md-look" role="group" aria-label="Card design">
            {['classic', 'envelope'].map((k, i) => (
              <button key={k} type="button" className={look === k ? 'on' : ''} aria-pressed={look === k} onClick={() => setLook(k)}>{lookLabels[i]}</button>
            ))}
          </div>
          <div className="bd-detail" aria-live="polite" key={active}>
            <span className="bd-count"><b>{String(active + 1).padStart(2, '0')}</b> {t.of} {String(n).padStart(2, '0')}</span>
            <span className="md-tag is-myth"><Cross />{m.myth}</span>
            <h3>“{cur.myth}”</h3>
            <div className={`md-answer ${revealed ? 'on' : ''}`}>
              {revealed ? (
                <>
                  <span className="md-tag is-fact"><Tick />{m.fact}</span>
                  <p>{cur.fact}</p>
                </>
              ) : (
                <p className="md-wait">
                  <span className="md-wait-bar"><i key={`${active}-${auto}-${inView}`} className={auto && inView ? 'run' : ''} style={{ animationDuration: `${READ_MS}ms` }} /></span>
                  {t.reveal}
                </p>
              )}
            </div>
          </div>
          <div className="bd-nav">
            <button type="button" onClick={() => go(active - 1)} aria-label={t.prev}><Arrow d="M19 12H5M11 6l-6 6 6 6" /></button>
            <div className="bd-dots">
              {items.map((it, i) => (
                <button key={it.myth} type="button" className={i === active ? 'on' : ''} onClick={() => go(i)} aria-label={`${i + 1}: ${it.myth}`} aria-current={i === active ? 'true' : undefined} />
              ))}
            </div>
            <button type="button" onClick={() => go(active + 1)} aria-label={t.next}><Arrow d="M5 12h14M13 6l6 6-6 6" /></button>
          </div>
          <p className="bd-hint">
            <Arrow d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" />
            {t.hint}
          </p>
        </div>

        <div
          className="bd-stage md-stage"
          ref={stage}
          tabIndex={0}
          role="group"
          aria-label={`${m.eyebrow}: ${t.hint}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onCancel}
          onKeyDown={onKey}
        >
          <div className="bd-glow" aria-hidden="true" />
          <div className="md-ring" aria-hidden="true"><span /></div>
          {look === 'envelope' && (
            <div className="md-cardnav md-stagenav" onPointerDown={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => go(active - 1)} aria-label={t.prev}><Arrow d="M19 12H5M11 6l-6 6 6 6" /></button>
              <span className="md-cardnav-dots" aria-hidden="true">
                {items.map((x, k) => <i key={x.myth} className={k === active ? 'on' : ''} />)}
              </span>
              <button type="button" onClick={() => go(active + 1)} aria-label={t.next}><Arrow d="M5 12h14M13 6l6 6-6 6" /></button>
            </div>
          )}
          {items.map((it, i) => {
            let d = i - active;
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
            const front = d === 0;
            return (
              <article
                key={it.myth}
                data-i={i}
                className={`bd-card md-card f-${FINISH[i % FINISH.length]} ${front ? 'is-front' : ''} ${front && revealed ? 'is-revealed' : ''}`}
                style={{ '--d': d, '--ad': Math.abs(d), zIndex: 10 - Math.abs(d) }}
                aria-hidden={!front}
              >
                <div className="md-lift">
                  {front && look !== 'envelope' && (
                    <div className="md-cardnav" onPointerDown={(e) => e.stopPropagation()}>
                      <button type="button" onClick={() => go(active - 1)} aria-label={t.prev}><Arrow d="M19 12H5M11 6l-6 6 6 6" /></button>
                      <span className="md-cardnav-dots" aria-hidden="true">
                        {items.map((x, k) => <i key={x.myth} className={k === active ? 'on' : ''} />)}
                      </span>
                      <button type="button" onClick={() => go(active + 1)} aria-label={t.next}><Arrow d="M5 12h14M13 6l6 6-6 6" /></button>
                    </div>
                  )}
                  {look === 'envelope' ? (
                    <div className="me">
                      <div className="me-back" />
                      <div className="me-letter">
                        <span className="me-fact-tag">{m.fact}</span>
                        <p className="me-fact">{it.fact.replace(/(\d) (m|mg|ml)\b/g, '$1\u00a0$2')}</p>
                        <svg className="me-ridge" viewBox="0 0 120 28" aria-hidden="true"><path d="M2 26 L30 10 L42 17 L60 3 L78 16 L90 11 L118 26" /><path d="M54 8 L60 3 L66 8" /></svg>
                      </div>
                      <div className="me-pocket"><i /></div>
                      <div className="me-flap">
                        <i className="me-flap-out" />
                        <i className="me-flap-in" />
                        <div className="me-myth">
                          <span className="md-tag is-myth">{m.myth}</span>
                          <h3>“{it.myth}”</h3>
                        </div>
                      </div>
                      <span className="me-seal" aria-hidden="true"><i /><i /></span>
                      {front && !revealed && (
                        <span className="md-timer" aria-hidden="true"><i key={`${active}-${auto}-${inView}`} className={auto && inView ? 'run' : ''} style={{ animationDuration: `${READ_MS}ms` }} /></span>
                      )}
                    </div>
                  ) : (
                  <div className="md-flip">
                    <div className="bd-card-in md-face md-front">
                      <div className="bd-top">
                        <Emblem />
                        <span className="bd-no">{String(i + 1).padStart(2, '0')}</span>
                      </div>
                      <span className="md-art"><RealIcon name={it.icon} size={46} /></span>
                      <div className="md-body">
                        <span className="md-tag is-myth"><Cross />{m.myth}</span>
                        <h3>“{it.myth}”</h3>
                      </div>
                      <span className="md-q" aria-hidden="true">?</span>
                      {front && !revealed && (
                        <span className="md-timer" aria-hidden="true"><i key={`${active}-${auto}-${inView}`} className={auto && inView ? 'run' : ''} style={{ animationDuration: `${READ_MS}ms` }} /></span>
                      )}
                      <svg className="bd-ridge" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M0 60 L0 42 L40 22 L70 36 L110 8 L150 34 L190 18 L230 40 L270 24 L300 34 L300 60 Z" />
                      </svg>
                    </div>
                    <div className="bd-card-in md-face md-back">
                      <div className="bd-top">
                        <Emblem />
                        <span className="bd-no">{String(i + 1).padStart(2, '0')}</span>
                      </div>
                      <span className="md-art"><RealIcon name="shield" size={46} /></span>
                      <div className="md-body">
                        <span className="md-tag is-fact"><Tick />{m.fact}</span>
                        <p className="md-fact">{it.fact}</p>
                      </div>
                      <span className="md-again">{t.again}</span>
                    </div>
                  </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
