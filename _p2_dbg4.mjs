import { launch, sleep } from './_p2_cdp.mjs';
const BASE = 'http://localhost:8123';
const b = await launch();
try {
  await b.S('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true, screenWidth: 390, screenHeight: 844 });
  await b.S('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  await b.goto(BASE + '/index.html');
  console.log('innerWidth/vw:', await b.evaluate(`innerWidth + ' / ' + document.documentElement.clientWidth + ' / mq749=' + matchMedia('(max-width: 749px)').matches`));
  await b.evaluate(`document.getElementById('tw-fab').click()`);
  await sleep(700);
  const m = await b.evaluate(`(() => {
    const d = document.getElementById('tw-drawer').getBoundingClientRect();
    const tap = [...document.querySelectorAll('#tw-drawer button, .hx-card .tw-add, .hx-card .tw-buynow, .hx-card .tw-size')].map(el => ({ c: el.className, h: Math.round(el.getBoundingClientRect().height) }));
    return { l: Math.round(d.left), w: Math.round(d.width), vw: innerWidth, minTap: Math.min(...tap.map(t => t.h)), small: tap.filter(t => t.h < 44) };
  })()`);
  console.log(JSON.stringify(m));
  console.log('exceptions:', b.logs.exceptions.map(e => e.split('\n')[0].slice(0, 60)));
} finally { await b.close(); }
