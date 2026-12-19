import { launch, sleep } from './_p2_cdp.mjs';
const b = await launch();
try {
  const r1 = await b.S('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  console.log('override resp', JSON.stringify(r1));
  await sleep(200);
  console.log('after override:', await b.evaluate(`innerWidth + 'x' + innerHeight + ' outer=' + outerWidth`));
  await b.S('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 0, mobile: false });
  await sleep(200);
  console.log('after override2:', await b.evaluate(`innerWidth + 'x' + innerHeight + ' outer=' + outerWidth`));
  console.log('window bounds:', JSON.stringify(await b.evaluate(`({ ow: outerWidth, oh: outerHeight, sw: screen.width })`)));
} finally { await b.close(); }
