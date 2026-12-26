import * as esbuild from 'esbuild';
import path from 'node:path';
const REPO='/home/claude/himalayandrop', KIT='/home/claude/hd-kit';
await esbuild.build({ entryPoints:['/tmp/abar-ssr.jsx'], bundle:true, platform:'node', format:'cjs', outfile:'/tmp/abar-ssr.cjs', jsx:'automatic', loader:{'.js':'jsx'}, nodePaths:['/home/claude/build/node_modules'], logLevel:'error',
 define:{'process.env.NODE_ENV':'"production"'},
 plugins:[{name:'a',setup(b){
  b.onResolve({filter:/^@\//},a=>({path:path.join(REPO,a.path.slice(2))+(a.path.endsWith('.js')||a.path.endsWith('.jsx')?'':(require_ext(path.join(REPO,a.path.slice(2)))))}));
  b.onResolve({filter:/^next\/link$/},()=>({path:KIT+'/shims/next-link.jsx'}));
  b.onResolve({filter:/^next\/navigation$/},()=>({path:KIT+'/shims/next-navigation.js'}));
 }}]});
import fs from 'node:fs';
function require_ext(p){ for (const e of ['.jsx','.js']) if (fs.existsSync(p+e)) return e; return ''; }
