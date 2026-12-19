import fs from 'fs';
const t = fs.readFileSync('cart.css', 'utf8');
let d = 0, line = 1; const opens = [];
for (let i = 0; i < t.length; i++) {
  const c = t[i];
  if (c === '\n') line++;
  if (c === '{') { d++; opens.push(line); }
  if (c === '}') d--;
}
console.log('unclosed at lines:', opens.slice(d));
// show first 12 lines and the 380+ region
const ls = t.split('\n');
console.log('--- 375..395 ---'); ls.slice(374, 396).forEach((l, i) => console.log(375 + i, l.slice(0, 150)));
