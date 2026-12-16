// Playwright の JSON レポートから、落ちたテストとスクショを Markdown にする
// 添付する画像のパスは attach.txt に1行ずつ書く
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
const r = JSON.parse(readFileSync('e2e.json', 'utf8'));
const specs = r.suites.flatMap(function walk(s) { return [...(s.specs || []), ...(s.suites || []).flatMap(walk)]; });
const failed = specs.filter(s => !s.ok);
const strip = t => (t || '').replace(/\u001b\[[0-9;]*m/g, '');
let md = `# E2E の結果\n\n${specs.length} 件中 ${failed.length} 件が落ちました。\n\n`;
md += '| テスト | 結果 |\n|---|---|\n' + specs.map(s => `| ${s.title} | ${s.ok ? 'OK' : 'NG'} |`).join('\n') + '\n';
const attach = [];
failed.forEach((s, i) => {
  const res = s.tests[0].results.at(-1);
  md += `\n## ${s.title}\n\n\`\`\`\n${strip(res.error?.message).split('\n').slice(0, 12).join('\n')}\n\`\`\`\n`;
  const shot = res.attachments.find(a => a.name === 'screenshot');
  if (shot) { const f = `./fail-${i + 1}.png`; copyFileSync(shot.path, f); attach.push(f); md += `\n![落ちたときの画面](${f})\n`; }
});
writeFileSync('e2e.md', md);
writeFileSync('attach.txt', attach.join('\n'));
