'use client';
// Footer. The top edge is a Himalayan ridge silhouette, and the divider above
// the small print is a gold mountain line that draws itself as you reach it.
import { useMemo, useRef, useState } from 'react';
import Link from './LLink';
import Logo from './Logo';
import CookieSettingsLink from './CookieSettingsLink';
import { site, SOCIAL } from '@/lib/site';
import { useLang } from './LangProvider';

const T = {
  en: {
    follow: 'Follow us',
    tagline: 'We source authentic Himalayan shilajit and thoughtfully craft wellness products inspired by Ayurvedic wisdom for your daily ritual.',
    disclaimer: 'Food supplement. Do not exceed the recommended daily dose. Food supplements should not be used as a substitute for a varied, balanced diet and a healthy lifestyle. Keep out of reach of children.',
    fda: 'These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.',
    rights: 'All rights reserved.',
  },
  da: {
    follow: 'Følg os',
    tagline: 'Vi henter autentisk himalaya-shilajit og skaber med omhu wellnessprodukter, inspireret af ayurvedisk visdom, til dit daglige ritual.',
    disclaimer: 'Kosttilskud. Den anbefalede daglige dosis bør ikke overskrides. Kosttilskud bør ikke anvendes som erstatning for en varieret og balanceret kost og en sund livsstil. Opbevares utilgængeligt for børn.',
    fda: 'Disse udsagn er ikke evalueret af Food and Drug Administration. Dette produkt er ikke beregnet til at diagnosticere, behandle, helbrede eller forebygge sygdomme.',
    rights: 'Alle rettigheder forbeholdes.',
  },
  de: {
    follow: 'Folge uns',
    tagline: 'Wir beziehen authentisches Himalaya-Shilajit und fertigen mit Sorgfalt Wellnessprodukte, inspiriert von ayurvedischer Weisheit, für dein tägliches Ritual.',
    disclaimer: 'Nahrungsergänzungsmittel. Die empfohlene tägliche Verzehrmenge nicht überschreiten. Nahrungsergänzungsmittel sind kein Ersatz für eine abwechslungsreiche und ausgewogene Ernährung und eine gesunde Lebensweise. Außerhalb der Reichweite von Kindern aufbewahren.',
    fda: 'Diese Aussagen wurden von der Food and Drug Administration nicht bewertet. Dieses Produkt ist nicht dazu bestimmt, Krankheiten zu diagnostizieren, zu behandeln, zu heilen oder zu verhindern.',
    rights: 'Alle Rechte vorbehalten.',
  },
  fr: {
    follow: 'Suivez-nous',
    tagline: 'Nous sélectionnons un shilajit authentique de l’Himalaya et créons avec soin des produits bien-être inspirés de la sagesse ayurvédique, pour votre rituel quotidien.',
    disclaimer: 'Complément alimentaire. Ne pas dépasser la dose journalière recommandée. Les compléments alimentaires ne doivent pas être utilisés comme substituts d’un régime alimentaire varié et équilibré et d’un mode de vie sain. Tenir hors de portée des jeunes enfants.',
    fda: 'Ces déclarations n’ont pas été évaluées par la Food and Drug Administration. Ce produit n’est pas destiné à diagnostiquer, traiter, guérir ou prévenir une maladie.',
    rights: 'Tous droits réservés.',
  },
  es: {
    follow: 'Síguenos',
    tagline: 'Obtenemos shilajit auténtico del Himalaya y elaboramos con esmero productos de bienestar inspirados en la sabiduría ayurvédica para tu ritual diario.',
    disclaimer: 'Complemento alimenticio. No superar la dosis diaria expresamente recomendada. Los complementos alimenticios no deben utilizarse como sustituto de una dieta variada y equilibrada y de un estilo de vida saludable. Mantener fuera del alcance de los niños más pequeños.',
    fda: 'Estas declaraciones no han sido evaluadas por la Food and Drug Administration. Este producto no está destinado a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.',
    rights: 'Todos los derechos reservados.',
  },
  ar: {
    follow: 'تابعنا',
    tagline: 'نحصل على الشيلاجيت الهيمالايي الأصيل ونصنع بعناية منتجات عافية مستوحاة من حكمة الأيورفيدا لطقسك اليومي.',
    disclaimer: 'مكمل غذائي. لا تتجاوز الجرعة اليومية الموصى بها. لا تُستخدم المكملات الغذائية بديلاً عن نظام غذائي متنوع ومتوازن ونمط حياة صحي. يُحفظ بعيداً عن متناول الأطفال.',
    fda: 'لم تقم إدارة الغذاء والدواء الأمريكية (FDA) بتقييم هذه البيانات. هذا المنتج غير مخصص لتشخيص أي مرض أو علاجه أو الشفاء منه أو الوقاية منه.',
    rights: 'جميع الحقوق محفوظة.',
  },
};
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { ridgePoints, toLine, toShape } from '@/lib/mountains';

