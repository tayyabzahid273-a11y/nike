import { launch, sleep } from './_p2_cdp.mjs';
const BASE = 'http://localhost:8123';
const b = await launch();
try {
  await b.S('Network.enable');
  await b.S('Network.setCacheDisabled', { cacheDisabled: true });
  await b.goto(BASE + '/index.html?x=' + Date.now());
  const r = await b.evaluate(`(() => {
    const btn = document.querySelector('.hx-card .tw-add');
    const cs = getComputedStyle(btn);
    const sheets = [...document.styleSheets].map(s => ({ href: s.href, rules: (() => { try { return s.cssRules.length; } catch (e) { return 'blocked'; } })() }));
    const found = [];
    for (const s of document.styleSheets) { try { for (const rule of s.cssRules) { if (rule.selectorText && /\.tw-add/.test(rule.selectorText)) found.push((s.href||'inline') + ' :: ' + rule.cssText.slice(0, 220)); } } catch (e) {} }
    return { minHeight: cs.minHeight, height: cs.height, display: cs.display, padding: cs.padding, fontSize: cs.fontSize, bg: cs.backgroundColor, sheets, found };
  })()`);
  console.log(JSON.stringify(r, null, 1));
} finally { await b.close(); }
