'use client';
// Product page lab sections.
//  · LabSpotlight: the measured fulvic acid figure as one big number, the pack in front of it and an
//    example report card tilted over the corner.
//  · HeavyMetals: one metal per tab (lead, cadmium, mercury) in the same burgundy tabbed layout as the
//    certificates section on the home page.
// Figures come from lib/labdata.js and are PLACEHOLDERS until the real batch report is entered there.
import { useRef, useState } from 'react';
import Link from './LLink';
import { Arrow } from './Arrow';
import { useLang } from './LangProvider';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { usePdp, useFulvic } from './OriginContext';
import { pdpText } from '@/lib/pdp';
import { LAB } from '@/lib/labdata';
import { LANGS } from '@/lib/i18n';

const nf = (lang, n, d = 1) =>
  new Intl.NumberFormat(`${LANGS[lang]?.locale || 'en-GB'}-u-nu-latn`, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);

const HM = {
  en: { eyebrow: 'Heavy metal screening', h: 'Far below', hg: 'EU limits.', measured: 'Measured', report: 'View lab report', rep: 'Lab report' },
  da: { eyebrow: 'Screening for tungmetaller', h: 'Langt under', hg: 'EU-grænserne.', measured: 'Målt', report: 'Se laboratorierapport', rep: 'Laboratorierapport' },
  de: { eyebrow: 'Schwermetall-Prüfung', h: 'Weit unter den', hg: 'EU-Grenzwerten.', measured: 'Gemessen', report: 'Laborbericht ansehen', rep: 'Laborbericht' },
  fr: { eyebrow: 'Contrôle des métaux lourds', h: 'Très en dessous des', hg: 'limites de l’UE.', measured: 'Mesuré', report: 'Voir le rapport de laboratoire', rep: 'Rapport de laboratoire' },
  es: { eyebrow: 'Control de metales pesados', h: 'Muy por debajo de los', hg: 'límites de la UE.', measured: 'Medido', report: 'Ver informe de laboratorio', rep: 'Informe de laboratorio' },
  ar: { eyebrow: 'فحص المعادن الثقيلة', h: 'أقل بكثير من', hg: 'حدود الاتحاد الأوروبي.', measured: 'القياس', report: 'عرض تقرير المختبر', rep: 'تقرير المختبر' },
};

const NAMES = {
  'shilajit-gold-resin': { en: 'Himalayan Gold Edition', da: 'Himalayan Gold Edition' },
  'shilajit-silver-resin': { en: 'Premium Skardu', da: 'Premium Skardu' },
  'shilajit-gummies': { en: 'Gold Edition Gummies', da: 'Gold Edition Gummies' },
  'shilajit-drops': { en: 'Elderberry Drops', da: 'Drops med hyldebær' },
  'shilajit-capsules': { en: 'Daily Capsules', da: 'Daglige kapsler' },
};
const WIDE = ['shilajit-gold-resin', 'shilajit-silver-resin'];

