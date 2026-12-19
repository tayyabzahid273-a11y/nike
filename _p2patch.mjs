import fs from 'fs';
for (const f of ['index.html', 'collection.html', 'lookbook.html']) {
  let t = fs.readFileSync(f, 'utf8');
  if (t.includes('cart.js') || t.includes('cart.css')) { console.log(f, 'ALREADY PATCHED'); continue; }
  const headEnd = t.indexOf('</head>');
  const bodyEnd = t.lastIndexOf('</body>');
  if (headEnd < 0 || bodyEnd < 0) { console.log(f, 'MISSING TAGS'); continue; }
  const linkTag = '<link rel="stylesheet" href="cart.css">';
  const scriptTag = '<script src="cart.js" defer></script>';
  t = t.slice(0, headEnd) + linkTag + '\n' + t.slice(headEnd);
  const be = t.lastIndexOf('</body>');
  t = t.slice(0, be) + scriptTag + '\n' + t.slice(be);
  fs.writeFileSync(f, t);
  console.log(f, 'patched: link@' + headEnd + ' script@' + be);
}
