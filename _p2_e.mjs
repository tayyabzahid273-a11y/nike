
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
  check('collection: persisted badge = 3', coll.badge === '3' && coll.roots === 1);

  await b.evaluate(`(() => {
    const c = [...document.querySelectorAll('.card')].find(c => c.querySelector('h3').textContent === 'Luka 5');
    c.querySelector('select').value = 'UK 7';
    c.querySelector('.tw-add').click();
  })()`);
  await sleep(250);
  const collAdd = await b.evaluate(`(() => ({ badge: document.getElementById('tw-fab-count').textContent, lines: JSON.parse(localStorage.getItem('tayyabs-cart-v1')).items.length }))()`);
  check('collection: add works', collAdd.badge === '4' && collAdd.lines === 3, JSON.stringify(collAdd));

  /* ----------------------------------------------------------- lookbook.html */
  await b.goto(BASE + '/lookbook.html');
  const look = await b.evaluate(`(() => ({
    roots: document.querySelectorAll('#tayyabs-cart-root').length,
    fab: !!document.getElementById('tw-fab'),
    badge: document.getElementById('tw-fab-count').textContent,
    rail: !!document.querySelector('#rail *')
  }))()`);
  check('lookbook: cart present, badge persists, rail still mounts', look.roots === 1 && look.fab && look.badge === '4' && look.rail, JSON.stringify(look));

  /* --------------------------------------------------------------- mobile */
  await b.S('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await b.goto(BASE + '/index.html');
  await b.evaluate(`document.getElementById('tw-fab').click()`);
  await sleep(700);
  const mobile = await b.evaluate(`(() => {
    const d = document.getElementById('tw-drawer').getBoundingClientRect();
    const tap = [...document.querySelectorAll('#tw-drawer button, #tw-drawer select, .hx-card .tw-add, .hx-card .tw-buynow, .hx-card .tw-size')]
      .map(el => Math.round(el.getBoundingClientRect().height));
    return { width: Math.round(d.width), left: Math.round(d.left), vw: innerWidth, minTap: Math.min(...tap), tapCount: tap.length };
  })()`);
  check('mobile: drawer full width', mobile.width === mobile.vw && mobile.left === 0, JSON.stringify(mobile));
  check('mobile: tap targets >= 44px', mobile.minTap >= 44, `min ${mobile.minTap} of ${mobile.tapCount}`);

  /* ------------------------------------------------------------ console */
  const realErrors = b.logs.errors.filter(e => !/favicon|net::ERR_|Failed to load resource/i.test(e));
  const realExceptions = b.logs.exceptions.filter(e => !/favicon/i.test(e));
  console.log('CONSOLE ERRORS:', JSON.stringify(realErrors));
  console.log('EXCEPTIONS:', JSON.stringify(realExceptions));
  check('no console errors / exceptions', realErrors.length === 0 && realExceptions.length === 0, `${realErrors.length} errors, ${realExceptions.length} exceptions`);
} finally {
  await b.close();
}

const failed = results.filter(r => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) { console.log('FAILED:', failed.map(f => f.name).join(' | ')); process.exitCode = 1; }
