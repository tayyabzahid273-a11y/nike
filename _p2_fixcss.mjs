import fs from 'fs';
let t = fs.readFileSync('cart.css', 'utf8').replace(/\r\n/g, '\n');
const ls = t.split('\n');
// find and report lines that lack closing } (depth>1 outside media)
let d = 0;
for (let i = 0; i < ls.length; i++) {
  const l = ls[i];
  const o = (l.match(/\{/g) || []).length, c = (l.match(/\}/g) || []).length;
  const before = d; d += o - c;
  if (d > 1 && o && !/^\s*(html|body|@)/.test(l)) {
    // report only lines starting a top-level rule
  }
  if (o > c && l.includes('{') && !l.trim().endsWith('{') && !l.includes('}')) {
    console.log('NO CLOSE on line', i + 1, '::', l);
  }
  if (o > c && l.includes('{') && l.trim().endsWith('{')) {
    console.log('BLOCK OPEN line', i + 1, '::', l.trim(), 'depth now', d);
  }
}
console.log('final depth', d);
