import IngredientsHero from '@/components/IngredientsHero';
import Reveal from '@/components/Reveal';
import IngredientLibrary from '@/components/IngredientLibrary';
import { pageMeta } from '@/lib/seo';
import { pdpText } from '@/lib/pdp';
import { site } from '@/lib/site';
import { PHOTOS, AMOUNTS, CLAIMS, MORE } from '@/lib/ingredients';
import { LIBRARY, EXTRA, UI } from '@/lib/ingredient-library';

export const meta = (lang) => pageMeta('ingredients', lang, '/ingredients/');

export default function IngredientsView({ lang }) {
  const ui = UI[lang] || UI.en;
  const extra = EXTRA[lang] || EXTRA.en;
  const p = pdpText(lang);
  const more = MORE[lang] || {};
  // Product names in the visitor's language (Gummies, Drops, Capsules) from the shop menu.
  const shop = site[lang].menu[0].items;
  const names = [shop[3].label, shop[4].label, shop[5].label];
  const FORMULA = ['gummies', 'drops', 'capsules'];

  const items = LIBRARY.map((it) => {
    const k = it.key;
    const resin = p.inside.resin.find((x) => x.k === k);
    const formula = p.inside.formula[k];
    const ex = extra[k];
    const title = ex ? ex[0] : (resin ? resin.t : formula.t);
    const desc = ex ? ex[1] : (resin ? resin.d : formula.d);
    const amounts = AMOUNTS[k] ? Object.fromEntries(FORMULA.map((f, i) => [f, AMOUNTS[k][i]])) : null;
    return {
      key: k, cat: it.cat, products: it.products, title, desc,
      value: resin?.v || '', photo: PHOTOS[k], more: more[k], amounts,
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
    </>
  );
}
