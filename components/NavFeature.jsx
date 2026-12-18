'use client';
// Right-hand panel of the Shop menu: the Bundles card (photo, one line, best saving).
// The saving shown is the largest one among the bundles, so it matches their badges.
import Link from './LLink';
import { useLang } from './LangProvider';
import { getDemoBundles } from '@/lib/bundles';
import { Icon } from './Icons';

const T = {
  en: { k: 'Bundles', h: 'Build your ritual, pay less', save: (n) => `Save up to ${n}%` },
  da: { k: 'Sæt', h: 'Byg dit ritual, betal mindre', save: (n) => `Spar op til ${n} %` },
};

export default function NavFeature() {
  const lang = useLang();
  const t = T[lang] || T.en;
  const best = Math.max(...getDemoBundles(lang).map((b) => b.savePct));
  return (
    <Link href="/bundles/" className="nav-feature nfx nfx-bund">
      <span className="nfx-stage wide"><img src="/images/bundles/complete-collection.webp" alt="" /></span>
      <span className="nfx-in">
        <small>{t.k}</small>
        <strong>{t.h}</strong>
      </span>
      <span className="nfx-strip"><Icon name="tag" size={14} />{t.save(best)}</span>
    </Link>
  );
}
