// Ingredients page, second-to-last section: burgundy panel with a few questions on the left
// (native details, one open at a time) and a photograph on the right.
import Link from './LLink';

export default function IngredientsFaq({ title, items, cta, href, image }) {
  return (
    <section className="iq">
      <div className="iq-card">
        <div className="iq-panel">
          <h2>{title}</h2>
          <div className="iq-list">
            {items.map((it, i) => (
              <details key={it.q} name="iq" open={i === 0}>
                <summary><span>{it.q}</span><i aria-hidden="true" /></summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>
          <Link href={href} className="iq-btn">{cta}</Link>
        </div>
        <div className="iq-photo"><img src={image} alt="" loading="lazy" decoding="async" /></div>
      </div>
    </section>
  );
}
