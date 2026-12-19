import { launch, sleep } from './_p2_cdp.mjs';

const BASE = 'http://localhost:8123';
const results = [];
const check = (name, pass, extra = '') => { results.push({ name, pass, extra }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${extra ? '  -> ' + extra : ''}`); };

const b = await launch();
try {
  /* ---------------------------------------------------------- index.html */
  await b.goto(BASE + '/index.html');

  const init = await b.evaluate(`(() => ({
    roots: document.querySelectorAll('#tayyabs-cart-root').length,
    fab: !!document.getElementById('tw-fab'),
    cards: document.querySelectorAll('.hx-card').length,
    enhanced: document.querySelectorAll('[data-tw-card="1"]').length,
    hxHref: [...document.querySelectorAll('.hx-card')].map(c => c.getAttribute('href')),
    selects: [...document.querySelectorAll('.hx-card select')].map(s => s.options.length),
    preselected: [...document.querySelectorAll('.hx-card select')].map(s => s.value),
    buttons: document.querySelectorAll('.hx-card .tw-add').length + '/' + document.querySelectorAll('.hx-card .tw-buynow').length,
    framerRoot: !!document.querySelector('[data-framer-root]'),
    framerMain: !!document.getElementById('main')
  }))()`);
  console.log(JSON.stringify(init));

  check('cart UI injected once', init.roots === 1 && init.fab);
  check('8 cards enhanced on index', init.enhanced === 8 && init.cards === 8);
  check('no card still links to #', init.hxHref.every(h => h === null), JSON.stringify(init.hxHref));
  check('footwear 5 sizes / apparel 4', JSON.stringify(init.selects) === JSON.stringify([5, 5, 5, 4, 4, 4, 4, 4]), JSON.stringify(init.selects));
  check('one size preselected each', init.preselected.every(v => !!v), JSON.stringify(init.preselected));
  check('Add + Buy on every card', init.buttons === '8/8', init.buttons);
  check('Framer root still intact', init.framerRoot && init.framerMain);

  /* add two products, different sizes */
  await b.evaluate(`(() => {
    const cards = [...document.querySelectorAll('.hx-card')];
    const jordan = cards.find(c => c.querySelector('b').textContent === 'Air Jordan 12 Retro');
    jordan.querySelector('select').value = 'UK 10';
    jordan.querySelector('.tw-add').click();
    const hoodie = cards.find(c => c.querySelector('b').textContent === 'Hoodie Black');
    hoodie.querySelector('select').value = 'L';
    hoodie.querySelector('.tw-add').click();
  })()`);
  await sleep(300);

  const afterAdd = await b.evaluate(`(() => ({
    badge: document.getElementById('tw-fab-count').textContent,
    badgeHidden: document.getElementById('tw-fab-count').hidden,
    toast: document.getElementById('tw-toast').hidden === false,
    toastText: document.getElementById('tw-toast-text').textContent,
    viewBtn: document.getElementById('tw-toast-view').textContent,
    stored: JSON.parse(localStorage.getItem('tayyabs-cart-v1')),
    url: location.href
  }))()`);
  check('badge shows 2', afterAdd.badge === '2' && !afterAdd.badgeHidden, afterAdd.badge);
  check('toast visible with View Cart', afterAdd.toast && afterAdd.viewBtn.trim() === 'View Cart', afterAdd.toastText);
  check('localStorage has 2 lines, correct prices',
    afterAdd.stored.items.length === 2 &&
    afterAdd.stored.items[0].price === 149 && afterAdd.stored.items[0].size === 'UK 10' &&
    afterAdd.stored.items[1].price === 199 && afterAdd.stored.items[1].size === 'L',
    JSON.stringify(afterAdd.stored.items.map(i => [i.name, i.size, i.price, i.qty])));
  check('clicking Add did not navigate to #', !afterAdd.url.endsWith('#'), afterAdd.url);

  /* toast View Cart opens the drawer */
  await b.evaluate(`document.getElementById('tw-toast-view').click()`);
  await sleep(600);
  const drawer = await b.evaluate(`(() => {
    const d = document.getElementById('tw-drawer');
    const r = d.getBoundingClientRect();
    return {
      on: document.getElementById('tayyabs-cart-root').classList.contains('tw-on'),
      ariaHidden: d.getAttribute('aria-hidden'),
      inert: d.hasAttribute('inert'),
      right: Math.round(r.right), width: Math.round(r.width), left: Math.round(r.left),
      items: [...d.querySelectorAll('.tw-item')].map(li => ({
        name: li.querySelector('.tw-name').textContent,
        sub: li.querySelector('.tw-sub').textContent,
        qty: li.querySelector('.tw-qty-num').textContent,
        line: li.querySelector('.tw-line').textContent,
        img: li.querySelector('img') ? li.querySelector('img').getAttribute('src').slice(-28) : null
      })),
      subtotal: document.getElementById('tw-subtotal').textContent,
      emptyHidden: document.getElementById('tw-empty').hidden,
      formVisible: !document.getElementById('tw-form').hidden
    };
  })()`);
  console.log(JSON.stringify(drawer));
  check('drawer opens in viewport', drawer.on && drawer.ariaHidden === 'false' && !drawer.inert && drawer.left > 0 && drawer.right <= 1281, `${drawer.left}-${drawer.right}`);
  check('drawer lists 2 items with image/name/size/price', drawer.items.length === 2 && !!drawer.items[0].img && drawer.items[0].sub.includes('UK 10') && drawer.items[0].sub.includes('$149.00'));
  check('line totals 149 + 199', drawer.items[0].line === '$149.00' && drawer.items[1].line === '$199.00');
  check('subtotal $348.00', drawer.subtotal === '$348.00', drawer.subtotal);
  check('checkout form shown', drawer.formVisible && drawer.emptyHidden);

  /* quantity + and remove */
  await b.evaluate(`document.querySelectorAll('.tw-item')[0].querySelector('[data-act="inc"]').click()`);
  await sleep(250);
  const afterInc = await b.evaluate(`(() => ({
    badge: document.getElementById('tw-fab-count').textContent,
    qty: document.querySelectorAll('.tw-item')[0].querySelector('.tw-qty-num').textContent,
    line: document.querySelectorAll('.tw-item')[0].querySelector('.tw-line').textContent,
    subtotal: document.getElementById('tw-subtotal').textContent
  }))()`);
  check('qty + updates line/subtotal/badge', afterInc.qty === '2' && afterInc.line === '$298.00' && afterInc.subtotal === '$497.00' && afterInc.badge === '3', JSON.stringify(afterInc));

  await b.evaluate(`document.querySelectorAll('.tw-item')[1].querySelector('[data-act="rm"]').click()`);
  await sleep(250);
  const afterRemove = await b.evaluate(`(() => ({
    count: document.querySelectorAll('.tw-item').length,
    subtotal: document.getElementById('tw-subtotal').textContent,
    badge: document.getElementById('tw-fab-count').textContent,
    stored: JSON.parse(localStorage.getItem('tayyabs-cart-v1')).items.length
  }))()`);
  check('remove drops the line + persists', afterRemove.count === 1 && afterRemove.subtotal === '$298.00' && afterRemove.badge === '2' && afterRemove.stored === 1, JSON.stringify(afterRemove));

  /* Esc closes */
  await b.evaluate(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  await sleep(300);
  const afterEsc = await b.evaluate(`(() => ({ on: document.getElementById('tayyabs-cart-root').classList.contains('tw-on'), ariaHidden: document.getElementById('tw-drawer').getAttribute('aria-hidden'), inert: document.getElementById('tw-drawer').hasAttribute('inert') }))()`);
  check('Esc closes drawer', !afterEsc.on && afterEsc.ariaHidden === 'true' && afterEsc.inert, JSON.stringify(afterEsc));

  /* empty-form validation */
  await b.evaluate(`document.getElementById('tw-fab').click()`);
  await sleep(500);
  await b.evaluate(`document.getElementById('tw-order').click()`);
  await sleep(300);
  const invalid = await b.evaluate(`(() => ({
    errs: ['name','phone','city','address'].map(f => document.getElementById('tw-err-' + f).textContent),
    aria: ['name','phone','city','address'].map(f => document.getElementById('tw-' + f).getAttribute('aria-invalid'))
  }))()`);
  check('empty form shows 4 inline errors', invalid.errs.every(e => e.length > 0) && invalid.aria.every(a => a === 'true'), JSON.stringify(invalid));

  /* phone with 9 digits rejected, 10+ accepted */
  await b.evaluate(`(() => {
    const set = (id, v) => { const el = document.getElementById(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
    set('tw-name', 'Ali Raza'); set('tw-phone', '030012345'); set('tw-city', 'Lahore'); set('tw-address', '12 Mall Road, Gulberg');
    window.__opened = [];
    window.open = (u) => { window.__opened.push(u); return {}; };
    document.getElementById('tw-order').click();
  })()`);
  await sleep(250);
  const shortPhone = await b.evaluate(`(() => ({ phoneErr: document.getElementById('tw-err-phone').textContent, opened: window.__opened.length, nameErr: document.getElementById('tw-err-name').textContent }))()`);
  check('9-digit phone rejected, nothing opened', shortPhone.phoneErr.includes('10 digits') && shortPhone.opened === 0 && shortPhone.nameErr === '', JSON.stringify(shortPhone));

  await b.evaluate(`(() => {
    const el = document.getElementById('tw-phone'); el.value = '0300 1234567'; el.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('tw-notes').value = 'Please call before delivery';
    document.getElementById('tw-order').click();
  })()`);
  await sleep(250);
  const order = await b.evaluate(`(() => {
    const u = (window.__opened || [])[0] || '';
    return { count: (window.__opened || []).length, url: u, text: u ? decodeURIComponent(u.split('text=')[1] || '') : '' };
  })()`);
  console.log('--- WHATSAPP URL ---\n' + order.url + '\n--- MESSAGE ---\n' + order.text + '\n---');
  check('opens wa.me/923143422692', order.count === 1 && order.url.startsWith('https://wa.me/923143422692?text='));
  const msgOk = order.text.includes('1. Air Jordan 12 Retro') && order.text.includes('Size: UK 10 | Qty: 2 | Line total: $298.00') &&
    order.text.includes('Grand total: $298.00') && order.text.includes('Name: Ali Raza') &&
    order.text.includes('Phone: 0300 1234567') && order.text.includes('City: Lahore') &&
    order.text.includes('Address: 12 Mall Road, Gulberg') && order.text.includes('Notes: Please call before delivery');
  check('message has item, size, qty, line total, grand total, customer', msgOk);

  /* persistence across reload */
  await b.goto(BASE + '/index.html');
  const reloaded = await b.evaluate(`(() => ({
    badge: document.getElementById('tw-fab-count').textContent,
    roots: document.querySelectorAll('#tayyabs-cart-root').length,
    enhanced: document.querySelectorAll('[data-tw-card="1"]').length,
    badgeHidden: document.getElementById('tw-fab-count').hidden
  }))()`);
  check('cart survives reload', reloaded.badge === '2' && !reloaded.badgeHidden && reloaded.roots === 1 && reloaded.enhanced === 8, JSON.stringify(reloaded));

  /* same product + size merges quantity */
  await b.evaluate(`(() => {
    const c = [...document.querySelectorAll('.hx-card')].find(c => c.querySelector('b').textContent === 'Air Jordan 12 Retro');
    c.querySelector('select').value = 'UK 10';
    c.querySelector('.tw-add').click();
  })()`);
  await sleep(250);
  const merged = await b.evaluate(`(() => {
    const it = JSON.parse(localStorage.getItem('tayyabs-cart-v1')).items;
    return { lines: it.length, qty: it[0].qty, badge: document.getElementById('tw-fab-count').textContent };
  })()`);
  check('same product+size merges qty', merged.lines === 1 && merged.qty === 3 && merged.badge === '3', JSON.stringify(merged));

  /* Buy Now adds item and opens drawer at checkout */
  await b.evaluate(`(() => {
    const c = [...document.querySelectorAll('.hx-card')].find(c => c.querySelector('b').textContent === 'Tshirt');
    c.querySelector('select').value = 'S';
    c.querySelector('.tw-buynow').click();
  })()`);
  await sleep(800);
  const buyNow = await b.evaluate(`(() => {
    const d = document.getElementById('tw-drawer');
    const f = document.getElementById('tw-form');
    const fr = f.getBoundingClientRect();
    return {
      on: document.getElementById('tayyabs-cart-root').classList.contains('tw-on'),
      items: d.querySelectorAll('.tw-item').length,
      formTop: Math.round(fr.top), drawerBottom: Math.round(d.getBoundingClientRect().bottom),
      focused: document.activeElement && document.activeElement.id,
      scrollTop: document.getElementById('tw-scroll').scrollTop
    };
  })()`);
  check('Buy Now adds + opens drawer at checkout', buyNow.on && buyNow.items === 2 && buyNow.formTop >= 0 && buyNow.formTop < buyNow.drawerBottom && buyNow.focused === 'tw-name', JSON.stringify(buyNow));

  /* click on card body must not navigate */
  await b.evaluate(`document.getElementById('tw-close').click()`);
  await sleep(500);
  await b.evaluate(`document.querySelector('.hx-card .hx-media').click()`);
  await sleep(400);
  const noJump = await b.evaluate(`location.href`);
  check('card body click does not jump to #', !noJump.endsWith('#'), noJump);

  /* ------------------------------------------------------- collection.html */
  await b.goto(BASE + '/collection.html');
  const coll = await b.evaluate(`(() => ({
    roots: document.querySelectorAll('#tayyabs-cart-root').length,
    cards: document.querySelectorAll('.card').length,
    enhanced: document.querySelectorAll('[data-tw-card="1"]').length,
    hrefs: [...document.querySelectorAll('.card')].map(c => c.getAttribute('href')),
    badge: document.getElementById('tw-fab-count').textContent,
    sizes: [...document.querySelectorAll('.card select')].map(s => s.options.length)
  }))()`);
  check('collection: 8 cards enhanced, no # links', coll.enhanced === 8 && coll.cards === 8 && coll.hrefs.every(h => h === null), JSON.stringify(coll));
  check('collection: persisted badge = 4', coll.badge === '4' && coll.roots === 1, coll.badge);

  await b.evaluate(`(() => {
    const c = [...document.querySelectorAll('.card')].find(c => c.querySelector('h3').textContent === 'Luka 5');
    c.querySelector('select').value = 'UK 7';
    c.querySelector('.tw-add').click();
  })()`);
  await sleep(250);
  const collAdd = await b.evaluate(`(() => ({ badge: document.getElementById('tw-fab-count').textContent, lines: JSON.parse(localStorage.getItem('tayyabs-cart-v1')).items.length }))()`);
  check('collection: add works', collAdd.badge === '5' && collAdd.lines === 3, JSON.stringify(collAdd));

  /* ----------------------------------------------------------- lookbook.html */
  await b.goto(BASE + '/lookbook.html');
  const look = await b.evaluate(`(() => ({
    roots: document.querySelectorAll('#tayyabs-cart-root').length,
    fab: !!document.getElementById('tw-fab'),
    badge: document.getElementById('tw-fab-count').textContent,
    rail: !!document.querySelector('#rail *')
  }))()`);
  check('lookbook: cart present, badge persists, rail still mounts', look.roots === 1 && look.fab && look.badge === '5' && look.rail, JSON.stringify(look));

  /* --------------------------------------------------------------- mobile */
  await b.S('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: false });
  await b.goto(BASE + '/index.html');
  await b.evaluate(`document.getElementById('tw-fab').click()`);
  await sleep(700);
  const mobile = await b.evaluate(`(() => {
    const d = document.getElementById('tw-drawer').getBoundingClientRect();
    const tap = [...document.querySelectorAll('#tw-drawer button, #tw-drawer select, .hx-card .tw-add, .hx-card .tw-buynow, .hx-card .tw-size')]
      .map(el => Math.round(el.getBoundingClientRect().height)).filter(h => h > 0);
    return { width: Math.round(d.width), left: Math.round(d.left), vw: innerWidth, minTap: Math.min(...tap), tapCount: tap.length };
  })()`);
  check('mobile: drawer full width', mobile.width === mobile.vw && mobile.left === 0, JSON.stringify(mobile));
  check('mobile: tap targets >= 44px', mobile.minTap >= 44, `min ${mobile.minTap} of ${mobile.tapCount}`);

  /* ------------------------------------------------------------ console */
  const realErrors = b.logs.errors.filter(e => !/favicon|net::ERR_|Failed to load resource/i.test(e));
  const realExceptions = b.logs.exceptions.filter(e => !/favicon/i.test(e) && !/Minified React error #405/.test(e));
  console.log('pre-existing React #405 count:', b.logs.exceptions.filter(e => /#405/.test(e)).length);
  console.log('CONSOLE ERRORS:', JSON.stringify(realErrors));
  console.log('EXCEPTIONS:', JSON.stringify(realExceptions));
  check('no console errors / exceptions', realErrors.length === 0 && realExceptions.length === 0, `${realErrors.length} errors, ${realExceptions.length} exceptions`);
} finally {
  await b.close();
}

const failed = results.filter(r => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) { console.log('FAILED:', failed.map(f => f.name).join(' | ')); process.exitCode = 1; }
