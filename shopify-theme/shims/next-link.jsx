// next/link for the Shopify theme: a normal link, with the Next.js path mapped to Shopify's.
import { forwardRef } from 'react';
import { toShopify } from '../src/hd-env';

const Link = forwardRef(function Link({ href, prefetch, replace, scroll, shallow, locale, legacyBehavior, passHref, ...props }, ref) {
  const h = typeof href === 'object' && href ? (href.pathname || '/') + (href.hash || '') : href;
  return <a ref={ref} href={toShopify(h)} {...props} />;
});

export default Link;