function SocialIcon({ name }) {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21Z" />
      </svg>
    );
  }
  if (name === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.2 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.3-.4Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.3 2.3 1.6 3.8 3.9 4v2.6a6.8 6.8 0 0 1-3.8-1.2v5.9c0 3.6-2.6 6.2-6.1 6.2a6 6 0 0 1-6.1-6c0-3.6 3-6.3 6.8-5.9v2.8c-1.9-.3-3.9.8-3.9 3.1 0 1.8 1.4 3.1 3.1 3.1 1.9 0 3.2-1.3 3.2-3.6V3Z" />
    </svg>
  );
}

export default function Footer() {
  const root = useRef(null);
  // Phones: the link groups fold like an accordion. Shop starts open and stays open until the visitor closes it.
  const [open, setOpen] = useState({ 0: true });
  const lang = useLang();
  const t = T[lang];
  const { footer, legal } = site[lang];
  const { back, front, frontLine, divider } = useMemo(() => {
    const b = ridgePoints(101, 120, 105, 5, 1200, 0.3);
    const f = ridgePoints(202, 135, 80, 8, 1200, 0.3);
    return {
      back: toShape(b, 1200, 140),
      front: toShape(f, 1200, 140),
      frontLine: toLine(f),
      divider: toLine(ridgePoints(303, 46, 38, 7, 1200, 0.3)),
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      root.current.querySelectorAll('.draw').forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('svg'), start: 'top 95%', once: true } });
      });
      gsap.from('.footer-ridge .ridge-back', { yPercent: 30, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 95%', once: true } });
    },
    { scope: root }
  );

  return (
    <footer className="footer" ref={root}>
      <svg className="footer-ridge" viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path className="ridge-back" d={back} fill="#580f1b" />
        <path d={front} fill="#40010a" />
        <path className="draw" d={frontLine} fill="none" stroke="#cca25e" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="footer-body">
        <div className="container">
          <div className="footer-top">
            <div>
              <Logo size={28} />
              <p className="tagline">{t.tagline}</p>
              <div className="social" aria-label={t.follow}>
                <span className="social-label">{t.follow}</span>
                {SOCIAL.map((x) => (
                  <a key={x.key} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label} className={`social-${x.key}`}>
                    <SocialIcon name={x.key} />
                  </a>
                ))}
              </div>
            </div>
            <div className="footer-cols">
              {footer.map((col, i) => (
                <div className={`footer-col${open[i] ? ' is-open' : ''}`} key={col.title}>
                  <h3>
                    <button type="button" className="fc-head" aria-expanded={!!open[i]} aria-controls={`fc-${i}`} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}>
                      <span>{col.title}</span>
                      <i className="fc-sign" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="fc-links" id={`fc-${i}`}>
                    {col.links.map(([label, href]) => (
                      /^(https?:|mailto:)/.test(href)
                        ? <a key={label} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>
                        : <Link key={label} href={href}>{label}</Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <svg className="footer-divider" viewBox="0 0 1200 50" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path className="draw" d={divider} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>

          <p className="footer-fda">{t.fda}</p>
          <p className="disclaimer">{t.disclaimer}</p>
          {/* Payment icons: on the Shopify store the theme lists the enabled payment methods in #hd-pay. */}
          <div className="footer-pay" aria-label="Payment methods" ref={(el) => { const src = typeof document !== 'undefined' && document.getElementById('hd-pay'); if (el && src && !el.firstChild) el.innerHTML = src.innerHTML; }} />
          <div className="footer-bottom">
            <span suppressHydrationWarning><bdi dir="ltr">© 2019 Himalayan Drop.</bdi> {t.rights}</span>
            <span className="legal-links">{legal.map(([l, h]) => <Link key={l} href={h}>{l}</Link>)}<CookieSettingsLink /></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
