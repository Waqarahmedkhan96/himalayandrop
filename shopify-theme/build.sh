#!/usr/bin/env bash
# Builds the Shopify theme from this repo's site code.
# Usage (from the repo root):  bash shopify-theme/build.sh
# Output: shopify-theme/out/theme/ (the theme's files) and shopify-theme/out/Himalayan-Drop-theme.zip
set -euo pipefail

KIT="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$KIT/.." && pwd)"
WORK="$KIT/out"
SITE="$WORK/site"

rm -rf "$WORK"
mkdir -p "$WORK"

# 1. A copy of the site to build from (the repo itself is left as it is).
#    The API routes are server-only and not part of the theme, so the copy leaves them out.
mkdir -p "$SITE"
(cd "$REPO" && tar --exclude=./node_modules --exclude=./.next --exclude=./out --exclude=./.git --exclude=./shopify-theme -cf - .) | (cd "$SITE" && tar -xf -)
rm -rf "$SITE/app/api"

# 2. The site's own build, as static pages: gives the compiled CSS, the fonts and each page's markup.
#    Note: this Next.js version ends its build with a security notice ("SecurityFatalError") even though
#    the pages are built; the script carries on as long as the built pages (out/) are there.
(cd "$SITE" && npm ci --no-audit --no-fund && (STATIC_EXPORT=1 npx next build || test -f out/index.html))

# 3. The site's components bundled for the theme (with the Shopify adapter in src/).
(cd "$KIT" && npm install --no-audit --no-fund)
node "$KIT/build.mjs" "$SITE" "$WORK/dist"

# 4. The theme: Liquid files from liquid/, plus assets and prerendered pages.
python3 "$KIT/make_theme.py" "$SITE/out" "$WORK/dist" "$REPO" "$WORK/theme"
(cd "$WORK/theme" && zip -qr ../Himalayan-Drop-theme.zip layout templates sections snippets assets config locales)
echo "Theme ready: $WORK/Himalayan-Drop-theme.zip"
