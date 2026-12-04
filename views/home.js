// Homepage. Runs on the server: fetches products from Shopify (or the demo
// products) and passes them to the animated sections.
import Hero from '@/components/Hero';
import ProofThread from '@/components/ProofThread';
import CertRidge from '@/components/CertRidge';
import TopSection from '@/components/TopSection';
import CollectionGallery from '@/components/CollectionGallery';
import Reviews from '@/components/Reviews';
import CertTabs from '@/components/CertTabs';
import Newsletter from '@/components/Newsletter';
import BenefitsExplorer from '@/components/BenefitsExplorer';
import HomeBundlesSwitch from '@/components/HomeBundlesSwitch';
import WhyMedals from '@/components/WhyMedals';
import Im8Home from '@/components/Im8Home';
import { getReviews } from '@/lib/reviews';
import { getDemoBundles } from '@/lib/bundles';
import { getProducts, getProduct, isShopifyConnected } from '@/lib/shopify';
import { pageMeta, pages, BRAND } from '@/lib/seo';

export function meta(lang) {
  const m = pageMeta('home', lang, '/');
  // The homepage title carries the brand first.
  return { ...m, title: { absolute: pages.home[lang].title } };
}

// The three bundles shown on the home page. With Shopify connected, price, stock and variant
// come from the Shopify product with the same handle (same as the bundles page).
const TOP3 = ['bundle-daily-ritual', 'bundle-summit-set', 'bundle-gift-of-the-mountain'];
// The IM8 version leads with the flagship stack.
const IM8_TOP3 = ['bundle-complete-collection', 'bundle-summit-set', 'bundle-daily-ritual'];
export async function getTop3(lang, handles = TOP3) {
  const demo = handles.map((h) => getDemoBundles(lang).find((b) => b.handle === h)).filter(Boolean)
    .map((b) => ({ ...b, jars: `/images/bundles/jars-${b.handle.replace('bundle-', '')}.webp` }));
  if (!isShopifyConnected) return demo;
  return Promise.all(demo.map(async (b) => {
    try {
      const p = await getProduct(b.handle, lang);
      return p ? { ...b, amount: p.amount ?? b.amount, currency: p.currency, variantId: p.variantId, available: p.available } : b;
    } catch { return b; }
  }));
}

export default async function HomeView({ lang }) {
  const [products, top3, im8Sets] = await Promise.all([getProducts(lang), getTop3(lang), getTop3(lang, IM8_TOP3)]);
  return (
    <>
      {/* Current design (default). The version switch shows one of the two. */}
      <div className="v-classic">
        <TopSection>
          <div className="hv-burg">
            <Hero />
            <ProofThread />
            <CertRidge />
          </div>
        </TopSection>
        <CollectionGallery products={products} />
        <BenefitsExplorer />
        <WhyMedals />
        <Reviews />
        <HomeBundlesSwitch bundles={top3} />
        <CertTabs cream />
        <Newsletter />
      </div>
      {/* IM8-inspired design */}
      <div className="v-im8">
        <Im8Home products={products} bundles={im8Sets} reviews={getReviews(lang)} />
      </div>
    </>
  );
}
