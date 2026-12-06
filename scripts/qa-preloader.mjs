// Preloader behaviour: counter, minimum duration, curtains → hero entrance, once per session,
// 4 s skip on slow loads, reduced motion, and screenshots on phone + desktop.
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const BASE = process.env.BASE ?? 'http://localhost:4321';
const problems = [];
const check = (c, m) => { console.log(c ? '  ✓' : '  ✗', m); if (!c) problems.push(m); };
await mkdir('qa-shots', { recursive: true });
const browser = await chromium.launch();

// Sample preloader state every animation frame from inside the page.
const recorder = () => {
  window.__pl = [];
  const t0 = performance.now();
  const step = () => {
    const d = document.documentElement;
    const c = document.querySelector('[data-count-display]');
    window.__pl.push({ t: performance.now() - t0, pre: d.classList.contains('preload'), open: d.classList.contains('pl-open'), n: c ? c.textContent : null, hero: !!document.querySelector('.hero.is-entered'), cur: (() => { const t = document.querySelector('.pl__half--top'); return t && t.offsetParent !== null ? Math.round(t.getBoundingClientRect().bottom) : null; })() });
    if (performance.now() - t0 < 6500) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// 1. Normal first visit (desktop)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(recorder);
  const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'commit' });
  await p.waitForSelector('html.preload .pl', { state: 'visible', timeout: 5000 }).catch(() => {});
  check(await p.evaluate(() => document.documentElement.classList.contains('preload')), 'first visit shows the preloader');
  await p.waitForTimeout(650);
  await p.screenshot({ path: 'qa-shots/preloader-desktop.png' });
  await p.waitForFunction(() => document.documentElement.classList.contains('pl-open'), null, { timeout: 6000 }).catch(() => {});
  await p.waitForTimeout(450);
  await p.screenshot({ path: 'qa-shots/preloader-curtains.png' });
  await p.waitForTimeout(2500);
  const s = await p.evaluate(() => window.__pl);
  const nums = s.filter((x) => x.pre && x.n).map((x) => +x.n);
  const mono = nums.every((v, i) => i === 0 || v >= nums[i - 1]);
  check(mono, `counter only moves forward (${nums[0]} → ${nums[nums.length - 1]})`);
  check(s.some((x) => x.n === '100'), 'counter reaches 100');
  check(nums.some((v) => v > 0 && v < 100), 'counter shows intermediate values');
  const hit100 = s.find((x) => x.n === '100')?.t ?? 0;
  check(hit100 >= 1150, `100 reached no sooner than 1.2 s (${Math.round(hit100)} ms)`);
  const openAt = s.find((x) => x.open)?.t ?? Infinity;
  const heroAt = s.find((x) => x.hero)?.t ?? Infinity;
  check(openAt < Infinity, `curtains open (${Math.round(openAt)} ms)`);
  const curt = s.filter((x) => x.open && x.cur !== null).map((x) => x.cur);
  check(curt.length > 3 && curt.some((v) => v > 50) && curt.some((v) => v < 400) && curt.every((v, i) => i === 0 || v <= curt[i - 1]), `curtains animate open over several frames (${curt.slice(0, 6).join(' → ')} …)`);
  check(heroAt >= openAt && heroAt - openAt < 600, `hero entrance starts as curtains open (+${Math.round(heroAt - openAt)} ms)`);
  check(!(await p.evaluate(() => document.documentElement.classList.contains('preload'))), 'preloader removed afterwards');
  check((await p.evaluate(() => sessionStorage.getItem('gr-preloaded'))) === '1', 'session flag stored');
  check(await p.evaluate(() => getComputedStyle(document.body).overflow !== 'hidden'), 'page scroll restored');
  await p.screenshot({ path: 'qa-shots/preloader-hero-after.png' });

  // 2. Same session: reload and another page → no preloader
  await p.goto(BASE + '/', { waitUntil: 'commit' });
  await p.waitForTimeout(150);
  check(!(await p.evaluate(() => document.documentElement.classList.contains('preload'))), 'reload in same session: no preloader');
  await p.waitForFunction(() => !!document.querySelector('.hero.is-entered'), null, { timeout: 4000 }).catch(() => {});
  check(await p.evaluate(() => !!document.querySelector('.hero.is-entered')), 'hero entrance still plays without preloader');
  await p.goto(BASE + '/flota/', { waitUntil: 'commit' });
  await p.waitForTimeout(150);
  check(!(await p.evaluate(() => document.documentElement.classList.contains('preload'))), 'other page in same session: no preloader');
  await ctx.close();
}

// 3. Slow first-screen images → skipped at 4 s, no curtains
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(recorder);
  await ctx.route(/\.(webp|jpg|png|svg)(\?|$)/, async (r) => { await new Promise((res) => setTimeout(res, 7000)); r.continue().catch(() => {}); });
  const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'commit' });
  await p.waitForTimeout(5200);
  const s = await p.evaluate(() => window.__pl);
  const gone = s.find((x) => !x.pre && s.indexOf(x) > 0)?.t ?? Infinity;
  check(gone >= 3900 && gone <= 4700, `slow load skips preloader at ~4 s (${Math.round(gone)} ms)`);
  check(!s.some((x) => x.open), 'skip shows page immediately (no curtain animation)');
  check(s.some((x) => x.hero), 'hero entrance plays after skip');
  check(!s.some((x) => x.n === '100'), 'counter never claimed 100% while images were loading');
  await ctx.close();
}

// 4. Reduced motion → no preloader
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'commit' });
  await p.waitForTimeout(200);
  check(!(await p.evaluate(() => document.documentElement.classList.contains('preload'))), 'reduced motion: no preloader');
  await ctx.close();
}

// 5. Phone + tablet layout mid-load
for (const [name, vp] of [['mobile', { width: 375, height: 812 }], ['tablet', { width: 768, height: 1024 }]]) {
  const ctx = await browser.newContext({ viewport: vp, hasTouch: name === 'mobile' });
  const p = await ctx.newPage();
  await p.goto(BASE + '/ru/', { waitUntil: 'commit' });
  await p.waitForTimeout(700);
  const ov = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  check(!ov, `${name}: no horizontal overflow during preload`);
  await p.screenshot({ path: `qa-shots/preloader-${name}.png` });
  await ctx.close();
}

await browser.close();
console.log(`\n${problems.length ? '✗ ' + problems.length + ' problem(s)' : '✓ preloader checks passed'}`);
process.exit(problems.length ? 1 : 0);
