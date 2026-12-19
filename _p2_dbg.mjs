import { launch, sleep } from './_p2_cdp.mjs';
const BASE = 'http://localhost:8123';
const b = await launch();
try {
  // baseline: block cart.js to see if React #405 is pre-existing
  await b.S('Network.enable');
  await b.S('Network.setBlockedURLs', { urls: ['*cart.js*', '*cart.css*'] });
  await b.goto(BASE + '/index.html');
  console.log('BASELINE (no cart.js) exceptions:', b.logs.exceptions.length);
  console.log(b.logs.exceptions.map(e => e.split('\n')[0]));
  await b.S('Network.setBlockedURLs', { urls: [] });

  await b.goto(BASE + '/index.html');
  console.log('WITH cart.js exceptions total:', b.logs.exceptions.length);

  // mobile override test
  await b.S('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await sleep(300);
  console.log('innerWidth right after override:', await b.evaluate('innerWidth'));
  await b.goto(BASE + '/index.html');
  console.log('innerWidth after goto:', await b.evaluate('innerWidth'));

  await b.evaluate(`document.getElementById('tw-fab').click()`);
  await sleep(700);
  const tap = await b.evaluate(`[...document.querySelectorAll('#tw-drawer button, #tw-drawer select, .hx-card .tw-add, .hx-card .tw-buynow, .hx-card .tw-size')].map(el => ({ cls: el.className, tag: el.tagName, h: Math.round(el.getBoundingClientRect().height), w: Math.round(el.getBoundingClientRect().width), vis: el.offsetParent !== null }))`);
  console.log('heights:', JSON.stringify(tap.filter(t => t.h < 44), null, 0));
  console.log('drawer rect:', JSON.stringify(await b.evaluate(`(() => { const r = document.getElementById('tw-drawer').getBoundingClientRect(); return { l: Math.round(r.left), w: Math.round(r.width), vw: innerWidth }; })()`)));
} finally { await b.close(); }
