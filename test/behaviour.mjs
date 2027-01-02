// What the page promises around opening a project. Runs on the built site; outside sites are stubbed.
import { chromium } from 'playwright';
import { preview } from 'vite';
import assert from 'node:assert/strict';
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });

async function visit(init) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  page.setDefaultTimeout(6500);
  page.seen = [];
  page.on('request', r => page.seen.push(r.url()));
  if (init) await page.addInitScript(init);
  await page.route('**/*', r => r.request().url().startsWith(origin) ? r.continue() : r.fulfill({ contentType: 'text/html', body: '<h1>Embedded</h1>' }));
  await page.goto(origin, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  page.card = id => page.locator(`.card[data-project=${id}]`);
  page.show = async id => { await page.card(id).evaluate(e => e.scrollIntoView({ inline: 'center', block: 'center', behavior: 'instant' })); await page.waitForTimeout(500); };
  return page;
}

const tests = {
  async 'resting on a card fetches the picture its sheet opens on'() {
    // The browser's own guess at the network varies by machine, and a slow guess rightly turns this off.
    const page = await visit(() => Object.defineProperty(navigator, 'connection', { value: { saveData: false, effectiveType: '4g' } }));
    await page.show('leafers');
    const fetched = page.waitForRequest(/villa(-hd)?\.webp/).catch(() => {});
    await page.card('leafers').hover();
    await fetched;
    const early = page.seen.filter(u => /villa(-hd)?\.webp/.test(u));
    await page.card('leafers').click();
    await page.waitForFunction(() => document.querySelector('.sheet-poster')?.naturalWidth);
    const used = await page.locator('.sheet-poster').evaluate(e => e.currentSrc);
    assert(early.includes(used), `${used} was not fetched before the click`);
  },
  async 'the picture is still fetched early after the page has guessed this project'() {
    const page = await visit(() => {
      Object.defineProperty(navigator, 'connection', { value: { saveData: false, effectiveType: '4g' } });
      Object.defineProperty(navigator, 'deviceMemory', { value: 8 });
    });
    await page.show('leafers');
    await page.mouse.move(2, 2);
    await page.locator('.warm-frame').waitFor({ state: 'attached' });
    const fetched = page.waitForRequest(/villa(-hd)?\.webp/, { timeout: 2000 }).then(() => true, () => false);
    await page.card('leafers').hover();
    assert(await fetched, 'the prepared page stopped the picture from being fetched');
    assert.equal(await page.locator('.warm-frame').count(), 1);
  },
  async 'Save-Data visitors fetch nothing early'() {
    const page = await visit(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true, effectiveType: '4g' } }));
    await page.show('eva');
    const before = page.seen.length;
    await page.card('leafers').hover();
    await page.waitForTimeout(500);
    assert.deepEqual(page.seen.slice(before).filter(u => !u.startsWith(origin) || /villa(-hd)?\.webp/.test(u)), []);
    assert.equal(await page.locator('.warm-frame').count(), 0);
  },
  async 'an open sheet keeps the keyboard, and gives it back to its card'() {
    const page = await visit();
    await page.show('act');
    await page.card('act').click();
    await page.getByRole('dialog').waitFor();
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => !!document.activeElement.closest('.page')), false, 'Tab reached the page behind the sheet');
    }
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    assert.equal(await page.evaluate(() => document.activeElement.dataset.project), 'act');
    assert.equal(await page.locator('.page').evaluate(e => e.inert), false);
  },
};

let failed = 0;
try {
  for (const [name, run] of Object.entries(tests)) {
    try { await run(); console.log('ok  ', name); }
    catch (e) { failed++; console.log('FAIL', name, '\n', e.message); }
  }
} finally { await browser.close(); await server.close(); }
process.exitCode = failed ? 1 : 0;
