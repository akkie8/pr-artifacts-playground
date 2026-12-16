// main と PR の index.html を同じ大きさで撮る: node scripts/shoot.mjs base/index.html index.html
import { chromium } from '@playwright/test';
const [base, head] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 640 } });
for (const [file, out] of [[base, 'base.png'], [head, 'head.png']]) {
  await p.goto('file://' + process.cwd() + '/' + file);
  await p.waitForTimeout(500);
  await p.screenshot({ path: out });
}
await b.close();
