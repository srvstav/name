// Visual check in Brave: desktop + phone screenshots of each part, plus console errors.
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:4173';
const out = process.argv[3] || 'test';
const b = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', args: ['--use-gl=angle'] });
for (const [name, vp, mobile] of [['d', { width: 1440, height: 900 }, false], ['m', { width: 390, height: 844 }, true]]) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(base, { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `${out}/${name}-1-hero.png` });
  for (const id of ['built', 'play', 'now', 'write']) {
    await p.evaluate(i => document.getElementById(i)?.scrollIntoView({ block: 'start' }), id);
    await p.waitForTimeout(1800);
    await p.screenshot({ path: `${out}/${name}-2-${id}.png` });
  }
  await p.evaluate(() => document.getElementById('built').scrollIntoView({ block: 'start' }));
  await p.waitForTimeout(800);
  await p.locator('.card').nth(2).click();
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/${name}-3-sheet.png` });
  console.log(name, 'height', await p.evaluate(() => document.documentElement.scrollHeight), 'errors', JSON.stringify(errs.slice(0, 6)));
  await ctx.close();
}
await b.close();
