// base.png と head.png を埋め込んだビフォーアフターのスライダーを作る
// Artifacts の HTML は <script> タグが動かないので、操作はタグのイベントに書く
import { readFileSync, writeFileSync } from 'node:fs';
const uri = f => 'data:image/png;base64,' + readFileSync(f).toString('base64');
const sha = (process.env.HEAD_SHA || '').slice(0, 7);
const set = v => `var w=this.closest('.wrap');w.style.setProperty('--split',${v}+'%');w.querySelector('input').value=${v}`;
const drag = `var r=this.getBoundingClientRect(),v=Math.max(0,Math.min(100,(event.clientX-r.left)/r.width*100));${set('v')}`;
writeFileSync('visual-diff.html', `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>見た目の変化</title><style>
body{margin:0;padding:24px 28px;font-family:-apple-system,"Hiragino Sans",sans-serif;color:#3f3f46;background:#fafafa}
h1{font-size:18px;font-weight:600;margin:0 0 4px}p{margin:0 0 16px;font-size:14px;color:#71717a}
.wrap{--split:50%}.heads{display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:6px;color:#71717a}.heads b{color:#2f6f63}
.canvas{position:relative;cursor:ew-resize;user-select:none;touch-action:none;border-radius:8px;overflow:hidden;box-shadow:0 2px 14px rgba(0,0,0,.08)}
.canvas img{display:block;width:100%;pointer-events:none}.clip{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--split)) 0 0)}
.line{position:absolute;top:0;bottom:0;left:var(--split);width:2px;background:#2f6f63}
.bar{display:flex;gap:12px;align-items:center;margin-top:12px;font-size:13px}.bar input{flex:1;accent-color:#2f6f63}
</style></head><body>
<h1>見た目の変化</h1><p>左が main、右がこの PR（${sha}）です。画像をつかんで左右に動かすと見比べられます。</p>
<div class="wrap"><div class="heads"><span>main</span><b>この PR</b></div>
<div class="canvas" onpointerdown="this.setPointerCapture(event.pointerId);this.dataset.d=1;${drag}" onpointermove="if(this.dataset.d){${drag}}" onpointerup="delete this.dataset.d">
<img src="${uri('head.png')}" alt="この PR"><div class="clip"><img src="${uri('base.png')}" alt="main"></div><div class="line"></div></div>
<div class="bar"><span>main</span><input type="range" value="50" aria-label="main とこの PR の境目" oninput="this.closest('.wrap').style.setProperty('--split',this.value+'%')"><span>この PR</span></div></div>
</body></html>`);
