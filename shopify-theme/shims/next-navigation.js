// next/navigation for the Shopify theme (every page is a full page load).
import { toShopify, nextPathname } from '../src/hd-env';

export function usePathname() { return nextPathname(); }
export function useSearchParams() { return new URLSearchParams(typeof location !== 'undefined' ? location.search : ''); }
export function useParams() { return (typeof window !== 'undefined' && window.HD?.props) || {}; }
const go = (h) => { window.location.href = toShopify(h); };
const router = {
  push: go,
  replace: (h) => window.location.replace(toShopify(h)),
  back: () => window.history.back(),
  forward: () => window.history.forward(),
  refresh: () => {},
  prefetch: () => {},
};
export function useRouter() { return router; }
export function notFound() { const e = new Error('NEXT_NOT_FOUND'); e.digest = 'NEXT_NOT_FOUND'; throw e; }
export function redirect(h) { window.location.replace(toShopify(h)); }
export const permanentRedirect = redirect;
