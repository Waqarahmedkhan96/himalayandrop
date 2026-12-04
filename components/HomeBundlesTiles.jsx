'use client';
// Home page bundles, tile layout: one large tile for the featured set and two smaller tiles for the
// others. Big type, big pack shots, one price per tile. Each tile links to the set on the bundles page.
import Link from './LLink';
import { useT } from './LangProvider';
import { formatMoney } from '@/lib/shopify';

const T = {
  en: { h: ['Sets that', 'cost less together.'], all: 'See all sets', save: (m) => `You save ${m}`, trust: ['60-day money-back guarantee', 'Tracked shipping from Denmark', 'Every set arrives in one box'] },
  da: { h: ['Sæt, der koster', 'mindre sammen.'], all: 'Se alle sæt', save: (m) => `Du sparer ${m}`, trust: ['60 dages penge-tilbage-garanti', 'Sporbar forsendelse fra Danmark', 'Hvert sæt kommer i én æske'] },
  de: { h: ['Sets, die zusammen', 'weniger kosten.'], all: 'Alle Sets ansehen', save: (m) => `Du sparst ${m}`, trust: ['60 Tage Geld-zurück-Garantie', 'Versand aus Dänemark mit Tracking', 'Jedes Set kommt in einer Box'] },
  fr: { h: ['Des coffrets qui coûtent', 'moins ensemble.'], all: 'Tous les coffrets', save: (m) => `Vous économisez ${m}`, trust: ['Garantie remboursé 60 jours', 'Expédition suivie depuis le Danemark', 'Chaque coffret arrive en une seule boîte'] },
  es: { h: ['Packs que cuestan', 'menos juntos.'], all: 'Ver todos los packs', save: (m) => `Ahorras ${m}`, trust: ['Garantía de devolución de 60 días', 'Envío con seguimiento desde Dinamarca', 'Cada pack llega en una sola caja'] },
  ar: { h: ['مجموعات أقل تكلفة', 'عند شرائها معاً.'], all: 'كل المجموعات', save: (m) => `توفّر ${m}`, trust: ['ضمان استرداد المال لمدة 60 يوماً', 'شحن متتبَّع من الدنمارك', 'تصل كل مجموعة في صندوق واحد'] },
};

const Go = () => (
  <span className="ht-go" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
  </span>
);

export default function HomeBundlesTiles({ bundles, heading }) {
  const t = useT(T);
  const h = heading || t.h;
  const first = Math.max(0, bundles.findIndex((b) => b.featured));
  const ordered = [bundles[first], ...bundles.filter((_, i) => i !== first)];
  const tone = ['f', 'c', 'g'];
  return (
    <section className="hb ht" id="bundles-top">
      <div className="ht-in">
        <header className="ht-head">
          <h2>{h[0]} <br className="ht-br" />{h[1]}</h2>
          <Link href="/bundles/" className="ht-all">{t.all}</Link>
        </header>
        <div className="ht-grid">
          {ordered.map((b, i) => {
            const money = (n) => formatMoney(n, b.currency || 'DKK');
            const diff = b.compareAt > b.amount ? b.compareAt - b.amount : 0;
            return (
              <Link key={b.handle} href={`/bundles/#${b.handle}`} className={`ht-tile ht-${tone[i] || 'c'}`}>
                <Go />
                <div className="ht-top">
                  {b.badge && <span className="ht-pill">{b.badge}</span>}
                  <h3>{b.name}</h3>
                  <p>{b.tagline}</p>
                </div>
                <div className="ht-price">
                  <strong>{b.amount != null ? money(b.amount) : ''}</strong>
                  {i === 0 && diff > 0 && <span className="ht-save">{t.save(money(diff))}</span>}
                </div>
                <img src={b.jars || b.image} alt="" loading="lazy" decoding="async" />
              </Link>
            );
          })}
        </div>
        <ul className="ht-trust">{t.trust.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </section>
  );
}
