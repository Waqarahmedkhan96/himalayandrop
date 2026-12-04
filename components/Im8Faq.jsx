'use client';
// FAQ block for the IM8 home and product pages: the first questions from the
// site FAQ in an accordion, then a link to all of them.
import Link from './LLink';
import Accordion from './Accordion';
import { FAQ_T } from './Faq';
import { useLang } from './LangProvider';
import { IM8C } from '@/lib/im8-home3';
import { Arrow } from './Arrow';

export default function Im8Faq() {
  const lang = useLang();
  const c = (IM8C[lang] || IM8C.en).faq;
  const f = FAQ_T[lang] || FAQ_T.en;
  return (
    <section className="im8-sec im8-faq" aria-labelledby="im8-faq-h">
      <header className="im8-head">
        <p className="im8-eyebrow">{c.eyebrow}</p>
        <h2 id="im8-faq-h">{c.title}</h2>
      </header>
      <div className="im8-faq-in">
        <Accordion items={f.faqs.map((x) => ({ q: x.q, a: x.a }))} idPrefix="im8faq" />
        <p className="im8-center"><Link href="/faq/" className="im8-btn outl">{c.all} <Arrow size={14} /></Link></p>
      </div>
    </section>
  );
}
