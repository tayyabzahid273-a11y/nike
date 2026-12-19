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
