import * as esbuild from 'esbuild';
import path from 'node:path';
import fs from 'node:fs';
const REPO = '/home/claude/himalayandrop';
const ext = ['react', 'react/jsx-runtime', 'react-dom', '@/lib/cart', '@/lib/shopify'];
const resolveFile = (base) => { for (const e of ['', '.js', '.jsx']) { const f = base + e; if (fs.existsSync(f) && fs.statSync(f).isFile()) return f; } return null; };
const r = await esbuild.build({
  entryPoints: [path.join(REPO, '.inject-entry.jsx')], bundle: true, format: 'esm', write: false, minify: true,
  charset: 'utf8', target: ['es2020', 'safari15'], jsx: 'automatic', loader: { '.js': 'jsx' },
  plugins: [{ name: 'x', setup(b) {
    b.onResolve({ filter: /.*/ }, (a) => {
      if (ext.includes(a.path)) return { path: a.path, external: true };
      if (a.path === './LangProvider') return { path: 'LANG', external: true };
      if (a.path === './LLink') return { path: 'LLINK', external: true };
      if (a.path.startsWith('@/')) return { path: resolveFile(path.join(REPO, a.path.slice(2))) };
      return null;
    });
  } }],
});
process.stdout.write(r.outputFiles[0].text);
