'use client';
// IM8-style Ingredients page: product tabs, then a card per ingredient with its
// amount in that product. Data is prepared in views/ingredients.js.
import { useState } from 'react';
import Link from './LLink';
import { Arrow } from './Arrow';

export default function Im8Ingredients({ hero, tabs, t }) {
  const [active, setActive] = useState(tabs[1]?.key || tabs[0].key);
  const [open, setOpen] = useState({});
  const tab = tabs.find((x) => x.key === active) || tabs[0];

  return (
    <div className="im8 im8-ing">
      <section className="im8-bhero">
        <p className="im8-eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title} <em>{hero.accent}</em></h1>
        <p className="im8-lead">{hero.lead}</p>
      </section>

      <div className="im8-ing-tabs" role="tablist" aria-label={hero.eyebrow}>
        {tabs.map((x) => (
          <button key={x.key} type="button" role="tab" aria-selected={x.key === active} className={x.key === active ? 'on' : ''} onClick={() => setActive(x.key)}>
            {x.label}
          </button>
        ))}
      </div>

      <section className="im8-ing-body" aria-live="polite">
        <div className="im8-ing-meta">
          {tab.serving && <span className="im8-ing-chip">{tab.serving}</span>}
          {tab.flavour && <span className="im8-ing-chip gold">{t.flavour}: {tab.flavour}</span>}
          {!tab.serving && <span className="im8-ing-note">{t.resinNote}</span>}
          <Link href={tab.href} className="im8-ing-view">{t.view} <Arrow size={13} /></Link>
        </div>
        <div className="im8-ing-grid">
          {tab.cards.map((c) => {
            const id = `${tab.key}-${c.key}`;
            const isOpen = !!open[id];
            return (
              <article key={id} className="im8-ing-card">
                <div className="im8-ing-photo"><img src={c.photo} alt="" loading="lazy" /></div>
                <div className="im8-ing-info">
                  <div className="im8-ing-top">
                    <h3>{c.title}</h3>
                    {c.amount && <strong dir="ltr">{c.amount}</strong>}
                  </div>
                  <p>{c.desc}</p>
                  {c.more && (
                    <>
                      {isOpen && <p className="im8-ing-more">{c.more}</p>}
                      <button type="button" className="im8-ing-toggle" onClick={() => setOpen((o) => ({ ...o, [id]: !isOpen }))} aria-expanded={isOpen}>
                        {isOpen ? t.less : t.more}
                      </button>
                    </>
                  )}
                  {c.claim && <p className="im8-ing-claim">{c.claim}</p>}
                </div>
              </article>
            );
          })}
        </div>
        <p className="im8-ing-foot"><Link href="/lab-results/">{t.batch} <Arrow size={13} /></Link></p>
      </section>
    </div>
  );
}
