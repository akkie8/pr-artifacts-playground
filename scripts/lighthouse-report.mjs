// main と PR の Lighthouse の結果（base.json、head.json）を並べた HTML を作る
import { readFileSync, writeFileSync } from 'node:fs';
const [base, head] = ['lh-base.json', 'lh-head.json'].map(f => JSON.parse(readFileSync(f, 'utf8')));
const cats = [['performance', '性能'], ['accessibility', 'アクセシビリティ'], ['best-practices', 'おすすめの設定'], ['seo', 'SEO']];
const metrics = [['first-contentful-paint', '最初の描画'], ['largest-contentful-paint', '最大の描画'], ['total-blocking-time', '操作を待たせた時間'], ['cumulative-layout-shift', 'レイアウトのずれ'], ['total-byte-weight', '転送量']];
const score = (r, k) => Math.round(r.categories[k].score * 100);
const color = s => s >= 90 ? '#2f6f63' : s >= 50 ? '#b7791f' : '#9a4f2c';
const bar = s => `<div class="track"><div class="fill" style="width:${s}%;background:${color(s)}"></div></div><b style="color:${color(s)}">${s}</b>`;
const rows = cats.map(([k, n]) => {
  const a = score(base, k), b = score(head, k), d = b - a;
  return `<tr><th>${n}</th><td>${bar(a)}</td><td>${bar(b)}</td><td class="${d < 0 ? 'down' : d > 0 ? 'up' : ''}">${d > 0 ? '+' : ''}${d}</td></tr>`;
}).join('');
const val = (r, k) => k === 'total-byte-weight' ? Math.round(r.audits[k].numericValue / 1024) + ' KiB' : r.audits[k].displayValue;
const mrows = metrics.map(([k, n]) => `<tr><th>${n}</th><td>${val(base, k)}</td><td>${val(head, k)}</td></tr>`).join('');
writeFileSync('lighthouse.html', `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>Lighthouse の前後</title><style>
body{margin:0;padding:24px 28px;font-family:-apple-system,"Hiragino Sans",sans-serif;color:#2b2b2b;background:#fafafa}
h1{font-size:18px;font-weight:600;margin:0 0 4px}p{margin:0 0 16px;font-size:14px;color:#71717a}h2{font-size:15px;margin:24px 0 8px}
table{border-collapse:collapse;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.06);min-width:720px}
th,td{padding:12px 16px;border-bottom:1px solid #eeece7;text-align:left;font-size:14px}thead th{background:#f4f3ef;font-weight:600;color:#55524b}
tbody th{font-weight:500;width:170px}td{white-space:nowrap}.track{display:inline-block;width:160px;height:8px;background:#eeece7;border-radius:4px;margin-right:8px;vertical-align:middle}
.fill{height:8px;border-radius:4px}.down{color:#9a4f2c;font-weight:700}.up{color:#2f6f63;font-weight:700}
</style></head><body><h1>Lighthouse の前後</h1><p>main とこの PR（${(process.env.HEAD_SHA || '').slice(0, 7)}）の index.html を、同じ条件（デスクトップ）で計りました。</p>
<table><thead><tr><th></th><th>main</th><th>この PR</th><th>差</th></tr></thead><tbody>${rows}</tbody></table>
<h2>主な数値</h2><table><thead><tr><th></th><th>main</th><th>この PR</th></tr></thead><tbody>${mrows}</tbody></table></body></html>`);
