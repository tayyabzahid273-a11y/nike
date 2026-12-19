import fs from 'fs';
const t = fs.readFileSync('index.html', 'utf8');
const mainStart = t.indexOf('<div id="main"'), mainClose = t.indexOf('<div id="overlay">');
console.log('mainStart', mainStart, 'overlay', mainClose);
// strip escaped/embedded script blobs: find <script ...> ... </script> ranges inside main
const scripts = [];
const reS = /<script\b[^>]*>/g; let m;
while ((m = reS.exec(t))) { const end = t.indexOf('</script>', m.index); scripts.push([m.index, end + 9, m[0].slice(0, 90)]); }
console.log('script ranges (start<300000):'); scripts.filter(s => s[0] < 300000).forEach(s => console.log('  ', s[0], s[1], JSON.stringify(s[2])));
const inScript = i => scripts.some(s => i >= s[0] && i < s[1]);
for (const nm of ['Air Jordan 12 Retro', 'Tatum 5 Orbit', 'Luka 5', 'Tshirt', 'Sweatshirt Plus', 'Hoodie Black', 'Sweatshirt<', '>Hoodie<']) {
  let idx = -1, out = [];
  while ((idx = t.indexOf(nm, idx + 1)) >= 0) out.push(idx + (inScript(idx) ? 'S' : (idx < mainClose ? 'M' : 'H')));
  console.log(nm, '=>', out.join(' '));
}
// What is around 274381?
console.log('\n--- around 274381 ---');
console.log(JSON.stringify(t.slice(274150, 274700)));
// hx block sections
const hx = t.indexOf('<div class="hx" id="hx"');
console.log('\n--- hx sections ---');
const hs = t.slice(hx, t.indexOf('<style id="hx-css"'));
for (const mm of hs.matchAll(/<(section|div|footer|nav)[^>]*(class="[^"]*"|id="[^"]*")[^>]*>/g)) { if (/hx-sec|hx-cta|hx-foot|hx-grid|hx-row|hx-cats|hx-feats|hx-stats|hx-faq|hx-btns/.test(mm[0])) console.log('  ', mm[0].slice(0, 150)); }
