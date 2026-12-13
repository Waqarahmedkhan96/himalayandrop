'use client';
// Hero: the full range on a carved sandstone podium against red canyon rock.
// Copy, rating, shop button and lab note on the left.
import { useRef } from 'react';
import Link from './LLink';
import { useT } from './LangProvider';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { Arrow } from './Arrow';
import RatingLine from './RatingLine';

export const T_NEW = {
  en: { l1: 'Feel the energy', l2: 'Live the difference.', lead: 'Authentic Himalayan Shilajit', lead2: 'Hand-harvested at 5,000 m · 100% Natural', shop: 'Shop Premium Shilajit', lab: '3rd-Party Lab Tested', quiz: 'Find your format: 60-second quiz', alt: 'Himalayan Drop shilajit collection: capsules, gummies, drops and two resin jars on a stone pedestal' },
  da: { l1: 'Mærk energien', l2: 'Lev forskellen.', lead: 'Autentisk Himalaya-shilajit', lead2: 'Håndhøstet i 5.000 m højde · 100% naturlig', shop: 'Shop premium shilajit', lab: 'Testet af uafhængigt laboratorium', quiz: 'Find din form: quiz på 60 sekunder', alt: 'Himalayan Drop shilajit kollektion: kapsler, vingummi, dråber og to krukker resin på en stensokkel' },
  de: { l1: 'Spüre die Energie', l2: 'Lebe den Unterschied.', lead: 'Authentisches Himalaya-Shilajit', lead2: 'Handgeerntet auf 5.000 m · 100 % natürlich', shop: 'Premium-Shilajit shoppen', lab: 'Von unabhängigem Labor geprüft', quiz: 'Finde deine Form: 60-Sekunden-Quiz', alt: 'Himalayan Drop Shilajit-Kollektion: Kapseln, Gummies, Tropfen und zwei Harzgläser auf einem Steinsockel' },
  fr: { l1: 'Ressentez l’énergie', l2: 'Vivez la différence.', lead: 'Shilajit authentique de l’Himalaya', lead2: 'Récolté à la main à 5 000 m · 100 % naturel', shop: 'Découvrir le shilajit premium', lab: 'Testé par un laboratoire indépendant', quiz: 'Trouvez votre format : quiz de 60 secondes', alt: 'Collection de shilajit Himalayan Drop : gélules, gommes, gouttes et deux pots de résine sur un socle en pierre' },
  es: { l1: 'Siente la energía', l2: 'Vive la diferencia.', lead: 'Shilajit auténtico del Himalaya', lead2: 'Recolectado a mano a 5.000 m · 100 % natural', shop: 'Comprar shilajit premium', lab: 'Analizado por un laboratorio independiente', quiz: 'Encuentra tu formato: test de 60 segundos', alt: 'Colección de shilajit Himalayan Drop: cápsulas, gominolas, gotas y dos tarros de resina sobre un pedestal de piedra' },
  ar: { l1: 'اشعر بالطاقة', l2: 'عِش الفرق.', lead: 'شيلاجيت هيمالايا أصيل', lead2: 'محصود يدويًا على ارتفاع 5000 م · طبيعي 100%', shop: 'تسوّق الشيلاجيت الفاخر', lab: 'مفحوص في مختبر مستقل', quiz: 'اكتشف الشكل المناسب لك: اختبار في 60 ثانية', alt: 'مجموعة شيلاجيت Himalayan Drop: كبسولات وعلكات وقطرات وبرطمانا راتنج على قاعدة حجرية' },
  ur: { l1: 'توانائی محسوس کریں', l2: 'فرق کو جیئیں۔', lead: 'مستند ہمالیائی شلاجیت', lead2: '5,000 میٹر پر ہاتھ سے چُنا گیا · 100% قدرتی', shop: 'پریمیم شلاجیت خریدیں', lab: 'آزاد لیب سے جانچا گیا', quiz: 'اپنا فارمیٹ تلاش کریں: 60 سیکنڈ کوئز', alt: 'Himalayan Drop شلاجیت کلیکشن: کیپسول، گمیز، ڈراپس اور ریزن کے دو جار پتھر کے اسٹینڈ پر' },
};

export default function HeroSkardu({ children }) {
  const root = useRef(null);
  const t = useT(T_NEW);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.3 } })
        .from('.hs-art', { scale: 1.03, opacity: 0, duration: 1.6 })
        .from('.hs-copy > *', { y: 22, opacity: 0, stagger: 0.08, clearProps: 'transform,opacity' }, 0.25);
    },
    { scope: root }
  );

  return (
    <section className="hero is-skardu" ref={root}>
      <div className="hero-card hs-card">
        <picture className="hs-art">
          <source media="(max-width: 767px)" srcSet="/images/hero/skardu-m.webp" width="1000" height="746" />
          <img src="/images/hero/skardu.webp" alt={t.alt} width="1881" height="836" fetchPriority="high" />
        </picture>

        <div className="hs-copy">
          <RatingLine className="hero-rate hs-rate" />
          <h1 className="hs-title">
            <span className="sr-only">{t.lead}: </span>
            <span className="hs-l1">{t.l1}</span>
            <em className="hs-l2">{t.l2}</em>
          </h1>
          <span className="hs-rule" aria-hidden="true" />
          <p className="hs-lead">{t.lead}</p>
          <p className="hs-lead2">{t.lead2}</p>
          <div className="hero-ctas hs-ctas">
            <Link href="/#collection" className="btn hero-btn">
              {t.shop} <Arrow size={16} />
            </Link>
          </div>
          <Link href="/#quiz" className="hs-lab hs-quiz">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6" /><path d="M12 17h.01" /></svg>
            <span>{t.quiz}</span>
          </Link>
        </div>
        {children}
      </div>
    </section>
  );
}
