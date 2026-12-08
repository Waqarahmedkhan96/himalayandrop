// The body of components/RootShell.jsx (the <html>/<body> tags come from layout/theme.liquid).
// Uses the site's own components, unchanged.
import SmoothScroll from '@/components/SmoothScroll';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import OfferPopup from '@/components/OfferPopup';
import CookieConsent from '@/components/CookieConsent';
import JsonLd from '@/components/JsonLd';
import { LangProvider } from '@/components/LangProvider';
import { CartProvider } from '@/lib/cart';
import { organizationLd } from '@/lib/seo';

const SKIP = { en: 'Skip to content', da: 'Gå til indhold', de: 'Zum Inhalt springen', fr: 'Aller au contenu', es: 'Ir al contenido', ar: 'انتقل إلى المحتوى' };

export default function Shell({ lang, children }) {
  return (
    <>
      <a href="#main" className="skip-link">{SKIP[lang] || SKIP.en}</a>
      <JsonLd data={organizationLd(lang)} />
      <LangProvider lang={lang}>
        <CartProvider>
          <SmoothScroll />
          <AnnouncementBar />
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <CartDrawer />
          <OfferPopup />
          <CookieConsent />
        </CartProvider>
      </LangProvider>
    </>
  );
}
