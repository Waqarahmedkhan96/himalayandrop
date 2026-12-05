'use client';
// Home products: "Shelf" (arched alcoves) and "Compact" cards, one switch. Shelf is shown first; the choice is remembered.
import { useEffect, useState } from 'react';
import { useT } from './LangProvider';
import CollectionGallery from './CollectionGallery';
import HomeProducts from './HomeProducts';

const T = {
  en: { label: 'Product view', shelf: 'Shelf', compact: 'Compact' },
  da: { label: 'Produktvisning', shelf: 'Hylde', compact: 'Kompakt' },
};

export default function HomeProductsSwitch({ products }) {
  const t = useT(T);
  const [ver, setVer] = useState('shelf');
  useEffect(() => { try { if (localStorage.getItem('products-ver') === 'compact') setVer('compact'); } catch (e) {} }, []);
  const pick = (v) => { setVer(v); try { localStorage.setItem('products-ver', v); } catch (e) {} };
  return (
    <div className="hps-wrap">
      {ver === 'shelf' ? <CollectionGallery products={products} /> : <HomeProducts products={products} />}
      <div className="hps-switch" role="group" aria-label={t.label}>
        <button type="button" aria-pressed={ver === 'shelf'} onClick={() => pick('shelf')}>{t.shelf}</button>
        <button type="button" aria-pressed={ver === 'compact'} onClick={() => pick('compact')}>{t.compact}</button>
      </div>
    </div>
  );
}
