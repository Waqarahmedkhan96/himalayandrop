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

## What lives where (so nothing gets lost)

**In this repository (the complete code):**
- The website itself (Next.js). Every push to `main` is published on Vercel automatically: https://himalayandrop.vercel.app
- This folder, which turns the same website into the Shopify theme on himalayandrop.com. Running `bash shopify-theme/build.sh` makes `shopify-theme/out/Himalayan-Drop-theme.zip`, the same theme that is live.
- The early-access landing page and its password screen (`liquid/layout/password.liquid`, `liquid/sections/hd-launch.liquid`, `liquid/templates/password.json`, `liquid/assets/hd-abar.css`).
- All pictures, in `public/images/`.

**In the Shopify store, outside the theme (not in a theme download or this repository's theme zip):**
- Content > Files: copies of some pictures from `public/images/` that the theme loads from Shopify's servers (hero, ingredient photos, 3D icons, myth envelopes, letters and seals). The theme's `layout/theme.liquid` and `assets/hd.css` point at them. If a store ever lacks them, upload the same files from `public/images/` under the names the theme uses (for example `i_ingredients__real__zinc.webp`, `i_myth__env-red.webp`, `hero-skardu.webp`).
- Online Store > Pages: the page with the handle `quiz` (template `page`), which shows the quiz.
- Online Store > Navigation > URL redirects: `/quiz` to `/pages/quiz`.
- Products, prices, collections, menus, markets, payments and store settings.

**A theme downloaded from Shopify** (Online Store > Themes > … > Download theme file) has everything in the "theme" list above. It does not include the store items in the second list.
