// Bundles the site's own React code (unchanged, read from REPO) into theme assets.
// Usage: node build.mjs <site-dir-with-node_modules> <out-dir>  (build.sh runs this for you)
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(process.argv[2] || '../build');
const OUT = path.resolve(process.argv[3] || 'dist');

const resolveFile = (base) => {
  for (const ext of ['', '.js', '.jsx', '/index.js', '/index.jsx']) {
    const f = base + ext;
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
};

const plugin = {
  name: 'hd',
  setup(b) {
    b.onResolve({ filter: /^@\// }, (a) => ({ path: resolveFile(path.join(REPO, a.path.slice(2))) }));
    b.onResolve({ filter: /^next\/link$/ }, () => ({ path: path.join(KIT, 'shims/next-link.jsx') }));
    b.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: path.join(KIT, 'shims/next-navigation.js') }));
    // Styles come from the site's own compiled CSS (assets/hd.css), so CSS imports are skipped here.
    b.onResolve({ filter: /\.css$/ }, (a) => ({ path: a.path, namespace: 'empty-css' }));
    b.onLoad({ filter: /.*/, namespace: 'empty-css' }, () => ({ contents: '', loader: 'js' }));
  },
};

const env = {
  NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN: 'hd-theme.storefront',
  NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN: 'theme',
  NEXT_PUBLIC_SHOPIFY_API_VERSION: '2026-07',
  NEXT_PUBLIC_SITE_URL: 'https://www.himalayandrop.com',
  NEXT_PUBLIC_CONTACT_ENDPOINT: '/api/contact',
  NODE_ENV: 'production',
};
const define = Object.fromEntries(Object.entries(env).map(([k, v]) => [`process.env.${k}`, JSON.stringify(v)]));
define['process.env.NEXT_PUBLIC_GA_ID'] = 'undefined';
define['process.env.NEXT_PUBLIC_GSC_VERIFICATION'] = 'undefined';

fs.rmSync(OUT, { recursive: true, force: true });
const r = await esbuild.build({
  entryPoints: { 'hd-app': path.join(KIT, 'src/entry.jsx') },
  bundle: true,
  splitting: true,
  format: 'esm',
  outdir: OUT,
  chunkNames: 'hd-c-[hash]',
  minify: true,
  target: ['es2020', 'safari15'],
  jsx: 'automatic',
  loader: { '.js': 'jsx' },
  define,
  nodePaths: [path.join(REPO, 'node_modules')],
  plugins: [plugin],
  logLevel: 'warning',
  metafile: true,
  legalComments: 'none',
});
fs.writeFileSync(path.join(OUT, 'meta.json'), JSON.stringify(r.metafile));
const files = fs.readdirSync(OUT).filter((f) => f.endsWith('.js'));
console.log(files.length, 'files', files.reduce((s, f) => s + fs.statSync(path.join(OUT, f)).size, 0), 'bytes');
