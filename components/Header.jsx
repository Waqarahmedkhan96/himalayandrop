'use client';
// Floating pill header with dropdown menus (desktop) and a grouped full-screen
// menu (phones). Hides when you scroll down, comes back when you scroll up.
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from './LLink';
import Logo from './Logo';
import LangSwitch from './LangSwitch';
import { useCart } from '@/lib/cart';
import { site } from '@/lib/site';
import { useLang, useT } from './LangProvider';
import { Arrow } from './Arrow';
import { Icon } from './Icons';
import NavFeature from './NavFeature';

const T = {
  en: { themeLabel: 'Menu colour', cream: 'Cream', dark: 'Dark', mobile: 'Mobile', main: 'Main', login: 'Login', create: 'Create account', discover: 'Discover', account: 'Account', cart: (n) => `Open cart, ${n} items`, menu: 'Menu', viewAll: 'View all products', bundSub: 'Curated sets', allSub: 'The full collection', trust: ['Lab-tested every batch', '60-day money-back guarantee'] },
  da: { themeLabel: 'Menufarve', cream: 'Creme', dark: 'Mørk', mobile: 'Mobil', main: 'Hovedmenu', login: 'Log ind', create: 'Opret konto', discover: 'Se mere', account: 'Konto', cart: (n) => `Åbn kurv, ${n} varer`, menu: 'Menu', viewAll: 'Se alle produkter', bundSub: 'Udvalgte sæt', allSub: 'Hele kollektionen', trust: ['Hver batch laboratorietestet', '60 dages penge-tilbage-garanti'] },
  de: { mobile: 'Mobil', main: 'Hauptmenü', login: 'Anmelden', create: 'Konto erstellen', discover: 'Entdecken', account: 'Konto', cart: (n) => `Warenkorb öffnen, ${n} Artikel`, menu: 'Menü', viewAll: 'Alle Produkte ansehen', trust: ['Jede Charge laborgeprüft', '60 Tage Geld-zurück-Garantie'] },
  fr: { mobile: 'Mobile', main: 'Menu principal', login: 'Connexion', create: 'Créer un compte', discover: 'Découvrir', account: 'Compte', cart: (n) => `Ouvrir le panier, ${n} articles`, menu: 'Menu', viewAll: 'Voir tous les produits', trust: ['Chaque lot testé en laboratoire', 'Garantie satisfait ou remboursé 60 jours'] },
  es: { mobile: 'Móvil', main: 'Menú principal', login: 'Iniciar sesión', create: 'Crear cuenta', discover: 'Descubrir', account: 'Cuenta', cart: (n) => `Abrir carrito, ${n} artículos`, menu: 'Menú', viewAll: 'Ver todos los productos', trust: ['Cada lote analizado en laboratorio', 'Garantía de devolución de 60 días'] },
  ar: { mobile: 'الجوال', main: 'القائمة الرئيسية', login: 'تسجيل الدخول', create: 'إنشاء حساب', discover: 'اكتشف', account: 'الحساب', cart: (n) => `فتح السلة، ${n} منتجات`, menu: 'القائمة', viewAll: 'عرض جميع المنتجات', trust: ['كل دفعة مفحوصة مخبرياً', 'ضمان استرداد المال لمدة 60 يوماً'] },
};

