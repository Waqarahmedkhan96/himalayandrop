# Shopify theme for himalayandrop.com

The live store (himalayandrop.com, theme "himalayan-drop-theme") runs **this repo's site code**: the same
components, CSS, fonts, images and animations as the Next.js site. This folder holds the tools that turn the
site into a Shopify theme. The Next.js site and Vercel do not use this folder.

## How the theme works

- **Liquid** (`liquid/`) gives each page its data: the language (English, or Danish under `/da`), which page it
  is, and the products from Shopify (`snippets/hd-product-json.liquid`, in the shape `lib/shopify.js` reads).
- **The site's own React code** is bundled (`build.mjs`) and renders the page in the browser, exactly as on Vercel.
- **The adapter** (`src/storefront-adapter.js`) answers the site's Storefront API calls inside the theme:
  products come from Liquid, the cart is Shopify's own cart, the newsletter and contact forms use Shopify's forms.
  `lib/shopify.js` and `lib/cart.js` stay unchanged.
- **Images** keep their `/images/...` paths in the code; `src/dom-assets.js` points them at the theme's assets
  when they reach the page (an image `public/images/a/b.webp` is the asset `i_a__b.webp`).
- **Links**: `src/hd-env.js` maps the site's paths to Shopify's (for example `/shop/` to `/collections/all`,
  `/about/` to `/pages/about-us`). `make_theme.py` has the same table for the prerendered pages.
- **Prerendered pages** (`snippets/hd-pre-*.liquid`) are the site's own server-rendered markup per page and
  language, so the page shows at once and search engines read it.
- The Shopify product `shilajit-premium-resin` is the site's `shilajit-silver-resin` (mapped in `hd-env.js`,
  `make_theme.py` and `snippets/hd-app.liquid`).

## Rebuild the theme after changing the site

```bash
bash shopify-theme/build.sh
```

This writes `shopify-theme/out/Himalayan-Drop-theme.zip`. Upload it in Shopify admin (Online Store > Themes >
Add theme > Upload zip file), preview it, then publish. Or replace only the changed files in the live theme.

Needs Node.js, Python 3, rsync and zip. If `next build` refuses to run because the installed Next.js version has
a known security issue, update Next.js first.

## Check it locally

After a build, `python3 testsite.py` (run inside `shopify-theme/out/`) writes a few pages that stand in for
Shopify's output, to open with any static web server.
