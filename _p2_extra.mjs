import fs from 'fs';
import { launch, sleep } from './_p2_cdp.mjs';
const BASE = 'http://localhost:8123';
const b = await launch();
try {
  await b.S('Page.enable');
  await b.goto(BASE + '/collection.html');
  await b.evaluate(`localStorage.removeItem('tayyabs-cart-v1')`);
  await b.goto(BASE + '/collection.html');
  const empty0 = await b.evaluate(`(() => ({ badge: document.getElementById('tw-fab-count').textContent, badgeHidden: document.getElementById('tw-fab-count').hidden, fabLabel: document.getElementById('tw-fab').getAttribute('aria-label') }))()`);
  console.log('EMPTY FAB:', JSON.stringify(empty0));
  await b.evaluate(`document.getElementById('tw-fab').click()`);
  await sleep(700);
  const empty = await b.evaluate(`(() => ({ emptyVisible: !document.getElementById('tw-empty').hidden, itemsHidden: document.getElementById('tw-items').hidden, sumHidden: document.getElementById('tw-sum').hidden, formHidden: document.getElementById('tw-form').hidden, emptyText: document.getElementById('tw-empty').textContent.replace(/\\s+/g, ' ').trim().slice(0, 90) }))()`);
  console.log('EMPTY STATE:', JSON.stringify(empty));
  let shot = await b.S('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('_p2_empty.png', Buffer.from(shot.data, 'base64'));

  // add items on collection then reload to check styles on cards
  await b.evaluate(`document.getElementById('tw-close').click()`);
  await sleep(500);
  await b.evaluate(`(() => { const c = [...document.querySelectorAll('.card')].find(c => c.querySelector('h3').textContent === 'Tatum 5 Orbit'); c.querySelector('.tw-add').click(); const d = [...document.querySelectorAll('.card')].find(c => c.querySelector('h3').textContent === 'Hoodie'); d.querySelector('.tw-add').click(); d.querySelector('.tw-add').click(); })()`);
  await sleep(400);
  await b.evaluate(`window.scrollTo(0, 520)`);
  await sleep(1200);
  shot = await b.S('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('_p2_cards.png', Buffer.from(shot.data, 'base64'));
  await b.evaluate(`document.getElementById('tw-fab').click()`);
  await sleep(800);
  shot = await b.S('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('_p2_drawer.png', Buffer.from(shot.data, 'base64'));

  // styles sanity
  const styles = await b.evaluate(`(() => {
    const g = (sel, prop) => { const e = document.querySelector(sel); return e ? getComputedStyle(e)[prop] : null; };
    return {
      size: g('.card .tw-size', 'height'), add: g('.card .tw-add', 'height'), addBg: g('.card .tw-add', 'backgroundColor'), addColor: g('.card .tw-add', 'color'),
      buyBg: g('.card .tw-buynow', 'backgroundColor'), priceColor: g('.card .tw-price', 'color'), priceDisplay: g('.card .tw-price', 'display'), priceSize: g('.card .tw-price', 'fontSize'),
      order: g('#tw-order', 'backgroundColor'), drawerBg: g('#tw-drawer', 'backgroundColor'), fab: g('#tw-fab', 'backgroundColor'), badge: g('#tw-fab-count', 'backgroundColor'),
      toast: g('#tw-toast', 'backgroundColor'), err: g('#tw-err-name', 'color')
    };
  })()`);
  console.log('STYLES:', JSON.stringify(styles, null, 1));
  console.log('exceptions (non-405):', b.logs.exceptions.filter(e => !/#405/.test(e)));
} finally { await b.close(); }
