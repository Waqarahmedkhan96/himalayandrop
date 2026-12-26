// Theme entry: renders the page's view from the site's own code into #hd-root.
import './dom-assets';
import './storefront-adapter';
import { hydrateRoot, createRoot } from 'react-dom/client';
import Shell from './Shell';
import HD from './hd-env';
import NotFoundView from '@/components/NotFoundView';

const VIEWS = {
  home: () => import('@/views/home'),
  shop: () => import('@/views/shop'),
  product: () => import('@/views/product'),
  bundles: () => import('@/views/bundles'),
  about: () => import('@/views/about'),
  'haroon-ur-rashid': () => import('@/views/expert-haroon'),
  'our-story': () => import('@/views/our-story'),
  'our-shilajit': () => import('@/views/our-shilajit'),
  'how-to-use': () => import('@/views/how-to-use'),
  certificates: () => import('@/views/certificates'),
  faq: () => import('@/views/faq'),
  distributors: () => import('@/views/distributors'),
  contact: () => import('@/views/contact'),
  reviews: () => import('@/views/reviews'),
  ingredients: () => import('./view-ingredients-quiz'),
  quiz: () => import('./view-ingredients-quiz').then((m) => ({ default: m.QuizView })),
  'lab-results': () => import('@/views/lab-results'),
  process: () => import('@/views/process'),
  rewards: () => import('@/views/rewards'),
  blog: () => import('@/views/blog'),
  article: () => import('@/views/article'),
  policy: () => import('@/views/policy'),
  login: () => import('@/views/account').then((m) => ({ default: m.LoginView })),
  register: () => import('@/views/account').then((m) => ({ default: m.RegisterView })),
};

// Shopify's own pages (account, gift card...) inside the site's frame.
function RawPage() {
  const html = document.getElementById('hd-raw')?.innerHTML || '';
  return <section className="hd-raw" style={{ padding: 'clamp(110px, 14vw, 170px) 20px 80px', maxWidth: 1100, margin: '0 auto' }} dangerouslySetInnerHTML={{ __html: html }} />;
}

// Journal articles and policies are addressed with ?post= / ?p= on their Shopify page.
const q = new URLSearchParams(location.search);
if (HD.view === 'blog' && q.get('post')) { HD.view = 'article'; HD.props = { slug: q.get('post') }; HD.path = `/blog/${q.get('post')}/`; HD.fresh = true; }
if (HD.view === 'policy' && !HD.props?.slug && q.get('p')) { HD.props = { slug: q.get('p') }; HD.path = `/policies/${q.get('p')}/`; HD.fresh = true; }

async function page() {
  const lang = HD.lang || 'en';
  if (HD.view === 'raw') return <RawPage />;
  try {
    const load = VIEWS[HD.view];
    if (!load) throw new Error('NEXT_NOT_FOUND');
    const mod = await load();
    return await mod.default({ lang, ...(HD.props || {}) });
  } catch (e) {
    if (String(e?.message).includes('NEXT_NOT_FOUND')) return <NotFoundView lang={lang} />;
    throw e;
  }
}

(async () => {
  const el = document.getElementById('hd-root');
  const app = <Shell lang={HD.lang || 'en'}>{await page()}</Shell>;
  if (HD.fresh) el.textContent = '';
  if (el.firstElementChild) hydrateRoot(el, app, { onRecoverableError() {} });
  else createRoot(el).render(app);
})();
