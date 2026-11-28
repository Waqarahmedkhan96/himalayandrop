'use client';
// Home bundles: two layouts, one switch. The tile layout is shown first; the choice is remembered.
import { useEffect, useState } from 'react';
import { useT } from './LangProvider';
import HomeBundles from './HomeBundles';
import HomeBundlesTiles from './HomeBundlesTiles';

const T = {
  en: { toCards: 'Switch to tiles', toRitual: 'Switch to previous design' },
  da: { toCards: 'Skift til fliser', toRitual: 'Skift til forrige design' },
  de: { toCards: 'Zu Kacheln wechseln', toRitual: 'Zum vorherigen Design wechseln' },
  fr: { toCards: 'Passer aux tuiles', toRitual: 'Revenir au design précédent' },
  es: { toCards: 'Cambiar a mosaico', toRitual: 'Volver al diseño anterior' },
  ar: { toCards: 'التبديل إلى البلاطات', toRitual: 'العودة إلى التصميم السابق' },
};

export default function HomeBundlesSwitch({ bundles }) {
  const t = useT(T);
  const [ver, setVer] = useState('tiles');
  useEffect(() => { try { if (localStorage.getItem('bundles-ver2') === 'ritual') setVer('ritual'); } catch (e) {} }, []);
  const flip = () => { const n = ver === 'ritual' ? 'tiles' : 'ritual'; setVer(n); try { localStorage.setItem('bundles-ver2', n); } catch (e) {} };
  return (
    <div className="hb-wrap">
      {ver === 'ritual' ? <HomeBundles bundles={bundles} /> : <HomeBundlesTiles bundles={bundles} />}
      <div className="hb-switch" style={{ padding: '14px var(--frame) 0' }}>
        <button type="button" onClick={flip}>{ver === 'ritual' ? t.toCards : t.toRitual}</button>
      </div>
    </div>
  );
}
