'use client';
// Ingredient library: pick a product, filter by category, jump by letter, open a card.
// Cards are prepared on the server in views/ingredients.js.
import { useMemo, useState } from 'react';
import { Card } from './IngredientCards';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const PRODUCTS = ['all', 'resin', 'gummies', 'drops', 'capsules'];
const CATS = ['all', 'shilajit', 'minerals', 'botanicals', 'amino'];
const first = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();

export default function IngredientLibrary({ items, ui, lang }) {
  const [prod, setProd] = useState('all');
  const [cat, setCat] = useState('all');
  const [letter, setLetter] = useState('');
  const latin = lang !== 'ar';

  const byFilters = useMemo(
    () => items.filter((i) => (prod === 'all' || i.products.includes(prod)) && (cat === 'all' || i.cat === cat)),
    [items, prod, cat]
  );
  const present = useMemo(() => new Set(byFilters.map((i) => first(i.title))), [byFilters]);
  const shown = latin && letter ? byFilters.filter((i) => first(i.title) === letter) : byFilters;
  const t = { more: ui.more, back: ui.back, perServing: ui.perServing };

  const pick = (setter) => (v) => { setter(v); setLetter(''); };

  return (
    <div className="il">
      <div className="il-row" role="group" aria-label={ui.products.all}>
        {PRODUCTS.map((k) => (
          <button key={k} type="button" className={`il-pill ${prod === k ? 'on' : ''}`} aria-pressed={prod === k} onClick={() => pick(setProd)(k)}>{ui.products[k]}</button>
        ))}
      </div>
      <div className="il-row il-small" role="group" aria-label={ui.cats.all}>
        {CATS.map((k) => (
          <button key={k} type="button" className={`il-pill ${cat === k ? 'on' : ''}`} aria-pressed={cat === k} onClick={() => pick(setCat)(k)}>{ui.cats[k]}</button>
        ))}
      </div>
      {latin && (
        <div className="il-az" role="group" aria-label={ui.az}>
          {LETTERS.map((l) => {
            const has = present.has(l);
            return (
              <button key={l} type="button" disabled={!has} aria-pressed={letter === l} className={letter === l ? 'on' : ''} onClick={() => setLetter(letter === l ? '' : l)}>{l}</button>
            );
          })}
        </div>
      )}

      <header className="il-head">
        <h2>{ui.h}</h2>
        <p>{ui.note}</p>
      </header>

      {shown.length ? (
        <div className="ig-grid">
          {shown.map((c) => {
            const amt = prod !== 'all' && c.amounts?.[prod] ? `${c.amounts[prod]} ${ui.perServing}` : c.value;
            return <Card key={c.key} c={{ ...c, value: amt || '' }} t={t} />;
          })}
        </div>
      ) : (
        <p className="il-empty">{ui.empty} <button type="button" onClick={() => { setProd('all'); setCat('all'); setLetter(''); }}>{ui.reset}</button></p>
      )}
      <p className="ig-credit">{ui.credit}</p>
    </div>
  );
}
