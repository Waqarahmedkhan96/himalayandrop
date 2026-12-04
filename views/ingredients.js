import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import IngredientCards from '@/components/IngredientCards';
import { pageMeta } from '@/lib/seo';
import { pdpText } from '@/lib/pdp';
import { site } from '@/lib/site';
import { tr } from '@/lib/i18n';
import Im8Ingredients from '@/components/Im8Ingredients';
import { localizeProduct, demoProducts } from '@/lib/products';
import { IM8I, FLAVOURS, FLAVOUR_NAMES } from '@/lib/im8-ingredients';
import { COPY, MORE, PHOTOS, AMOUNTS, RESIN_ORDER, FORMULA_ORDER, CLAIMS } from '@/lib/ingredients';

export const meta = (lang) => pageMeta('ingredients', lang, '/ingredients/');

export default function IngredientsView({ lang }) {
  const c = tr(COPY, lang);
  const p = pdpText(lang);
  const more = MORE[lang] || {};
  // Product names in the visitor's language (Gummies, Drops, Capsules) from the shop menu.
  const shop = site[lang].menu[0].items;
  const names = [shop[3].label, shop[4].label, shop[5].label];
  const t = { more: c.more, back: c.back, perServing: p.facts.perServing };

  const resin = RESIN_ORDER.map((k) => {
    const r = p.inside.resin.find((x) => x.k === k);
    return { key: k, title: r.t, desc: r.d, value: r.v || '', photo: PHOTOS[k], more: more[k], rows: [], claims: [] };
  });
  const formula = FORMULA_ORDER.map((k) => {
    const f = p.inside.formula[k];
    return {
      key: k, title: f.t, desc: f.d, value: '', photo: PHOTOS[k], more: more[k],
      rows: AMOUNTS[k].map((a, i) => [names[i], a]),
      claims: (CLAIMS[k] || []).map((i) => `${names[2]}: ${p.facts.claims[i]}`),
    };
  });

  // IM8 version: one tab per product
  const im8 = IM8I[lang] || IM8I.en;
  const flav = FLAVOUR_NAMES[lang] || FLAVOUR_NAMES.en;
  const serving = (handle) => localizeProduct(demoProducts.find((x) => x.handle === handle), lang)?.formula?.serving || '';
  const tabs = [
    { key: 'resin', label: c.s1.eyebrow, href: '/products/shilajit-gold-resin/', serving: '', flavour: '', cards: resin.map((x) => ({ key: x.key, title: x.title, desc: x.desc, photo: x.photo, amount: x.value, more: x.more })) },
    ...[['gummies', 0, 'shilajit-gummies'], ['drops', 1, 'shilajit-drops'], ['capsules', 2, 'shilajit-capsules']].map(([key, i, handle]) => ({
      key, label: names[i], href: `/products/${handle}/`, serving: serving(handle), flavour: FLAVOURS[key] ? flav[FLAVOURS[key]] : '',
      cards: FORMULA_ORDER.map((k) => ({
        key: k, title: p.inside.formula[k].t, desc: p.inside.formula[k].d, photo: PHOTOS[k], amount: AMOUNTS[k][i], more: more[k],
        claim: key === 'capsules' && CLAIMS[k] ? CLAIMS[k].map((n) => p.facts.claims[n]).join(' ') : '',
      })),
    })),
  ];

  return (
    <>
      <div className="v-im8"><Im8Ingredients hero={{ eyebrow: im8.eyebrow, title: im8.title, accent: im8.accent, lead: im8.lead }} tabs={tabs} t={im8} /></div>
      <div className="v-classic">
      <PageHero {...c.hero} />
      <Reveal as="section" className="section tight-top">
        <div className="container">
          <header className="ig-head">
            <p className="eyebrow">{c.s1.eyebrow}</p>
            <h2>{c.s1.title}</h2>
          </header>
          <IngredientCards cards={resin} t={t} />
        </div>
      </Reveal>
      <Reveal as="section" className="section tight-top">
        <div className="container">
          <header className="ig-head">
            <p className="eyebrow">{c.s2.eyebrow}</p>
            <h2>{c.s2.title}</h2>
            <p>{c.s2.text}</p>
          </header>
          <IngredientCards cards={formula} t={t} />
          <p className="ig-credit">{c.credit}</p>
        </div>
      </Reveal>
      </div>
    </>
  );
}
