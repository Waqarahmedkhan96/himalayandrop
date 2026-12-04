// The three bundles shown on the home page and at the end of the Ingredients page. With Shopify
// connected, price, stock and variant come from the Shopify product with the same handle.
import { getDemoBundles } from './bundles';
import { getProduct, isShopifyConnected } from './shopify';

const TOP3 = ['bundle-daily-ritual', 'bundle-summit-set', 'bundle-gift-of-the-mountain'];
export async function getTop3(lang) {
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

