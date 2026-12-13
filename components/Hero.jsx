'use client';
// Hero: "The Skardu Collection" — the full range on a stepped sandstone podium in a burgundy studio,
// with a carved wave relief on the right. Copy sits on the left; the shop button sits
// directly under it.
import '@fontsource/cinzel/latin-500.css';
import '@fontsource/cinzel/latin-600.css';
import { useRef } from 'react';
import Link from './LLink';
import { useT } from './LangProvider';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { Arrow } from './Arrow';

export const T_NEW = {
  en: { eyebrow: 'The Skardu Collection', a1: 'Feel the', b1: 'Energy', a2: 'Live the', b2: 'Difference', lead: 'Authentic Himalayan Shilajit', lead2: 'Hand-harvested at 5,000 m · 100% Natural', shop: 'Shop Premium Shilajit', alt: 'Himalayan Drop shilajit collection: capsules, gummies, drops and two resin jars on a stepped sandstone podium' },
  da: { eyebrow: 'Skardu-kollektionen', a1: 'Mærk', b1: 'energien', a2: 'Lev', b2: 'forskellen', lead: 'Autentisk Himalaya-shilajit', lead2: 'Håndhøstet i 5.000 m højde · 100% naturlig', shop: 'Shop premium shilajit', alt: 'Himalayan Drop shilajit kollektion: kapsler, vingummi, dråber og to krukker resin på trappede sandsten' },
  de: { eyebrow: 'Die Skardu-Kollektion', a1: 'Spüre die', b1: 'Energie', a2: 'Lebe den', b2: 'Unterschied', lead: 'Authentisches Himalaya-Shilajit', lead2: 'Handgeerntet auf 5.000 m · 100 % natürlich', shop: 'Premium-Shilajit shoppen', alt: 'Himalayan Drop Shilajit-Kollektion: Kapseln, Gummies, Tropfen und zwei Harzgläser auf gestuftem Sandstein' },
  fr: { eyebrow: 'La collection Skardu', a1: 'Ressentez', b1: 'l’énergie', a2: 'Vivez la', b2: 'différence', lead: 'Shilajit authentique de l’Himalaya', lead2: 'Récolté à la main à 5 000 m · 100 % naturel', shop: 'Découvrir le shilajit premium', alt: 'Collection de shilajit Himalayan Drop : gélules, gommes, gouttes et deux pots de résine sur des grès étagés' },
  es: { eyebrow: 'La colección Skardu', a1: 'Siente la', b1: 'energía', a2: 'Vive la', b2: 'diferencia', lead: 'Shilajit auténtico del Himalaya', lead2: 'Recolectado a mano a 5.000 m · 100 % natural', shop: 'Comprar shilajit premium', alt: 'Colección de shilajit Himalayan Drop: cápsulas, gominolas, gotas y dos tarros de resina sobre arenisca escalonada' },
  ar: { eyebrow: 'مجموعة سكردو', a1: 'اشعر', b1: 'بالطاقة', a2: 'عِش', b2: 'الفرق', lead: 'شيلاجيت هيمالايا أصيل', lead2: 'محصود يدويًا على ارتفاع 5000 م · طبيعي 100%', shop: 'تسوّق الشيلاجيت الفاخر', alt: 'مجموعة شيلاجيت Himalayan Drop: كبسولات وعلكات وقطرات وبرطمانا راتنج على حجر رملي متدرج' },
  ur: { eyebrow: 'سکردو کلیکشن', a1: 'محسوس کریں', b1: 'توانائی', a2: 'جیئیں', b2: 'فرق', lead: 'مستند ہمالیائی شلاجیت', lead2: '5,000 میٹر پر ہاتھ سے چُنا گیا · 100% قدرتی', shop: 'پریمیم شلاجیت خریدیں', alt: 'Himalayan Drop شلاجیت کلیکشن: کیپسول، گمیز، ڈراپس اور ریزن کے دو جار سیڑھی نما پتھر پر' },
};

export default function Hero() {
  const root = useRef(null);
  const t = useT(T_NEW);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.3 } })
        .from('.hs-art', { scale: 1.04, opacity: 0, duration: 1.6 })
        .from('.hs-copy > *', { y: 22, opacity: 0, stagger: 0.09, clearProps: 'transform,opacity' }, 0.25);
    },
    { scope: root }
  );

  return (
    <section className="hero is-skardu" ref={root}>
      <div className="hero-card hs-card">
        <picture className="hs-art">
          <source media="(max-width: 767px)" srcSet="/images/hero/skardu-m.webp" width="1000" height="865" />
          <img src="/images/hero/skardu.webp" alt={t.alt} width="1600" height="900" fetchPriority="high" />
        </picture>

        <div className="hs-copy">
          <p className="hs-eyebrow">{t.eyebrow}</p>
          <h1 className="hs-title">
            <span className="hs-sm">{t.a1}</span>
            <span className="hs-big">{t.b1}</span>
            <span className="hs-sm">{t.a2}</span>
            <span className="hs-big">{t.b2}</span>
          </h1>
          <span className="hs-rule" aria-hidden="true" />
          <p className="hs-lead">{t.lead}</p>
          <p className="hs-lead2">{t.lead2}</p>
          <div className="hero-ctas hs-ctas">
            <Link href="/#collection" className="btn hero-btn">
              {t.shop} <Arrow size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
