'use client';
// Accessible accordion with a smooth GSAP height animation.
import { useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

// Optional small line icons before the question.
const ICONS = {
  storage: <><path d="M4 8.5 12 4l8 4.5v9L12 22l-8-4.5z" /><path d="M4 8.5 12 13l8-4.5M12 13v9" /><path d="M16.5 6.2 8 10.8" /></>,
  caution: <><path d="M12 3.5 21.5 20h-19z" /><path d="M12 10v4.6M12 17.4v.1" /></>,
};

function Item({ q, a, id, icon }) {
  const [open, setOpen] = useState(false);
  const panel = useRef(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    const dur = prefersReducedMotion() ? 0 : 0.6;
    gsap.to(panel.current, {
      height: next ? 'auto' : 0,
      duration: dur,
      ease: 'expo.inOut',
      onComplete: () => window.__lenis?.resize(),
    });
  };

  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button className="faq-q" onClick={toggle} aria-expanded={open} aria-controls={id}>
        {icon && ICONS[icon] ? (
          <span className="faq-q-tx">
            <span className="faq-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{ICONS[icon]}</svg></span>
            {q}
          </span>
        ) : q}
        <span className="plus" aria-hidden="true" />
      </button>
      <div className="faq-a" id={id} ref={panel} role="region">
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function Accordion({ items, idPrefix = 'faq' }) {
  return items.map((it, i) => <Item key={it.q} {...it} id={`${idPrefix}-${i}`} />);
}
