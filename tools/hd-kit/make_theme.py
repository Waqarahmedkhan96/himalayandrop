#!/usr/bin/env python3
"""Assemble the Shopify theme from the site's own build.

Usage: make_theme.py <export-dir (next build output: out/)> <bundle-dir (dist/)> <repo-dir> <theme-out-dir>

- assets/: the site's compiled CSS (unchanged rules), its fonts, its images, the bundled JS
- snippets/hd-pre-*.liquid: the site's server-rendered markup per page and language (first paint + SEO)
- layout/, sections/, templates/, config/, locales/ from liquid/
"""
import json, os, re, shutil, sys, glob

EXP, DIST, REPO, OUT = [os.path.abspath(a) for a in sys.argv[1:5]]
KIT = os.path.dirname(os.path.abspath(__file__))
_idx = open(os.path.join(EXP, 'index.html')).read()
CSS_ORDER = list(dict.fromkeys(re.findall(r'_next/static/chunks/([^"]+\.css)', _idx)))

HANDLE_TO_SHOPIFY = {'shilajit-silver-resin': 'shilajit-premium-resin'}
PAGES = {
    '/shop/': '/collections/all', '/about/': '/pages/about-us', '/about/haroon-ur-rashid/': '/pages/haroon-ur-rashid', '/our-story/': '/pages/our-story',
    '/our-shilajit/': '/pages/our-shilajit', '/how-to-use/': '/pages/how-to-use',
    '/certificates/': '/pages/certifications', '/faq/': '/pages/faq', '/distributors/': '/pages/distributors',
    '/contact/': '/pages/contact-us', '/reviews/': '/pages/reviews', '/ingredients/': '/pages/ingredients', '/quiz/': '/pages/quiz',
    '/lab-results/': '/pages/lab-results', '/process/': '/pages/the-process', '/rewards/': '/pages/rewards',
    '/bundles/': '/pages/bundles', '/blog/': '/pages/journal', '/account/': '/account',
    '/account/login/': '/pages/login', '/account/register/': '/pages/register',
}
# Prerendered pages: (export path without language, view key, props)
ROUTES = [('/', 'home', {})] + [(p, p.strip('/'), {}) for p in PAGES if not p.startswith('/account')]
ROUTES = [(p, {'shop': 'shop', 'blog': 'blog', 'about/haroon-ur-rashid': 'haroon-ur-rashid'}.get(v, v), pr) for p, v, pr in ROUTES]

FILE_URLS = {
    # Images kept in Shopify Files (Content > Files) under their theme asset names, not as theme assets.
    **{p: 'https://cdn.shopify.com/s/files/1/0952/7715/4640/files/' + ('i_' + p[len('/images/'):].replace('/', '__')) for p in [
        '/images/pdp/gold-resin/pack-front.webp', '/images/pdp/silver-resin/pack-front.webp',
        '/images/pdp/gummies/pack-front.webp', '/images/pdp/gummies/pack-back.webp',
        '/images/pdp/drops/pack-front.webp', '/images/pdp/drops/pack-back.webp',
        '/images/pdp/capsules/pack-front.webp', '/images/pdp/capsules/pack-back.webp',
        '/images/experts/haroon/clinic.webp', '/images/experts/haroon/consultation.webp', '/images/experts/haroon/coat.webp',
        '/images/about/haroon-desk.webp', '/images/about/haroon-studio.webp',
        '/images/nav/all-jars.webp', '/images/nav/contact-envelope.webp', '/images/nav/journal-peaks.webp',
        '/images/thumbs/only-gold.webp', '/images/thumbs/only-silver.webp', '/images/thumbs/only-gummies.webp',
        '/images/thumbs/only-drops.webp', '/images/thumbs/only-capsules.webp', '/images/thumbs/bundle-viking-box.webp',
        '/images/bundles/viking-box.webp']},
    '/images/hero/skardu.webp': 'https://cdn.shopify.com/s/files/1/0952/7715/4640/files/hero-skardu.webp?v=1797165720',
    '/images/hero/skardu-m.webp': 'https://cdn.shopify.com/s/files/1/0952/7715/4640/files/hero-skardu-m.webp?v=1797165731',
}

def asset_name(p):
    return 'i_' + re.sub(r'^/images/', '', p).replace('/', '__')

def map_path(path):
    if path in ('', '/'):
        return '/'
    w = path if path.endswith('/') else path + '/'
    if w in PAGES:
        return PAGES[w]
    m = re.match(r'^/products/([^/]+)/$', w)
    if m:
        return '/products/' + HANDLE_TO_SHOPIFY.get(m.group(1), m.group(1))
    m = re.match(r'^/blog/([^/]+)/$', w)
    if m:
        return '/pages/journal?post=' + m.group(1)
    m = re.match(r'^/policies/([^/]+)/$', w)
    if m:
        return '/pages/policies?p=' + m.group(1)
    return path

