import fs from 'fs';
const t = fs.readFileSync('index.html', 'utf8');
const hx = t.indexOf('id="hx"');
// div balance from <div id="main"> to find where #main closes
const start = t.indexOf('<div id="main"');
let i = start, depth = 0, closeAt = -1;
const re = /<div\b|>|<\/div>/g; // not reliable; do simple scan
let pos = start, d = 0;
while (true) {
  const o = t.indexOf('<div', pos), c = t.indexOf('</div>', pos);
  if (c === -1) break;
  if (o !== -1 && o < c) { d++; pos = o + 4; } else { d--; pos = c + 6; if (d === 0) { closeAt = c; break; } }
}
console.log('main start', start, 'main close', closeAt, 'hx at', hx, '-> hx inside #main?', hx < closeAt);
console.log('total len', t.length, 'svg-templates at', t.indexOf('id="svg-templates"'));
console.log('context at main close:', JSON.stringify(t.slice(closeAt - 260, closeAt + 160)));
// inline scripts after mains
let re2 = /<script>([\s\S]*?)<\/script>/g, m;
while ((m = re2.exec(t))) { if (m.index > 200000) console.log('\n== INLINE SCRIPT @', m.index, 'len', m[1].length, '==\n' + m[1].slice(0, 700)); }
