// Answers the site's Storefront API calls (lib/shopify.js, lib/cart.js, lib/shopifyForms.js)
// inside the Shopify theme: products come from Liquid (window.HD.products), the cart is
// Shopify's own theme cart (AJAX Cart API), forms use Shopify's native customer/contact forms.
// The site's own files stay unchanged; only fetch() to the sentinel domain is answered here.
import { HANDLE_FROM_SHOPIFY } from './hd-env';

export const SENTINEL = 'hd-theme.storefront';
const ORDER = ['shilajit-gold-resin', 'shilajit-silver-resin', 'shilajit-gummies', 'shilajit-drops', 'shilajit-capsules'];

const HD = window.HD || {};
const root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';

function products() {
  const list = (HD.products || []).map((p) => ({ ...p, handle: HANDLE_FROM_SHOPIFY[p.handle] || p.handle }));
  const rank = (h) => { const i = ORDER.indexOf(h); return i < 0 ? 99 : i; };
  return list.sort((a, b) => rank(a.handle) - rank(b.handle));
}

const numId = (gid) => String(gid || '').split('/').pop();
const gid = (type, id) => `gid://shopify/${type}/${id}`;

function cartShape(c) {
  return {
    id: 'theme-cart',
    checkoutUrl: root + 'checkout',
    totalQuantity: c.item_count,
    cost: { totalAmount: { amount: String(c.total_price / 100), currencyCode: c.currency } },
    lines: {
      nodes: (c.items || []).map((i) => ({
        id: i.key,
        quantity: i.quantity,
        sellingPlanAllocation: i.selling_plan_allocation ? { sellingPlan: { name: i.selling_plan_allocation.selling_plan.name } } : null,
        merchandise: {
          id: gid('ProductVariant', i.variant_id),
          title: i.variant_title || 'Default Title',
          product: { title: i.product_title },
          image: i.image ? { url: i.image, altText: i.product_title } : null,
        },
      })),
    },
  };
}

const json = async (url, body) => {
  const r = await fetch(root + url.replace(/^\//, ''), body
    ? { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) }
    : { headers: { Accept: 'application/json' } });
  const d = await r.json();
  if (!r.ok) throw new Error(d.description || d.message || 'Cart request failed');
  return d;
};
const getCart = async () => cartShape(await json('cart.js'));
const addLines = (lines) => json('cart/add.js', {
  items: lines.map((l) => ({ id: Number(numId(l.merchandiseId)), quantity: l.quantity, ...(l.sellingPlanId ? { selling_plan: Number(numId(l.sellingPlanId)) } : {}) })),
});

async function nativeForm(fields) {
  const body = new URLSearchParams({ utf8: '✓', ...fields });
  const r = await fetch(root + 'contact', { method: 'POST', body, credentials: 'same-origin' });
  if (!r.ok) throw new Error('Form failed');
}

async function answer(query, v) {
  if (/\bproducts\s*\(/.test(query)) return { products: { nodes: products() } };
  if (/\bproduct\s*\(\s*handle/.test(query)) return { product: products().find((p) => p.handle === v.handle) || null };
  if (/\bblog\s*\(/.test(query)) return { blog: null };
  if (/\bshop\s*\{/.test(query)) return { shop: null };
  if (/\bcart\s*\(\s*id/.test(query)) return { cart: await getCart() };
  if (/\bcartCreate\b/.test(query)) {
    const lines = v.lines || [];
    if (!/\btotalQuantity\b/.test(query)) {
      // Buy now: straight to checkout with only this item, the visitor's cart stays as it is.
      const l = lines[0];
      if (l && !l.sellingPlanId) return { cartCreate: { cart: { checkoutUrl: `${root}cart/${numId(l.merchandiseId)}:${l.quantity}` } } };
      await json('cart/clear.js', {});
      await addLines(lines);
      return { cartCreate: { cart: { checkoutUrl: root + 'checkout' } } };
    }
    await addLines(lines);
    return { cartCreate: { cart: await getCart() } };
  }
  if (/\bcartLinesAdd\b/.test(query)) { await addLines(v.lines || []); return { cartLinesAdd: { cart: await getCart() } }; }
  if (/\bcartLinesRemove\b/.test(query)) {
    for (const id of v.lineIds || []) await json('cart/change.js', { id, quantity: 0 });
    return { cartLinesRemove: { cart: await getCart() } };
  }
  if (/\bcartLinesUpdate\b/.test(query)) {
    for (const l of v.lines || []) await json('cart/change.js', { id: l.id, quantity: l.quantity });
    return { cartLinesUpdate: { cart: await getCart() } };
  }
  if (/\bcustomerCreate\b/.test(query) && v.input?.acceptsMarketing) {
    await nativeForm({ form_type: 'customer', 'contact[email]': v.input.email, 'contact[tags]': 'newsletter' });
    return { customerCreate: { customer: { id: 'newsletter' }, customerUserErrors: [] } };
  }
  if (/\bcustomer(Create|AccessTokenCreate)\b/.test(query)) {
    const k = query.includes('customerAccessTokenCreate') ? 'customerAccessTokenCreate' : 'customerCreate';
    return { [k]: { customerUserErrors: [{ message: 'Please use the account page.' }] } };
  }
  throw new Error('Unsupported Storefront request');
}

// The contact and distributor forms post JSON to /api/contact on Vercel; here they use
// Shopify's contact form, which emails the store and shows in Shopify admin.
async function contact(init) {
  let data = {};
  try { data = JSON.parse(init.body || '{}'); } catch {}
  const fields = { form_type: 'contact' };
  for (const [k, val] of Object.entries(data)) if (val != null && typeof val !== 'object') fields[`contact[${k}]`] = String(val);
  if (data.email) fields['contact[email]'] = data.email;
  if (data.message) fields['contact[body]'] = data.message;
  await nativeForm(fields);
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
}

const realFetch = window.fetch.bind(window);
window.fetch = async (input, init = {}) => {
  const url = typeof input === 'string' ? input : input?.url || '';
  if (url.includes(SENTINEL)) {
    try {
      const { query, variables } = JSON.parse(init.body || '{}');
      const data = await answer(query || '', variables || {});
      return new Response(JSON.stringify({ data }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    } catch (e) {
      return new Response(JSON.stringify({ errors: [{ message: e.message }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
  }
  if (/^\/api\/contact\/?$/.test(url)) return contact(init);
  return realFetch(input, init);
};