function Chevron() {
  return (
    <svg className="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

// Drop-shaped + button, the same one used on the About team cards.
function DropPlus() {
  return (
    <svg className="mn-dp" width="30" height="30" viewBox="0 0 48 48" aria-hidden="true">
      <path className="d" d="M24 3C24 3 7 22 7 34a17 17 0 0 0 34 0C41 22 24 3 24 3Z" />
      <g className="p"><path d="M24 27v14M17 34h14" /></g>
    </svg>
  );
}

export default function Header() {
  const { cart, setOpen } = useCart();
  const lang = useLang();
  const t = useT(T);
  const { menu } = site[lang];
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTheme, setMenuTheme] = useState('cream');
  useEffect(() => { try { if (localStorage.getItem('menu-theme') === 'dark') setMenuTheme('dark'); } catch (e) {} }, []);
  const pickTheme = (v) => { setMenuTheme(v); try { localStorage.setItem('menu-theme', v); } catch (e) {} };
  const [hold, setHold] = useState(false);
  // Each dropdown starts under the left edge of its word. If it would run past the
  // header's right edge, it slides left just enough to stay inside; the gold notch
  // keeps pointing at the word.
  const placePanel = (grp) => {
    const card = grp.querySelector('.nav-panel-card');
    const inner = grp.closest('.header-inner');
    const top = grp.querySelector('.nav-top');
    if (!card || !inner || !top) return;
    const g = grp.getBoundingClientRect();
    const limit = inner.getBoundingClientRect().right - 12;
    const shift = Math.min(0, limit - (g.left + card.offsetWidth));
    const notch = Math.max(20, Math.min(card.offsetWidth - 20, top.offsetWidth / 2 - shift));
    grp.style.setProperty('--nav-shift', `${Math.round(shift)}px`);
    grp.style.setProperty('--nav-notch', `${Math.round(notch)}px`);
  };
  const [hov, setHov] = useState(null);
  const pathname = usePathname();

  // Any navigation closes the phone menu, also back/forward and #anchors.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    const shut = () => setMenuOpen(false);
    window.addEventListener('hashchange', shut);
    window.addEventListener('popstate', shut);
    return () => { window.removeEventListener('hashchange', shut); window.removeEventListener('popstate', shut); };
  }, []);

  // Desktop dropdowns open on hover; after a click they stay shut until the
  // mouse leaves the menu.
  const navClick = (e) => {
    if (!e.target.closest('.nav-panel a, .nav-top')) return;
    setHold(true);
    document.activeElement?.blur?.();
  };

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 300 && y > last);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  const count = cart?.totalQuantity || 0;

  return (
    <>
      <nav className={`mobile-nav ${menuOpen ? 'open' : ''} ${menuTheme === 'cream' ? 'is-cream' : ''}`} aria-label={t.mobile} aria-hidden={!menuOpen} inert={!menuOpen} data-lenis-prevent>
        {(() => {
          const tab = menuOpen ? 0 : -1;
          const shop = menu[0];
          const products = shop.items.filter((it) => it.img);
          return (
            <div className="mn">
              <section className="mn-shop" aria-label={shop.label}>
                <div className="mn-head">
                  <p className="m-title">{shop.label}</p>
                </div>
                <ul className="mn-trust">
                  <li><Icon name="shield" size={14} /> {t.trust[0]}</li>
                  <li><Icon name="star" size={14} /> {t.trust[1]}</li>
                </ul>
                <div className="mn-grid">
                  {products.map((it, i) => {
                    // Bundles is the offer card: burgundy, with its saving ("Save up to 33%") on a gold strip.
                    const offer = it.href === '/bundles/';
                    return (
                    <Link key={it.href} href={it.href} onClick={close} tabIndex={tab} className={offer ? 'mn-card mn-offer' : 'mn-card'} style={{ '--i': i }}>
                      <span className="mn-img"><img src={it.img} alt="" loading="lazy" />{it.badge && <span className="mn-badge">{it.badge}</span>}</span>
                      <span className="mn-txt">
                        <strong>{it.label}</strong>
                        {offer ? null : it.blurb?.includes('•') ? (
                          // Benefit words: each word keeps its dot, so lines never start with "•"
                          <em className="mn-benefits">
                            {it.blurb.split(' • ').map((w, j, a) => [j > 0 && ' ', <span key={w}>{w.charAt(0) + w.slice(1).toLocaleLowerCase()}{j < a.length - 1 ? '\u00a0•' : ''}</span>])}
                          </em>
                        ) : <em>{it.blurb}</em>}
                      </span>
                      {offer && <span className="mn-save"><Icon name="tag" size={13} />{it.text}</span>}
                    </Link>
                    );
                  })}
                </div>
                <Link href="/shop/" onClick={close} tabIndex={tab} className="btn gold block mn-cta">{t.viewAll} <Arrow /></Link>
              </section>

              {menu.slice(1).map((g, gi) =>
                g.items ? (
                  <details className="mn-acc" key={g.label} style={{ '--i': products.length + gi }}>
                    <summary tabIndex={tab}>
                      <span>{g.label}</span>
                      <Chevron />
                      <DropPlus />
                    </summary>
                    <div className="mn-sub">
                      {g.items.map((it) => (
                        <Link key={it.href + it.label} href={it.href} onClick={close} tabIndex={tab}>
                          <strong>{it.label}</strong>
                          <span>{it.text}</span>
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link key={g.label} className="mn-row" href={g.href} onClick={close} tabIndex={tab} style={{ '--i': products.length + gi }}>
                    <span>{g.label}</span>
                  </Link>
                )
              )}

              <div className="mn-foot">
                <LangSwitch className="m-lang" onNavigate={close} tabIndex={tab} />
                <div className="m-account">
                  <Link href="/account/login/" onClick={close} tabIndex={tab} aria-label={t.login} title={t.login}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
                  </Link>
                  <Link href="/account/register/" onClick={close} tabIndex={tab} aria-label={t.create} title={t.create}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="8" r="4" /><path d="M2.5 21c1.4-4 4.2-6 7.5-6 1.4 0 2.6.3 3.7.9M19 14v6M16 17h6" /></svg>
                  </Link>
                </div>
              </div>
              <div className="mn-theme" role="group" aria-label={t.themeLabel}>
                <button type="button" tabIndex={tab} aria-pressed={menuTheme === 'cream'} onClick={() => pickTheme('cream')}>{t.cream}</button>
                <button type="button" tabIndex={tab} aria-pressed={menuTheme === 'dark'} onClick={() => pickTheme('dark')}>{t.dark}</button>
              </div>
              <svg className="mn-ridge" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                <path d="M0 120 L54 70 L80 86 L140 28 L184 74 L212 58 L272 104 L310 82 L400 116" fill="none" stroke="#cca25e" strokeWidth="1.2" />
                <path d="M0 120 L40 98 L110 110 L176 84 L240 106 L306 92 L400 118" fill="none" stroke="#cca25e" strokeOpacity="0.4" strokeWidth="1" />
              </svg>
            </div>
          );
        })()}
      </nav>

      <header className={`header ${hidden && !menuOpen ? 'hidden' : ''}`}>
        <div className="header-inner">
          <button className={`icon-btn menu-btn ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen((m) => !m)} aria-label={t.menu} aria-expanded={menuOpen}>
            <span className={`burger ${menuOpen ? 'is-open' : ''}`} aria-hidden="true"><i /><i /><i /></span>
          </button>
          <Logo size={26} />
          <nav className={`nav ${hold ? 'nav-hold' : ''}`} aria-label={t.main} onClickCapture={navClick} onMouseLeave={() => setHold(false)}>
            {menu.map((g) =>
              g.items ? (
                <div className="nav-group" key={g.label} onMouseEnter={(e) => placePanel(e.currentTarget)} onFocus={(e) => placePanel(e.currentTarget)}>
                  <Link href={g.href} className="nav-top" aria-haspopup="true">
                    {g.label} <Chevron />
                  </Link>
                  <div className="nav-panel">
                    <div className="nav-panel-card">
                      <div className="nav-left">
                      <ul className={`nav-links ${g.items.some((it) => it.img) ? 'with-img' : ''}`}>
                        {(g.items.some((x) => x.img) ? g.items.filter((x) => x.href !== '/shop/' && x.href !== '/bundles/') : g.items).map((raw) => ({ ...raw, img: raw.img || (raw.href === '/shop/' && g.items.some((x) => x.img) ? '/images/thumbs/pack-gold.webp' : undefined) })).map((it) => {
                          // Bundles is the offer card, as in the phone menu: burgundy, its saving on a gold strip.
                          const offer = it.href === '/bundles/' && it.img;
                          return (
                          <li key={it.href + it.label}>
                            <Link href={it.href} className={offer ? 'has-img nav-offer' : it.img ? 'has-img' : undefined} onMouseEnter={() => setHov(it.href)} onFocus={() => setHov(it.href)}>
                              {it.img && <span className={`nav-thumb ${it.href === '/shop/' ? 'all' : ''}`}><img src={it.href === '/shop/' ? '/images/collection-lineup.webp' : it.img} alt="" loading="lazy" /></span>}
                              <span className="nav-txt">
                                <strong>{it.label}</strong>
                                {/* Products show their benefit tags (like the phone menu); other items show their short description */}
                                {/* Science and Discover (items without an image) show their titles only */}
                                {!offer && it.img && <span>{it.blurb
                                  ? (it.blurb.includes('•') ? it.blurb.split(' • ').map((w) => w.charAt(0) + w.slice(1).toLocaleLowerCase()).join(' • ') : it.blurb)
                                  : it.text}</span>}
                              </span>
                              {offer && <span className="nav-save"><Icon name="tag" size={14} />{it.text}</span>}
                            </Link>
                          </li>
                          );
                        })}
                      </ul>
                      {g.items.some((x) => x.img) && (() => {
                        const bund = g.items.find((x) => x.href === '/bundles/');
                        const all = g.items.find((x) => x.href === '/shop/');
                        return (
                          <>
                            <div className="nav-divider" aria-hidden="true"><i /><svg width="34" height="18" viewBox="0 0 34 18" fill="none"><path d="M16 16C9 15 4 10 3 2c7 1 12 6 13 14Z" fill="#cca25e" /><path d="M18 16c7-1 12-6 13-14-7 1-12 6-13 14Z" fill="#b88f4d" /><path d="M16 16C12 11 8 7 4 3M18 16c4-5 8-9 12-13" stroke="#f7f1e8" strokeWidth="0.9" strokeLinecap="round" /></svg><i /></div>
                            <div className="nav-cta-row">
                              {bund && (
                                <Link href={bund.href} className="nav-cta nav-cta-bund" onMouseEnter={() => setHov(bund.href)} onFocus={() => setHov(bund.href)}>
                                  <span className="nav-thumb"><img src={bund.img} alt="" loading="lazy" /></span>
                                  <span className="nav-cta-txt"><strong>{bund.label}</strong><span>{t.bundSub}</span></span>
                                  <em className="nav-cta-save">{bund.text}</em>
                                  <svg className="nav-cta-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
                                </Link>
                              )}
                              {all && (
                                <Link href={all.href} className="nav-cta nav-cta-all" onMouseEnter={() => setHov(all.href)} onFocus={() => setHov(all.href)}>
                                  <span className="nav-thumb all"><img src="/images/nav/all-jars.webp" alt="" loading="lazy" /></span>
                                  <span className="nav-cta-txt"><strong>{all.label}</strong><span>{t.allSub}</span></span>
                                  <svg className="nav-cta-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
                                </Link>
                              )}
                            </div>
                          </>
                        );
                      })()}
                      </div>
                      {g.feature && g.items.some((x) => x.img) && <NavFeature hover={hov} />}
                      {g.feature && !g.items.some((x) => x.img) && (
                        <Link href={g.feature.href} className="nav-feature">
                          <span className="nav-feature-img"><img src={g.feature.img} alt="" loading="lazy" /></span>
                          <strong>{g.feature.title}</strong>
                          <span>{g.feature.text}</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={g.label} href={g.href} className="nav-top">{g.label}</Link>
              )
            )}
          </nav>
          <div className="header-actions">
            <LangSwitch className="d-lang" />
            <Link href="/account/login/" className="icon-btn account-btn" aria-label={t.account}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
              </svg>
            </Link>
            <button className="icon-btn cart-btn" onClick={() => setOpen(true)} aria-label={t.cart(count)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M5 8h14l-1 12H6L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              {count > 0 && <span className="cart-count"><b>{count}</b></span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
