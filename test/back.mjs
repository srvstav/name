// Screens for /back and the thesis section (desktop + phone). Usage: node test/back.mjs [baseURL]
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
const base = process.argv[2];
const srv = base ? null : spawn('npx', ['vite', 'preview', '--port', '4320', '--strictPort'], { stdio: 'ignore' });
if (srv) await new Promise((r) => setTimeout(r, 2500));
const URL = base ?? 'http://localhost:4320';
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errs = [];
for (const [w, h, tag] of [[1440, 900, 'd'], [390, 844, 'm']]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: tag === 'm' });
  p.on('pageerror', (e) => errs.push(e.message));
  const r = await p.goto(URL + '/back'); console.log(tag, '/back', r.status(), await p.title());
  console.log(tag, 'steps', await p.locator('.step').count(), 'h-scroll', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  await p.screenshot({ path: `test/back-${tag}.png`, fullPage: true });
  await p.goto(URL + '/'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
  await p.evaluate(() => { const s = window.__site; if (s.pilot.state !== 'off') s.pilot.toggle(); s.lenis.scrollTo('#thesis', { immediate: true }); });
  await p.waitForTimeout(1200); await p.screenshot({ path: `test/thesis-${tag}.png` });
  await p.evaluate(() => window.__site.lenis.scrollTo(document.querySelector('.thesis__back'), { immediate: true, offset: -400 }));
  await p.waitForTimeout(1200); await p.screenshot({ path: `test/thesis2-${tag}.png` });
  console.log(tag, 'home links to /back', await p.locator('a[href="/back"]').count());
}
console.log(errs.length ? 'ERR ' + errs.join(' | ') : 'no page errors');
await b.close(); srv?.kill();
