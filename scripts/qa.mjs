// Playwright QA: every page type × 3 languages × 3 viewports, plus key interactions.
// Usage: npm run build && npx astro preview --port 4321, then `node scripts/qa.mjs [--shots]`
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const BASE = process.env.BASE ?? 'http://localhost:4321';
const SHOTS = process.argv.includes('--shots');
const pages = {
  ro: ['/', '/flota/', '/flota/bmw-x7-2021/', '/servicii/', '/conditii/', '/despre/', '/contact/', '/rezervare/', '/confidentialitate/'],
  en: ['/en/', '/en/fleet/', '/en/fleet/skoda-octavia-2024/', '/en/services/', '/en/terms/', '/en/about/', '/en/contact/', '/en/booking/', '/en/privacy/'],
  ru: ['/ru/', '/ru/avtopark/', '/ru/avtopark/hyundai-h1-2018-8-locuri/', '/ru/uslugi/', '/ru/usloviya/', '/ru/o-nas/', '/ru/kontakty/', '/ru/bronirovanie/', '/ru/konfidentsialnost/'],
};
const viewports = { mobile: { width: 375, height: 812 }, tablet: { width: 768, height: 1024 }, desktop: { width: 1440, height: 900 } };
const problems = [];
const fail = (m) => { problems.push(m); console.log('  ✗', m); };

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
if (SHOTS) await mkdir('qa-shots', { recursive: true });

for (const [vpName, vp] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: vpName === 'mobile', reducedMotion: 'reduce' });
  for (const [lang, list] of Object.entries(pages)) {
    for (const path of list) {
      const page = await ctx.newPage();
      const errs = [];
      page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
      page.on('pageerror', (e) => errs.push(e.message));
      const res = await page.goto(BASE + path, { waitUntil: 'load', timeout: 60000 });
      if (res.status() !== 200) fail(`${vpName} ${path} → HTTP ${res.status()}`);
      // scroll through the page so reveals + lazy images run
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } scrollTo(0, 0); });
      await page.waitForTimeout(400);
      const r = await page.evaluate(() => {
        const de = document.documentElement;
        const wide = [...document.querySelectorAll('body *')].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.right > de.clientWidth + 1 && getComputedStyle(el).position !== 'fixed'; })
          .slice(0, 3).map((el) => el.tagName + '.' + [...el.classList].join('.'));
        const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.src && !i.src.startsWith('data:')).map((i) => i.src);
        const h1 = document.querySelectorAll('h1').length;
        const noAlt = [...document.images].filter((i) => !i.hasAttribute('alt')).length;
        const smallTargets = [...document.querySelectorAll('a,button,input,select')].filter((el) => {
          const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && b.height < 24 && getComputedStyle(el).position !== 'absolute' && !el.closest('.board, p, dd, li .link-u, .crumbs');
        }).length;
        return { overflow: de.scrollWidth > de.clientWidth, wide, broken, h1, noAlt, smallTargets, title: document.title, lang: de.lang };
      });
      if (r.overflow) fail(`${vpName} ${path} horizontal overflow: ${r.wide.join(', ')}`);
      if (r.broken.length) fail(`${vpName} ${path} broken images: ${r.broken.slice(0, 2).join(', ')}`);
      if (r.h1 !== 1) fail(`${vpName} ${path} has ${r.h1} h1`);
      if (r.noAlt) fail(`${vpName} ${path} ${r.noAlt} images without alt`);
      const realErrs = errs.filter((e) => !/favicon|fonts\.g/.test(e));
      if (realErrs.length) fail(`${vpName} ${path} console: ${realErrs.slice(0, 2).join(' | ')}`);
      if (SHOTS && (path.split('/').filter(Boolean).length <= 2)) {
        await page.screenshot({ path: `qa-shots/${vpName}-${lang}-${path.replace(/\//g, '_') || 'home'}.png`, fullPage: true, timeout: 90000 });
      }
      await page.close();
    }
  }
  await ctx.close();
}

// ---- Interactions (desktop RO + mobile EN) ----
// Reduced motion: software WebGL in headless Chromium otherwise starves the page (a real GPU does not).
const ctx = await browser.newContext({ viewport: viewports.desktop, reducedMotion: 'reduce' });
const p = await ctx.newPage();
const check = (cond, msg) => (cond ? console.log('  ✓', msg) : fail(msg));

await p.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
check(await p.waitForFunction(() => { const h = document.querySelector('.hero'); const i = h?.querySelector('.hero__media img'); return h?.classList.contains('is-entered') && i?.complete && i.naturalWidth > 0; }, null, { timeout: 15000 }).then(() => true, () => false), 'hero entered and its photo loaded');
await p.click('.quick button[type=submit]');
await p.waitForURL(/rezervare\/\?from=/);
check(/class=/.test(p.url()), 'hero quick form → booking with params');
await p.waitForFunction(() => document.querySelector('[data-s-total]')?.textContent?.startsWith('€'), null, { timeout: 15000 }).catch(() => {});
check((await p.textContent('[data-s-total]')).startsWith('€'), `booking quote rendered: ${await p.textContent('[data-s-total]')}`);
check(!(await p.locator('[data-done]').isVisible()), 'booking confirmation hidden before submit');
await p.click('[data-submit]');
check(await p.locator('#b-name[aria-invalid=true]').count() === 1, 'booking validation flags missing name');
await p.fill('#b-name', 'Test Driver'); await p.fill('#b-phone', '+37360000000'); await p.fill('#b-email', 'test@example.com'); await p.fill('#b-age', '19');
check(!(await p.locator('[data-done]').isVisible()), 'booking confirmation hidden before submit');
await p.click('[data-submit]');
check(await p.locator('#b-age[aria-invalid=true]').count() === 1, 'booking rejects age under 21');

