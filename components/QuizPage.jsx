'use client';
// The format quiz on its own page (/quiz/), one screen at a time, after Seed's DS-01 quiz:
// a slim top bar (step count, logo back to home, progress line), questions with multi-select
// cards, short info screens about shilajit and the six companion ingredients, and a matched
// product at the end. It covers the whole screen, so the site header and footer stay hidden.
// Answers stay in the browser.
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from './LLink';
import Logo from './Logo';
import { useLang } from './LangProvider';
import { pdpText } from '@/lib/pdp';
import { AMOUNTS, FORMULA_ORDER } from '@/lib/ingredients';
import { QZ, BASE, PRODUCTS, ORDER, FORMULA, STEPS } from '@/lib/quiz';

const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const Check = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" /></svg>;

export default function QuizPage() {
  const lang = useLang();
  const t = QZ[lang] || QZ.en;
  const b = BASE[lang] || BASE.en;
  const p = pdpText(lang);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(() => STEPS.map(() => []));
  const box = useRef(null);
  const total = STEPS.length;
  const cur = STEPS[step];

  useEffect(() => {
    document.documentElement.classList.add('qz-open');
    return () => document.documentElement.classList.remove('qz-open');
  }, []);
  useEffect(() => { box.current?.scrollTo?.(0, 0); }, [step]);

  const toggle = (j) => setAnswers((all) => {
    const next = [...all];
    const a = all[step];
    if (!cur.multi) next[step] = [j];
    else if (j === cur.none) next[step] = a.includes(j) ? [] : [j];
    else next[step] = a.includes(j) ? a.filter((x) => x !== j) : [...a.filter((x) => x !== cur.none), j];
    return next;
  });

  const ranked = useMemo(() => {
    const score = { resin: 0, drops: 0, gummies: 0, capsules: 0 };
    STEPS.forEach((s, i) => s.s && answers[i].forEach((j) => Object.entries(s.s[j] || {}).forEach(([k, v]) => { score[k] += v; })));
    return [...ORDER].sort((x, y) => score[y] - score[x]);
  }, [answers]);

  const canGo = !cur.q || answers[step].length > 0;
  const go = (n) => setStep(Math.max(0, Math.min(total - 1, n)));
  const restart = () => { setAnswers(STEPS.map(() => [])); setStep(0); };

  const formulaName = (k) => p.inside.formula[k]?.t || k;
  const resinFact = (k) => p.inside.resin.find((x) => x.k === k);

  let body = null;
  if (cur.q) {
    const [h, sub, opts] = t.q[cur.q];
    body = (
      <>
        <h1 className="qz-h">{h}</h1>
        <p className="qz-sub">{sub || (cur.multi ? t.all : t.one)}</p>
        <div className="qz-opts" role="group" aria-label={h}>
          {opts.map((o, j) => {
            const on = answers[step].includes(j);
            return (
              <button key={o} type="button" className={`qz-opt${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => toggle(j)}>
                {on && <Check />}<span>{o}</span>
              </button>
            );
          })}
        </div>
      </>
    );
  } else if (cur.info === 'meet') {
    body = (
      <>
        <h1 className="qz-h">{t.meet.h}<br /><mark>{t.meet.hl}</mark></h1>
        <p className="qz-sub">{t.meet.p}</p>
        <div className="qz-card qz-meet">
          <img src={PRODUCTS.resin.img} alt={b.f.resin[0]} />
          <ul>
            {['origin', 'fulvic', 'minerals'].map((k) => { const f = resinFact(k); return f && (
              <li key={k}><Check /><span><b>{f.v ? `${f.v} · ${f.t}` : f.t}</b>{f.d}</span></li>
            ); })}
          </ul>
        </div>
      </>
    );
  } else if (cur.info === 'inside') {
    body = (
      <>
        <h1 className="qz-h">{t.inside.h}</h1>
        <p className="qz-sub">{t.inside.p}</p>
        <div className="qz-card qz-table-wrap">
          <table className="qz-table">
            <thead><tr><th scope="col">{t.inside.col}</th>{FORMULA.map((f) => <th key={f} scope="col">{b.f[f][0]}</th>)}</tr></thead>
            <tbody>
              {FORMULA_ORDER.map((k) => (
                <tr key={k}><th scope="row">{formulaName(k)}</th>{AMOUNTS[k].map((a, i) => <td key={i}>{a}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="qz-foot-note">{t.inside.foot}</p>
      </>
    );
  } else if (cur.info === 'stack') {
    body = (
      <>
        <h1 className="qz-h">{t.stack.h}</h1>
        <div className="qz-card qz-stack">
          <div className="qz-stack-head"><span /><b>{t.stack.us}</b><span>{t.stack.them}</span></div>
          {t.stack.rows.map((r) => (
            <div className="qz-stack-row" key={r}><span>{r}</span><i className="on" aria-label="✓" /><i aria-label="–" /></div>
          ))}
        </div>
        <p className="qz-foot-note">{t.stack.foot}</p>
      </>
    );
  } else {
    const k = ranked[0];
    const k2 = ranked[1];
    const f = b.f[k];
    const fi = FORMULA.indexOf(k);
    const rows = fi >= 0 ? FORMULA_ORDER.map((x) => [formulaName(x), AMOUNTS[x][fi]]) : p.facts.resinRows;
    body = (
      <>
        <h1 className="qz-h">{t.res.h} <mark>{f[0]}</mark>.</h1>
        <div className="qz-card qz-result">
          <div className="qz-res-img"><img src={PRODUCTS[k].img} alt={f[0]} /></div>
          <div className="qz-res-copy">
            <p className="qz-label">{t.res.why}</p>
            <ul className="qz-why">{f[1].map((w) => <li key={w}><Check /><span>{w}</span></li>)}</ul>
            <div className="qz-res-ctas">
              <Link href={`/products/${PRODUCTS[k].handle}/`} className="qz-btn qz-btn-main">{fill(b.shop, { x: f[0] })}</Link>
              {k === 'resin' && <Link href={`/products/${PRODUCTS.resin.alt}/`} className="qz-link">{fill(b.orResin, { x: b.silver })}</Link>}
            </div>
          </div>
        </div>
        <div className="qz-card qz-inside">
          <p className="qz-label">{t.res.inside}</p>
          {fi < 0 && <p className="qz-sub">{t.res.pure}</p>}
          <dl>{rows.map(([n, a]) => <div key={n}><dt>{n}</dt><dd>{a}</dd></div>)}</dl>
          {k === 'capsules' && (
            <>
              <p className="qz-label qz-claims-h">{t.res.claims}</p>
              <ul className="qz-claims">{p.facts.claims.map((c) => <li key={c}>{c}</li>)}</ul>
            </>
          )}
        </div>
        <p className="qz-also">{b.also} <Link href={`/products/${PRODUCTS[k2].handle}/`}>{b.f[k2][0]}</Link></p>
        <p className="qz-foot-note">{b.note}</p>
      </>
    );
  }

  const last = step === total - 1;
  return (
    <div className="qz" ref={box} data-lenis-prevent>
      <header className="qz-top">
        <span className="qz-count">{fill(t.of, { n: step + 1, t: total })}</span>
        <Logo size={24} />
        <span aria-hidden="true" />
        <div className="qz-bar" aria-hidden="true"><span style={{ width: `${((step + 1) / total) * 100}%` }} /></div>
      </header>
      <div className="qz-body" key={step}>{body}</div>
      <footer className="qz-foot">
        <div className="qz-foot-in">
          {step > 0 && <button type="button" className="qz-btn qz-btn-ghost" onClick={() => go(step - 1)}>{b.back}</button>}
          {last
            ? <button type="button" className="qz-btn qz-btn-main" onClick={restart}>{b.retake}</button>
            : <button type="button" className="qz-btn qz-btn-main" disabled={!canGo} onClick={() => go(step + 1)}>{b.cont}</button>}
        </div>
      </footer>
    </div>
  );
}
