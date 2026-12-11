'use client';
// Product page rating row: stars, 4.8, "from 500+ Reviews" | "10,000+ Satisfied Customers",
// between thin lines. Numbers live in lib/rating.js. While RATING.verified is false a
// "Sample" tag shows, because these are placeholders until real reviews are connected.
import Link from './LLink';
import { useLang } from './LangProvider';
import { RATING, RATING_COPY } from '@/lib/rating';

const COMMA = ['da', 'de', 'fr', 'es'];

function Star() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M10 1.6l2.47 5.3 5.8.7-4.28 3.98 1.12 5.74L10 14.5l-5.11 2.82 1.12-5.74L1.73 7.6l5.8-.7z" />
    </svg>
  );
}

// On narrow screens the line stays on one row by hiding the soft words ("from", "Satisfied").
function wrapFirst(text) {
  const w = text.split(' ');
  if (w.length < 3) return text;
  return [<span className="pdr-x" key="x">{w[0]} </span>, w.slice(1).join(' ')];
}
function wrapMiddle(text) {
  const w = text.split(' ');
  if (w.length < 3) return text;
  return [w[0] + ' ', <span className="pdr-x" key="x">{w.slice(1, -1).join(' ')} </span>, w[w.length - 1]];
}

export default function PdpRating({ className = '', lang: forced }) {
  const ctx = useLang();
  const lang = forced || ctx;
  const c = RATING_COPY[lang] || RATING_COPY.en;
  const comma = COMMA.includes(lang);
  const value = comma ? String(RATING.value).replace('.', ',') : String(RATING.value);
  const customers = comma ? RATING.customers.replace(',', '.') : RATING.customers;
  return (
    <Link href="/reviews/" className={`pdr ${className}`}>
      <span className="pdr-stars" aria-label={`${value} / 5`}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span>
      <strong>{value}</strong>
      <span className="pdr-count">{wrapFirst((c.from || '{n} reviews').replace('{n}', RATING.count))}</span>
      <span className="pdr-sep" aria-hidden="true" />
      <span className="pdr-cust">{wrapMiddle((c.customers || '{n} customers').replace('{n}', customers))}</span>
      {!RATING.verified && <em className="rl-sample">{c.sample}</em>}
    </Link>
  );
}
