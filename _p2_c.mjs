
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
