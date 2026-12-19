import fs from 'fs';
const t = fs.readFileSync('index.html', 'utf8');
const re = /<a class="hx-card[^>]*>([\s\S]*?)<\/a>/g;
let m, n = 0;
while ((m = re.exec(t)) && n++ < 10) {
  const seg = m[1];
  const alt = (seg.match(/alt="([^"]*)"/) || [])[1];
  const name = (seg.match(/<b>([^<]*)<\/b>/) || [])[1];
  const meta = (seg.match(/<span>([^<]*)<\/span>/) || [])[1];
  console.log(n - 1, '| alt:', alt, '| name:', name, '| meta:', meta);
}
console.log('styles.css links:', (t.match(/href="styles\.css"/g) || []).length);
const c = fs.readFileSync('collection.html', 'utf8');
console.log('collection cards:');
const re2 = /<a class="card[^>]*>([\s\S]*?)<\/a>/g;
while ((m = re2.exec(c))) {
  const alt = (m[1].match(/alt="([^"]*)"/) || [])[1];
  const h3 = (m[1].match(/<h3>([^<]*)<\/h3>/) || [])[1];
  console.log('  alt:', alt, '| h3:', h3, '| cat:', (m[0].match(/data-cat="([^"]*)"/) || [])[1]);
}
console.log('collection pages.css link count:', (c.match(/href="pages\.css"/g) || []).length, '| lookbook:');
const l = fs.readFileSync('lookbook.html', 'utf8');
console.log('lookbook pages.css count:', (l.match(/href="pages\.css"/g) || []).length, 'rail.css count:', (l.match(/href="rail\.css"/g) || []).length, 'a.card count:', (l.match(/class="card"/g) || []).length);


