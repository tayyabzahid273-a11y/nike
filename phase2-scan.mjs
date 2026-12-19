import fs from 'fs';

const norm = s => s.toLowerCase().replace(/\s+/g, ' ').trim();
const NAMES = ['air jordan 12 retro','tatum 5 orbit','luka 5','tshirt','sweatshirt','sweatshirt plus','hoodie','hoodie black'];

for (const f of ['index.html', 'collection.html', 'lookbook.html']) {
  const t = fs.readFileSync(f, 'utf8');
  console.log(`\n===== ${f} (len ${t.length}) =====`);
  console.log('</head> count:', (t.match(/<\/head>/gi) || []).length,
    '| cart.js already present:', t.includes('cart.js'),
    '| styles.css link:', /styles\.css/.test(t));
  const hrefs = (t.match(/href="#"/g) || []).length;
  console.log('href="#" count:', hrefs);
  // context samples around href="#"
  const seen = new Set();
  let n = 0;
  for (const m of t.matchAll(/href="#"/g)) {
    const s = Math.max(0, m.index - 80);
    const ctx = t.slice(s, m.index + 60).replace(/\r?\n/g, ' ').replace(/\s+/g, ' ');
    const key = ctx.slice(-40);
    if (seen.has(key)) continue;
    seen.add(key);
    if (n++ >= 4) break;
    console.log(`  …${ctx}…`);
  }
  // product names present?
  for (const nm of NAMES) {
    const c = (t.match(new RegExp(nm, 'gi')) || []).length;
    if (c) console.log(`  name "${nm}": ${c}`);
  }
}
