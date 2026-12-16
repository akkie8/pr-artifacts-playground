// アプリを1つの HTML にまとめる。Artifacts の HTML は <script> タグが動かないので、
// バンドルを text/plain で置き、画像の onerror から script 要素を作って流し込む
const { build } = await import(process.env.ESBUILD || 'esbuild');
import { readFileSync, writeFileSync } from 'node:fs';
const out = await build({ entryPoints: ['app/src/main.jsx'], bundle: true, minify: true, write: false, jsx: 'automatic', format: 'iife', define: { 'process.env.NODE_ENV': '"production"' }, nodePaths: (process.env.NODE_PATH || '').split(':').filter(Boolean) });
const js = out.outputFiles[0].text.replaceAll('</script', '<\\/script');
const css = readFileSync('app/src/style.css', 'utf8');
writeFileSync(process.argv[2] || 'app-artifact.html', `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>お知らせ</title><style>${css}</style></head><body>
<div id="root"></div>
<script type="text/plain" id="bundle">${js}</script>
<img alt="" src="data:," style="display:none" onerror="var s=document.createElement('script');s.textContent=document.getElementById('bundle').textContent;document.body.appendChild(s)">
</body></html>`);
console.log('bytes', js.length);
