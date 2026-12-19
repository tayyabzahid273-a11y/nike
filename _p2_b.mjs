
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
