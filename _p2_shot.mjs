import fs from 'fs';
import { launch, sleep } from './_p2_cdp.mjs';
const BASE = 'http://localhost:8123';
const b = await launch();
try {
  await b.goto(BASE + '/index.html');
  await b.evaluate(`(() => { localStorage.removeItem('tayyabs-cart-v1'); const c = [...document.querySelectorAll('.hx-card')].find(c => c.querySelector('b').textContent === 'Air Jordan 12 Retro'); c.scrollIntoView({ block: 'center' }); })()`);
  await sleep(1200);
  await b.evaluate(`(() => { const c = [...document.querySelectorAll('.hx-card')].find(c => c.querySelector('b').textContent === 'Air Jordan 12 Retro'); c.querySelector('.tw-add').click(); })()`);
  await sleep(600);
  await b.S('Page.captureScreenshot', { format: 'png' }).then(s => fs.writeFileSync('_p2_index_cards.png', Buffer.from(s.data, 'base64')));
  await sleep(5200); // let toast auto-hide
  const toastGone = await b.evaluate(`document.getElementById('tw-toast').hidden`);
  console.log('toast auto-hides:', toastGone);
  await b.evaluate(`(() => { const c = [...document.querySelectorAll('.hx-card')].find(c => c.querySelector('b').textContent === 'Tshirt'); c.querySelector('.tw-buynow').click(); })()`);
  await sleep(900);
  const afterBuy = await b.evaluate(`(() => ({ toastHidden: document.getElementById('tw-toast').hidden, on: document.getElementById('tayyabs-cart-root').classList.contains('tw-on'), focus: document.activeElement.id }))()`);
  console.log('after Buy Now:', JSON.stringify(afterBuy));
  await b.S('Page.captureScreenshot', { format: 'png' }).then(s => fs.writeFileSync('_p2_index_buy.png', Buffer.from(s.data, 'base64')));
  console.log('non-405 exceptions:', b.logs.exceptions.filter(e => !/#405/.test(e)));
} finally { await b.close(); }
