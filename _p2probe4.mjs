import fs from 'fs';
const t = fs.readFileSync('index.html', 'utf8');
const hx = t.indexOf('<div class="hx" id="hx"');
const end = t.indexOf('<style id="hx-css"');
console.log('hx', hx, 'css style at', end);
const block = t.slice(hx, end === -1 ? t.length : end);
console.log('block len', block.length);
for (const m of block.matchAll(/<(section|div|footer)[^>]*>/g)) {
  if (/hx-sec|hx-cta|hx-foot|hx-grid|hx-row|hx-cats|hx-feats|hx-stats|hx-faq|hx-btns|hx-ctl/.test(m[0])) console.log(m.index, m[0].slice(0, 160));
}
console.log('\n--- footer/cta area ---');
const f = block.lastIndexOf('hx-foot');
console.log(block.slice(f - 1500, f + 700));
