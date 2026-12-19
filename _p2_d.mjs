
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
  check('Buy Now adds + opens drawer at checkout', buyNow.on && buyNow.items === 2 && buyNow.formTop < buyNow.drawerBottom && buyNow.scrollTop > 0 && buyNow.focused === 'tw-name', JSON.stringify(buyNow));

  /* click on card body must not navigate */
  await b.evaluate(`document.getElementById('tw-close').click()`);
  await sleep(500);
  await b.evaluate(`document.querySelector('.hx-card .hx-media').click()`);
  await sleep(400);
  const noJump = await b.evaluate(`location.href`);
  check('card body click does not jump to #', !noJump.endsWith('#'), noJump);
