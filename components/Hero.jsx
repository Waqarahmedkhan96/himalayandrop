'use client';
// Home hero with a switch: "Classic" (the existing hero, shown by default) and
// "Skardu" (red canyon rock and sandstone podium). The choice is remembered.
import { useEffect, useState } from 'react';
import { useT } from './LangProvider';
import HeroClassic from './HeroClassic';
import HeroSkardu from './HeroSkardu';

const T = {
  en: { label: 'Hero style', classic: 'Classic', skardu: 'Skardu' },
  da: { label: 'Forsidestil', classic: 'Klassisk', skardu: 'Skardu' },
  de: { label: 'Startseiten-Stil', classic: 'Klassisch', skardu: 'Skardu' },
  fr: { label: 'Style d’accueil', classic: 'Classique', skardu: 'Skardu' },
  es: { label: 'Estilo de portada', classic: 'Clásico', skardu: 'Skardu' },
  ar: { label: 'نمط الواجهة', classic: 'كلاسيكي', skardu: 'سكردو' },
  ur: { label: 'ہیرو انداز', classic: 'کلاسک', skardu: 'سکردو' },
};

export default function Hero() {
  const t = useT(T);
  const [ver, setVer] = useState('classic');
  useEffect(() => { try { if (localStorage.getItem('hero-ver') === 'skardu') setVer('skardu'); } catch (e) {} }, []);
  const pick = (v) => { setVer(v); try { localStorage.setItem('hero-ver', v); } catch (e) {} };
  const sw = (
    <div className="hero-switch" role="group" aria-label={t.label}>
      <button type="button" aria-pressed={ver === 'classic'} onClick={() => pick('classic')}>{t.classic}</button>
      <button type="button" aria-pressed={ver === 'skardu'} onClick={() => pick('skardu')}>{t.skardu}</button>
    </div>
  );
  return ver === 'skardu' ? <HeroSkardu key="s">{sw}</HeroSkardu> : <HeroClassic key="c">{sw}</HeroClassic>;
}