def to_shopify(href):
    if not href.startswith('/') or href.startswith('//'):
        return href
    hsh = ''
    if '#' in href:
        href, hsh = href.split('#', 1); hsh = '#' + hsh
    q = ''
    if '?' in href:
        href, q = href.split('?', 1); q = '?' + q
    prefix = ''
    m = re.match(r'^/(da)(/|$)', href)
    if m:
        prefix, href = '/da', href[3:] or '/'
    if not href and not q and hsh:
        return hsh
    out = map_path(href or '/')
    if q and '?' in out:
        q = '&' + q[1:]
    out = prefix + ('' if (out == '/' and prefix) else out) + q + hsh
    return out or '/'

def body_markup(html):
    b = html[html.index('<body'):]
    b = b[b.index('>') + 1:b.rindex('</body>')]
    b = re.sub(r'^<div hidden="">.*?</div>', '', b, flags=re.S)
    # Next.js runtime scripts out; JSON-LD stays.
    b = re.sub(r'<script(?![^>]*application/ld\+json)[^>]*>.*?</script>', '', b, flags=re.S)
    b = b.replace('https://himalayandrop.vercel.app', 'https://www.himalayandrop.com')
    # Images -> theme assets, links -> Shopify paths.
    b = re.sub(r'/images/[^\s"\'),&]+', lambda m: FILE_URLS.get(m.group(0)) or ('{{ hd_a }}' + asset_name(m.group(0))), b)
    b = re.sub(r'href="(/[^"]*)"', lambda m: 'href="%s"' % to_shopify(m.group(1).replace('&amp;', '&')).replace('&', '&amp;'), b)
    # Keep any literal Liquid-looking text inert.
    b = b.replace('{%', '{{ "{%" }}')
    b = re.sub(r'\{\{(?! hd_a \}\}|\s*"\{%")', '{{ "{{" }}', b)
    return b

def write(rel, data, mode='w'):
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, mode) as f:
        f.write(data)

shutil.rmtree(OUT, ignore_errors=True)
shutil.copytree(os.path.join(KIT, 'liquid'), OUT)

# CSS: the site's compiled stylesheets in order; fonts and images resolve next to it in assets/.
css = ''
for name in CSS_ORDER:
    css += open(os.path.join(EXP, '_next/static/chunks', name)).read() + '\n'
css = re.sub(r'url\(\.\./media/([^)]+)\)', r'url(\1)', css)
css = re.sub(r'url\((["\']?)/images/([^)"\']+)\1\)', lambda m: 'url(%s)' % (FILE_URLS.get('/images/' + m.group(2)) or asset_name('/images/' + m.group(2))), css)
# The myth envelope pictures are served from the store's Files (Content > Files), like on the live theme.
css = re.sub(r'url\((i_myth__[^)]+)\)', r'url(https://cdn.shopify.com/s/files/1/0952/7715/4640/files/\1)', css)
write('assets/hd.css', css)
for f in glob.glob(os.path.join(EXP, '_next/static/media/*')):
    shutil.copy(f, os.path.join(OUT, 'assets', os.path.basename(f)))

# Images and icons.
for f in glob.glob(os.path.join(REPO, 'public/images/**/*'), recursive=True):
    if os.path.isfile(f):
        rel = '/' + os.path.relpath(f, os.path.join(REPO, 'public'))
        shutil.copy(f, os.path.join(OUT, 'assets', asset_name(rel)))
for f in ['favicon.png', 'favicon.ico', 'apple-touch-icon.png', 'icon-512.png', 'og.jpg']:
    shutil.copy(os.path.join(REPO, 'public', f), os.path.join(OUT, 'assets', 'hd-' + f))

# JS bundle.
for f in glob.glob(os.path.join(DIST, '*.js')):
    shutil.copy(f, os.path.join(OUT, 'assets', os.path.basename(f)))

# Prerendered markup per page and language.
pre = []
def add_pre(key, path):
    p = os.path.join(EXP, path.strip('/'), 'index.html')
    if not os.path.exists(p):
        print('missing export', path); return
    name = 'hd-pre-' + key
    head = "{%- assign hd_a = 'hd-app.js' | asset_url | split: 'hd-app.js' | first -%}\n"
    write('snippets/%s.liquid' % name, head + body_markup(open(p).read()))
    pre.append(name)

for lang in ('en', 'da'):
    lp = '' if lang == 'en' else '/da'
    for path, view, _ in ROUTES:
        add_pre('%s-%s' % (view, lang), lp + path)
    for d in sorted(glob.glob(os.path.join(EXP, lp.strip('/'), 'products', '*', 'index.html'))):
        h = os.path.basename(os.path.dirname(d))
        add_pre('product-%s-%s' % (h, lang), '%s/products/%s/' % (lp, h))

# The prerender picker (render needs literal names).
lines = ['{%- comment -%} Generated by make_theme.py: picks the prerendered markup for this page. {%- endcomment -%}',
         '{%- case hd_pre -%}']
for n in pre:
    lines.append("{%%- when '%s' -%%}{%%- render '%s' -%%}" % (n[len('hd-pre-'):], n))
lines.append('{%- endcase -%}')
write('snippets/hd-pre.liquid', '\n'.join(lines) + '\n')

sizes = sorted(((os.path.getsize(os.path.join(OUT, 'snippets', n + '.liquid')), n) for n in pre), reverse=True)
print('prerendered', len(pre), 'largest', sizes[:3])
print('assets', len(os.listdir(os.path.join(OUT, 'assets'))))
