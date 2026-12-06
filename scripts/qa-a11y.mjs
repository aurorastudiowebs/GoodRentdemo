// Accessibility (axe-core, WCAG 2.2 A/AA) + page-weight audit for every page type in RO/EN/RU.
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const BASE = process.env.BASE ?? 'http://localhost:4321';
const PAGES = [
  '/', '/flota/', '/flota/bmw-x7-2021/', '/servicii/', '/conditii/', '/despre/', '/contact/', '/rezervare/', '/confidentialitate/',
  '/en/', '/en/fleet/', '/en/booking/', '/en/privacy/',
  '/ru/', '/ru/avtopark/', '/ru/kontakty/', '/ru/konfidentsialnost/',
  '/404-check/',
];
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
let issues = 0;
for (const path of PAGES) {
  const page = await ctx.newPage();
  let bytes = 0;
  page.on('response', async (r) => { try { const b = await r.body(); bytes += b.length; } catch {} });
  const res = await page.goto(BASE + path, { waitUntil: 'load', timeout: 60000 });
  if (path === '/404-check/' ? res.status() !== 404 : res.status() !== 200) { console.log(`✗ ${path} HTTP ${res.status()}`); issues++; }
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } scrollTo(0, 0); });
  await page.waitForTimeout(300);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .disableRules(['region']).analyze();
  const v = r.violations;
  issues += v.length;
  console.log(`${v.length ? '✗' : '✓'} ${path}  ${(bytes / 1024).toFixed(0)} KB${v.length ? '' : ''}`);
  for (const x of v) console.log(`    [${x.impact}] ${x.id}: ${x.help} — ${x.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  await page.close();
}
await browser.close();
console.log(issues ? `\n✗ ${issues} issue(s)` : '\n✓ no accessibility violations');
process.exit(issues ? 1 : 0);
