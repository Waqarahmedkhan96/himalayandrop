// Himalayan Drop theme runtime: maps the Next.js site's paths to Shopify paths.
// window.HD is written by Liquid (sections/hd-route.liquid) before the bundle runs.

const HD = (typeof window !== 'undefined' && window.HD) || { lang: 'en', path: '/', assetBase: '/' };

// The local product handle -> the Shopify product handle (where they differ).
export const HANDLE_TO_SHOPIFY = { 'shilajit-silver-resin': 'shilajit-premium-resin' };
export const HANDLE_FROM_SHOPIFY = Object.fromEntries(Object.entries(HANDLE_TO_SHOPIFY).map(([a, b]) => [b, a]));

// Next.js page path (no language prefix) -> Shopify path.
const PAGES = {
  '/shop/': '/collections/all',
  '/about/': '/pages/about-us',
  '/about/haroon-ur-rashid/': '/pages/haroon-ur-rashid',
  '/our-story/': '/pages/our-story',
  '/our-shilajit/': '/pages/our-shilajit',
  '/how-to-use/': '/pages/how-to-use',
  '/certificates/': '/pages/certifications',
  '/faq/': '/pages/faq',
  '/distributors/': '/pages/distributors',
  '/contact/': '/pages/contact-us',
  '/reviews/': '/pages/reviews',
  '/ingredients/': '/pages/ingredients',
  '/lab-results/': '/pages/lab-results',
  '/process/': '/pages/the-process',
  '/rewards/': '/pages/rewards',
  '/bundles/': '/pages/bundles',
  '/blog/': '/pages/journal',
  '/account/': '/account',
  '/account/login/': '/account/login',
  '/account/register/': '/account/register',
};

// Flattened theme asset name for a /images/... path: /images/a/b.webp -> i_a__b.webp
export const assetName = (p) => 'i_' + p.replace(/^\/images\//, '').replace(/\//g, '__');

export function hdImg(s) {
  if (typeof s !== 'string') return s;
  return s.replace(/\/images\/([^\s,'")]+)/g, (m) => HD.assetBase + assetName(m));
}

function mapPath(path) {
  if (path === '/' || path === '') return '/';
  const withSlash = path.endsWith('/') ? path : path + '/';
  if (PAGES[withSlash]) return PAGES[withSlash];
  let m = withSlash.match(/^\/products\/([^/]+)\/$/);
  if (m) return '/products/' + (HANDLE_TO_SHOPIFY[m[1]] || m[1]);
  m = withSlash.match(/^\/blog\/([^/]+)\/$/);
  if (m) return '/pages/journal?post=' + encodeURIComponent(m[1]);
  m = withSlash.match(/^\/policies\/([^/]+)\/$/);
  if (m) return '/pages/policies?p=' + encodeURIComponent(m[1]);
  return path;
}

// Any href used by the site's links -> the Shopify URL.
export function toShopify(href) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  if (href.startsWith('/images/')) return hdImg(href);
  const hashAt = href.indexOf('#');
  const hash = hashAt >= 0 ? href.slice(hashAt) : '';
  let rest = hashAt >= 0 ? href.slice(0, hashAt) : href;
  const qAt = rest.indexOf('?');
  let query = qAt >= 0 ? rest.slice(qAt) : '';
  rest = qAt >= 0 ? rest.slice(0, qAt) : rest;
  let prefix = '';
  const lm = rest.match(/^\/(da)(\/|$)/);
  if (lm) { prefix = '/da'; rest = rest.slice(3) || '/'; }
  if (!rest && !query && hash) return hash;
  let out = mapPath(rest || '/');
  if (query && out.includes('?')) query = '&' + query.slice(1);
  out = prefix + (out === '/' && prefix ? '' : out) + query + hash;
  return out || '/';
}

// The current page as the Next.js site would name it (e.g. /da/products/shilajit-gold-resin/).
export const nextPathname = () => (HD.lang === 'da' ? '/da' : '') + (HD.path || '/');

export default HD;
