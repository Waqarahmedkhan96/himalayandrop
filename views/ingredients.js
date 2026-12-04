import IngredientsHero from '@/components/IngredientsHero';
import Reveal from '@/components/Reveal';
import IngredientLibrary from '@/components/IngredientLibrary';
import { pageMeta } from '@/lib/seo';
import { pdpText } from '@/lib/pdp';
import { site } from '@/lib/site';
import IngredientsFaq from '@/components/IngredientsFaq';
import HomeBundlesTiles from '@/components/HomeBundlesTiles';
import { T as FAQ } from '@/views/faq';
import { getTop3 } from '@/lib/top-bundles';
import { PHOTOS, AMOUNTS, CLAIMS, MORE } from '@/lib/ingredients';
import { LIBRARY, NAMES, KIND, UI } from '@/lib/ingredient-library';

export const meta = (lang) => pageMeta('ingredients', lang, '/ingredients/');

const FAQ_UI = {
  en: { title: 'FAQs', cta: 'Explore all FAQs', bundles: ['Every ingredient,', 'one ritual.'] },
  da: { title: 'FAQ', cta: 'Se alle spørgsmål', bundles: ['Alle ingredienser,', 'ét ritual.'] },
  de: { title: 'FAQ', cta: 'Alle Fragen ansehen', bundles: ['Alle Inhaltsstoffe,', 'ein Ritual.'] },
  fr: { title: 'FAQ', cta: 'Toutes les questions', bundles: ['Tous les ingrédients,', 'un seul rituel.'] },
  es: { title: 'Preguntas frecuentes', cta: 'Ver todas las preguntas', bundles: ['Todos los ingredientes,', 'un solo ritual.'] },
  ar: { title: 'الأسئلة الشائعة', cta: 'كل الأسئلة', bundles: ['كل المكونات،', 'طقس واحد.'] },
};
// Questions about ingredients, taken from the main FAQ page so the answers stay the same everywhere:
// what is in the resin, what is in the gummies/drops/capsules, where it comes from, how to tell it is real.
const FAQ_PICK = [5, 4, 1, 2];

export default async function IngredientsView({ lang }) {
  const top3 = await getTop3(lang);
  const fq = FAQ_UI[lang] || FAQ_UI.en;
  const faqItems = FAQ_PICK.map((i) => (FAQ[lang] || FAQ.en).groups[0].items[i]);
  const ui = UI[lang] || UI.en;
  const names2 = NAMES[lang] || NAMES.en;
  const kind = KIND[lang] || KIND.en;
  const p = pdpText(lang);
  const more = MORE[lang] || {};
  // Product names in the visitor's language (Gummies, Drops, Capsules) from the shop menu.
  const shop = site[lang].menu[0].items;
  const names = [shop[3].label, shop[4].label, shop[5].label];
  const FORMULA = ['gummies', 'drops', 'capsules'];

  const fulvic = p.inside.resin.find((x) => x.k === 'fulvic');
  const origin = p.inside.resin.find((x) => x.k === 'origin');
  const items = LIBRARY.map((it) => {
    const k = it.key;
    const resin = p.inside.resin.find((x) => x.k === k);
    const formula = p.inside.formula[k];
    const own = it.el && names2[k]; // minerals that have no product-page text
    const title = own ? names2[k] : (resin ? resin.t : formula.t);
    const desc = own ? kind[it.kind === 'major' ? 0 : 1] : (resin ? resin.d : formula.d);
    const amounts = AMOUNTS[k] ? Object.fromEntries(FORMULA.map((f, i) => [f, AMOUNTS[k][i]])) : null;
    return {
      key: k, cat: it.cat, products: it.products, title, desc,
      value: '', photo: PHOTOS[k], el: it.el, more: k === 'shilajit' ? [more.shilajit, `${fulvic.t} ${fulvic.v}: ${fulvic.d}`, origin.d].filter(Boolean).join(' ') : more[k], amounts,
      rows: AMOUNTS[k] ? AMOUNTS[k].map((a, i) => [names[i], a]) : [],
      claims: (CLAIMS[k] || []).map((i) => `${names[2]}: ${p.facts.claims[i]}`),
    };
  }).sort((a, b) => a.title.localeCompare(b.title, lang));

  return (
    <>
      <IngredientsHero lang={lang} />
      <Reveal as="section" className="section tight-top">
        <div className="container">
          <IngredientLibrary items={items} ui={ui} lang={lang} />
        </div>
      </Reveal>
      <IngredientsFaq title={fq.title} items={faqItems} cta={fq.cta} href="/faq/" image="/images/hero-resin-maroon.webp" />
      <HomeBundlesTiles bundles={top3} heading={fq.bundles} />
    </>
  );
}