export function LabSpotlight({ product }) {
  const fulvic = useFulvic();
  const lang = useLang();
  const t = usePdp(lang).lab;
  const root = useRef(null);
  const num = useRef(null);
  const date = new Intl.DateTimeFormat(`${LANGS[lang]?.locale || 'en-GB'}-u-nu-latn`, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(LAB.date));
  const name = (NAMES[product.handle] || {})[lang] || (NAMES[product.handle] || {}).en || '';
  const wide = WIDE.includes(product.handle);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const o = { v: 0 };
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 72%', once: true } });
      tl.from('.lr-copy > *', { y: 22, opacity: 0, stagger: 0.07, duration: 1, ease: 'expo.out' })
        .to(o, { v: fulvic, duration: 2, ease: 'power3.out', onUpdate: () => { if (num.current) num.current.textContent = nf(lang, o.v); } }, 0.1)
        .from('.lr-jar', { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out' }, 0.2)
        .from('.lr-report', { y: 40, x: -20, rotate: -12, opacity: 0, duration: 1.3, ease: 'expo.out' }, 0.4);
    },
    { scope: root }
  );

  const rows = [
    [t.result, <bdi dir="ltr" key="r">{nf(lang, fulvic)} ± {nf(lang, LAB.fulvicMargin)} % {t.fulvicLabel}</bdi>],
    [t.method, LAB.method],
    [t.lab, t.labName],
    [t.report, <bdi dir="ltr" key="n">{LAB.report} · {date}</bdi>],
  ];

  return (
    <section className="section lr" ref={root} id="lab">
      <div className="lr-card">
        <div className="lr-stage">
          <div className="lr-big" aria-label={`${nf(lang, fulvic)}% ${t.fulvicLabel}`}>
            <strong aria-hidden="true"><span ref={num}>{nf(lang, fulvic)}</span><small>%</small></strong>
          </div>
          <img className={`lr-jar${wide ? ' is-wide' : ''}`} src={product.image} alt={name} loading="lazy" />
          <div className="lr-report" aria-hidden="true">
            <b className="lr-rh">{HM[lang]?.rep || HM.en.rep}</b>
            <span className="lr-rn"><bdi>{LAB.report}</bdi></span>
            <dl>
              <div><dt>{t.fulvicLabel}</dt><dd><bdi dir="ltr">{nf(lang, fulvic)} %</bdi></dd></div>
              <div><dt>{t.method}</dt><dd>{LAB.method}</dd></div>
            </dl>
            <i className="lr-ex">{t.example}</i>
          </div>
          <span className="lr-chip">{name}</span>
        </div>
        <div className="lr-copy">
          <p className="lr-eyebrow"><i aria-hidden="true" /> {t.eyebrow}</p>
          <h2><span>{t.h}</span> <em>{t.hg}</em></h2>
          <p className="lr-lead">{t.p}</p>
          <dl className="lr-spec">
            {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
          <p className="lr-note">{t.example}</p>
          <Link href="/lab-results/" className="btn gold">{t.cta} <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}

export function HeavyMetals() {
  const lang = useLang();
  const t = usePdp(lang).lab;
  const h = HM[lang] || HM.en;
  const [i, setI] = useState(0);
  const m = LAB.metals[i];
  const share = Math.max(2, Math.round((m.value / m.limit) * 100));
  const key = (e, k) => {
    const n = LAB.metals.length;
    if (e.key === 'ArrowRight') { e.preventDefault(); setI((k + 1) % n); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setI((k + n - 1) % n); }
  };
  return (
    <section id="heavy-metals" className="ct hm" aria-label={`${h.h} ${h.hg}`}>
      <div className="ct-in">
        <header className="ct-top">
          <div>
            <p className="ct-eyebrow">{h.eyebrow}</p>
            <h2>{h.h} <em>{h.hg}</em></h2>
          </div>
          <div className="ct-tabs" role="tablist" aria-label={h.eyebrow}>
            {LAB.metals.map((x, k) => (
              <button key={x.key} type="button" role="tab" aria-selected={i === k} tabIndex={i === k ? 0 : -1} className="ct-tab" onClick={() => setI(k)} onKeyDown={(e) => key(e, k)}>
                <b className="hm-sym">{x.sym}</b>
                <span>{t.metals[x.key]}</span>
              </button>
            ))}
          </div>
        </header>
        <div className="ct-body" role="tabpanel">
          <div className="ct-copy">
            <p className="ct-idx"><b>0{i + 1}</b><span>/ 0{LAB.metals.length}</span></p>
            <p className="ct-ring">{t.ofLimit(share)}</p>
            <h3>{t.metals[m.key]}</h3>
            <p className="ct-desc">{t.metalsP}</p>
            <Link className="ct-more" href="/lab-results/">{h.report}</Link>
          </div>
          <div className="ct-show">
            <div className="ct-frame">
              <div className="ct-mat">
                <div className="hm-paper">
                  <span className="hm-k">{h.measured}</span>
                  <b className="hm-s">{m.sym}</b>
                  <strong className="hm-v"><bdi dir="ltr">{nf(lang, m.value, m.value < 0.1 ? 3 : 2)}</bdi><small> mg/kg</small></strong>
                  <div className="hm-bar" role="img" aria-label={t.ofLimit(share)}><span style={{ width: `${share}%` }} /></div>
                  <span className="hm-lim">{t.limit}: <bdi dir="ltr">{nf(lang, m.limit, m.limit < 1 ? 2 : 1)} mg/kg</bdi></span>
                </div>
              </div>
            </div>
            <p className="ct-cap">{t.example} · <bdi>{LAB.report}</bdi></p>
          </div>
        </div>
      </div>
    </section>
  );
}
