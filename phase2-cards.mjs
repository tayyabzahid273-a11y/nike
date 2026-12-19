import fs from 'fs';
const t = fs.readFileSync('index.html', 'utf8');
let i = t.indexOf('hx-grid');
console.log('--- context before hx-grid ---');
console.log(t.slice(Math.max(0, i - 400), i + 150).replace(/\s+/g, ' '));
const j = t.indexOf('<a class="hx-card');
console.log('--- first hx-card (900 chars) ---');
console.log(t.slice(j, j + 900));
console.log('--- hx-card count:', (t.match(/class="hx-card/g) || []).length, '| hx-grid count:', (t.match(/hx-grid/g) || []).length);
// tail before </body>
const b = t.lastIndexOf('</body>');
console.log('--- tail (600 chars before </body>) ---');
console.log(t.slice(Math.max(0, b - 600), b + 10));
// where does the hx-grid live relative to framer root/body?
console.log('--- hx-grid offset vs </head>:', i, 'headEnd:', t.indexOf('</head>'), 'of total', t.length);
