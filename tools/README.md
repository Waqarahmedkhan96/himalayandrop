# Tools

Nothing in this folder is part of the website build. It is kept here so it is backed up with the site.

## hd-kit: publish the site to the Shopify domain

The live domain (himalayandrop.com) runs a Shopify theme. hd-kit turns the static Next.js export into that theme's app bundle.

The scripts expect these folders (change the paths at the top of the scripts if yours differ):

- the repo at `/home/claude/himalayandrop`
- a build copy with `node_modules` at `/home/claude/build`

### Steps

1. In the build copy, make the static export. Move `app/api` out of the way while building, then put it back:
   `STATIC_EXPORT=1 npx next build`
2. In `tools/hd-kit`, run `npm install` once, then:
   - `node build.mjs <build-copy> <dist-dir>`
   - `python3 make_theme.py <build-copy>/out <dist-dir> <build-copy> <theme-dir>`
3. Copy the new `hd-c-*.js` chunks, `assets/hd-app.js` (as `hd-app-rNN.js`) and the CSS (as `hd-rNN.css`) to `public/_hd/`.
   - Before copying the CSS, change its relative `url()`s to `https://himalayandrop.com/cdn/shop/t/18/assets/`.
   - Leave `data:`, `http`, `#` and `%23` URLs unchanged.
4. Commit and push `main`, then wait for the Vercel production deployment to be ready.
5. Upload those files to Shopify Files with `fileCreate`. Use each file's `https://himalayan-drop-design.vercel.app/_hd/<file>` as its source.
6. Point `layout/theme.liquid` in the live theme at the new `hd-app-rNN.js` and `hd-rNN.css` URLs. Check a screenshot, then commit and publish.

`liquid/` holds the theme's own templates, sections and snippets.

## emails

Email designs and their previews.

- `order-confirmation/` is the order confirmation design (approval pending). Open the HTML file in a browser to preview it.
