import fs from 'fs';
const t = fs.readFileSync('index.html', 'utf8');
const hx = t.indexOf('id="hx"');
const css = t.slice(t.indexOf('hx', 280000) >= 0 ? t.lastIndexOf('<style>', hx) : 0, hx);
console.log('style block length', css.length);
const show = (k, n = 420) => { let i = css.indexOf(k); if (i < 0) return console.log(k, 'NOT FOUND'); console.log('\n>>', k, '@', i, '\n' + css.slice(i, i + n)); };
show('.hx{'); show('.hx-card{'); show('.hx-card b'); show('.hx-media{'); show('.hx-media i'); show('.hx-grid{'); show('.hx-sec{'); show('.hx-w{');
// global-ish rules inside .hx style
for (const m of css.matchAll(/(^|\n|\.hx[^{}]*?)\b(button|select|img|a|input|b|span|svg)\b[^{\n]*\{[^}]*\}/g)) {
  const s = m[0].trim();
  if (/\.hx\s+(a|button|select|img|b|span|input|svg)\b/.test(s) || /^\.hx\b\s/.test(s)) console.log('\nGENERIC:', s.slice(0, 240));
}
console.log('\nall selectors starting with .hx (list):');
console.log([...new Set([...css.matchAll(/\.hx[\w-]*/g)].map(x => x[0]))].join(' '));
