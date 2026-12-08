#!/usr/bin/env python3
"""Local stand-in for Shopify's Liquid output, to test the theme's JS before uploading.
Writes testsite/<shopify path>/index.html for a few pages, with /assets/ = theme/assets."""
import json, os, re, shutil

T = 'theme'
OUT = 'testsite'
shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)
os.symlink(os.path.abspath(T + '/assets'), OUT + '/assets')

PRODUCTS = []
for h, title, price, vid in [
    ('shilajit-premium-resin', 'Shilajit Resin Premium Edition', 499, 1001),
    ('shilajit-gold-resin', 'Shilajit Resin Gold Edition', 399, 1002),
    ('shilajit-gummies', 'Shilajit Gummies', 299, 1003),
    ('shilajit-drops', 'Shilajit Drops', 349, 1004),
    ('shilajit-capsules', 'Shilajit Capsules', 329, 1005)]:
    PRODUCTS.append({'id': 'gid://shopify/Product/%d' % vid, 'handle': h, 'title': title, 'description': 'Desc', 'availableForSale': True,
                     'featuredImage': None, 'priceRange': {'minVariantPrice': {'amount': price, 'currencyCode': 'DKK'}},
                     'variants': {'nodes': [{'id': 'gid://shopify/ProductVariant/%d' % vid}]}, 'requiresSellingPlan': False,
                     'sellingPlanGroups': {'nodes': []}, 'subtitle': None})

def page(url, view, path, lang, pre, props=None):
    body = ''
    if pre:
        s = open('%s/snippets/hd-pre-%s.liquid' % (T, pre)).read()
        s = s.split('\n', 1)[1].replace('{{ hd_a }}', '/assets/').replace('{{ "{{" }}', '{{').replace('{{ "{%" }}', '{%')
        body = s
    hd = {'lang': lang, 'view': view, 'path': path, 'props': props or {}, 'assetBase': '/assets/', 'shopifyPath': url, 'products': PRODUCTS}
    html = f'''<!doctype html><html lang="{lang}" dir="ltr" data-lang="{lang}" data-cd="off"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/assets/hd.css"><link rel="stylesheet" href="/assets/hd-abar.css">
<script>window.Shopify={{routes:{{root:"{'/da/' if lang == 'da' else '/'}"}}}}</script></head><body>
<div class="shopify-section hd-section"><div id="hd-root">{body}</div><script>window.HD={json.dumps(hd)};</script></div>
<script type="module" src="/assets/hd-app.js"></script></body></html>'''
    d = OUT + url.rstrip('/')
    os.makedirs(d, exist_ok=True)
    open(d + '/index.html', 'w').write(html)

page('/', 'home', '/', 'en', 'home-en')
page('/da/', 'home', '/', 'da', 'home-da')
page('/collections/all', 'shop', '/shop/', 'en', 'shop-en')
page('/products/shilajit-gold-resin', 'product', '/products/shilajit-gold-resin/', 'en', 'product-shilajit-gold-resin-en', {'handle': 'shilajit-gold-resin'})
page('/products/shilajit-premium-resin', 'product', '/products/shilajit-silver-resin/', 'en', 'product-shilajit-silver-resin-en', {'handle': 'shilajit-silver-resin'})
page('/pages/our-story', 'our-story', '/our-story/', 'en', 'our-story-en')
print('ok')