await p.goto(BASE + '/flota/', { waitUntil: 'load', timeout: 60000 });
check(!(await p.locator('[data-none]').isVisible()), 'fleet empty-state hidden when cars match');
await p.click('.chips label:has(input[value=minivan])');
const visible = await p.locator('[data-car]:not([hidden])').count();
check(visible === 2, `fleet filter Minivan → ${visible} cars`);
check(/class=minivan/.test(p.url()), 'fleet filter synced to URL');
await p.selectOption('#f-sort', 'price-desc');
await p.click('.chips label:has(input[value=""])');
const firstPrice = await p.locator('[data-car]:not([hidden])').first().getAttribute('data-price');
check(firstPrice === '120', `fleet sort desc first price €${firstPrice}`);
await p.click('[data-view=grid]');
check(await p.locator('.fleet__list.is-grid').count() === 1, 'grid view toggle');

await p.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
await p.locator('.curve').scrollIntoViewIfNeeded();
 await p.waitForFunction(() => document.querySelector('[data-line]')?.getAttribute('d'), null, { timeout: 15000 }).catch(() => {});
await p.selectOption('#curve-car', 'bmw-x7-2021');
await p.locator('.curve input[type=range]').fill('25');
 await p.waitForTimeout(100);
check((await p.textContent('[data-out-rate]')) === '€120', 'price curve: BMW X7 25 days = €120/day');
check((await p.textContent('[data-out-total]')) === '€3000', 'price curve total €3000');

// Google reviews: profile link always present; rail navigation when reviews were fetched.
await p.locator('.rv').scrollIntoViewIfNeeded();
const gLink = await p.getAttribute('.rv__acts a.btn--signal', 'href');
check(/maps\.google\.com\/\?cid=5344570707210306311|google\.com\/maps/.test(gLink), `reviews link to Google profile: ${gLink}`);
check((await p.getAttribute('.rv__acts a.btn--signal', 'target')) === '_blank', 'Google profile opens in a new tab');
if (await p.locator('[data-rail]').count()) {
  check(await p.$eval('[data-prev]', (x) => x.disabled), 'reviews: prev disabled at start');
  await p.click('[data-next]');
  await p.waitForTimeout(500);
  check((await p.$eval('[data-rail]', (r) => r.scrollLeft)) > 0, 'reviews: next scrolls the rail');
} else {
  check((await p.locator('.rv--summary').count()) === 1, 'reviews: summary-only state without API data');
}
const langs = await p.$$eval('.lang a', (as) => as.map((a) => a.getAttribute('href')));
check(JSON.stringify(langs) === JSON.stringify(['/', '/en/', '/ru/']), `lang switch hrefs ${langs}`);
await p.goto(BASE + '/flota/bmw-x7-2021/', { waitUntil: 'load', timeout: 60000 });
const carLangs = await p.$$eval('.lang a', (as) => as.map((a) => a.getAttribute('href')));
check(carLangs[2] === '/ru/avtopark/bmw-x7-2021/', `car page lang switch → ${carLangs[2]}`);
await p.click('.lang a[href="/ru/avtopark/bmw-x7-2021/"]');
await p.waitForURL(/\/ru\//);
check((await p.getAttribute('html', 'lang')) === 'ru', 'RU page has lang=ru');

// view-transition navigation keeps modules alive
await p.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
await p.click('.hdr__nav a[href="/flota/"]');
await p.waitForURL(/flota/);
await p.waitForTimeout(800);
await p.click('.chips label:has(input[value=suv])');
check((await p.locator('[data-car]:not([hidden])').count()) > 5, 'fleet module works after client-side navigation');

const m = await browser.newContext({ viewport: viewports.mobile, hasTouch: true });
const mp = await m.newPage();
await mp.goto(BASE + '/en/', { waitUntil: 'load', timeout: 60000 });
await mp.click('[data-burger]');
await mp.waitForTimeout(800);
check(await mp.locator('.menu.is-open').isVisible(), 'mobile menu opens');
await mp.click('.menu a[href="/en/contact/"]');
await mp.waitForURL(/contact/);
await mp.waitForTimeout(500);
check(!(await mp.locator('.menu.is-open').count()), 'mobile menu closes after navigation');
await mp.waitForFunction(() => !!document.querySelector('[data-map-load]'), null, { timeout: 10000 });
await mp.waitForTimeout(600); // map module is loaded lazily after navigation
await mp.click('[data-map-load]');
check(await mp.locator('.ct__map iframe').waitFor({ timeout: 10000 }).then(() => true, () => false), 'map loads on demand');

await browser.close();
console.log(`\n${problems.length ? '✗ ' + problems.length + ' problem(s)' : '✓ all checks passed'}`);
process.exit(problems.length ? 1 : 0);
