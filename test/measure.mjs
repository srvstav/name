// Before/after numbers for a built site: node test/measure.mjs [dist folder]. Outside sites are stubbed.
// Prints medians of RUNS fresh pages, with the CPU slowed four times.
import { chromium } from 'playwright';
import { preview } from 'vite';
const RUNS = Number(process.env.RUNS || 5);
const server = await preview({ build: { outDir: process.argv[2] || 'dist' }, preview: { host: '127.0.0.1', port: 0 } });
const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const median = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const out = { railTaskMs: [], railLayouts: [], idleTaskMs: [], actSheetBytes: [], posterReadyMs: [] };
try {
  for (let run = 0; run < RUNS; run++) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    await page.route('**/*', r => r.request().url().startsWith(origin) ? r.continue() : r.fulfill({ contentType: 'text/html', body: '<h1>Embedded</h1>' }));
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Performance.enable');
    await cdp.send('Network.enable');
    let bytes = 0;
    cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; });
    const metrics = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
    const during = async work => { const a = await metrics(); await work(); const b = await metrics(); return { task: (b.TaskDuration - a.TaskDuration) * 1000, layouts: b.LayoutCount - a.LayoutCount }; };
    await page.goto(origin, { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    await page.locator('.rail').evaluate(e => e.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(800);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    // Walk the row of cards end to end at a fixed pace.
    const rail = await during(() => page.locator('.rail').evaluate(async r => {
      const max = r.scrollWidth - r.clientWidth;
      for (let i = 1; i <= 90; i++) { r.scrollLeft = max * i / 90; await new Promise(requestAnimationFrame); }
    }));
    out.railTaskMs.push(rail.task); out.railLayouts.push(rail.layouts);
    await page.locator('#write').evaluate(e => e.scrollIntoView());
    await page.waitForTimeout(1500);
    out.idleTaskMs.push((await during(() => page.waitForTimeout(4000))).task);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    const open = async (id, rest) => { const c = page.locator(`.card[data-project=${id}]`); await c.evaluate(e => e.scrollIntoView({ inline: 'center', block: 'center', behavior: 'instant' })); await page.waitForTimeout(500); await c.hover(); await page.waitForTimeout(rest); };
    await open('act', 300);
    bytes = 0;
    await page.locator('.card[data-project=act]').click();
    await page.waitForTimeout(1600);
    out.actSheetBytes.push(bytes);
    await page.locator('.sheet__close').click();
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    // 10 Mbit/s, 60 ms: the pointer rests on Leafers for 400 ms, then clicks. How long until its picture is there?
    await open('say', 0);
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 60, downloadThroughput: 1.25e6, uploadThroughput: 1.25e6 });
    await open('leafers', 400);
    out.posterReadyMs.push(await page.evaluate(async () => {
      const t = performance.now();
      document.querySelector('.card[data-project=leafers]').click();
      for (;;) { const i = document.querySelector('.sheet-poster'); if (i?.complete && i.naturalWidth) return performance.now() - t; await new Promise(requestAnimationFrame); }
    }));
    await page.close();
  }
  console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Math.round(median(v))]))), 'runs', RUNS);
} finally { await browser.close(); await server.close(); }
