// Homepage. Runs on the server: fetches products from Shopify (or the demo
// products) and passes them to the animated sections.
import Hero from '@/components/Hero';
import ProofThread from '@/components/ProofThread';
import CertRidge from '@/components/CertRidge';
import TopSection from '@/components/TopSection';
import HomeProductsSwitch from '@/components/HomeProductsSwitch';
import FormatQuiz from '@/components/FormatQuiz';
import BrandCompare from '@/components/BrandCompare';
import HomeReviews from '@/components/HomeReviews';
import CertTabs from '@/components/CertTabs';
import Newsletter from '@/components/Newsletter';
import InsideJar from '@/components/InsideJar';
import BenefitsExplorer from '@/components/BenefitsExplorer';
import HomeBundlesMD from '@/components/HomeBundlesMD';
import WhyMedals from '@/components/WhyMedals';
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
const TOP3 = ['bundle-summit-set', 'bundle-daily-ritual', 'bundle-ritual-duo'];
async function getTop3(lang) {
  const demo = TOP3.map((h) => getDemoBundles(lang).find((b) => b.handle === h)).filter(Boolean)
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
  const [products, top3] = await Promise.all([getProducts(lang), getTop3(lang)]);
  return (
    <>
      <TopSection>
        <div className="hv-burg">
          <Hero />
          <ProofThread />
          <CertRidge />
        </div>
      </TopSection>
      <HomeProductsSwitch products={products} />
      <FormatQuiz />
      <HomeBundlesMD bundles={top3} />
      <HomeReviews />
      <BenefitsExplorer />
      <InsideJar />
      <CertTabs cream />
      <BrandCompare />
      <WhyMedals />
      <Newsletter />
    </>
  );
}
