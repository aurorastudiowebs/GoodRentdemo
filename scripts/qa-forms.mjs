// Form delivery tests. Run against a preview of a build made with or without PUBLIC_FORM_ENDPOINT:
//   endpoint build  → mocks the endpoint (success, server error, spam trap) and checks the payload
//   no-endpoint build → checks the mail-app fallback
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:4321';
const problems = [];
const check = (cond, msg) => { console.log(cond ? '  ✓' : '  ✗', msg); if (!cond) problems.push(msg); };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();

const fillBooking = async (p, extra = {}) => {
  await p.fill('#b-name', extra.name ?? 'Ion Test');
  await p.fill('#b-phone', '+37360000000');
  await p.fill('#b-email', 'ion.test@example.com');
  await p.fill('#b-age', '30');
};
const visibleState = (p, root) => p.evaluate((r) => [...document.querySelectorAll(`${r} [data-state]`)].find((s) => !s.hidden && s.offsetParent)?.dataset.state ?? null, root);

await page.goto(BASE + '/rezervare/?car=bmw-x7-2021&days=5', { waitUntil: 'load' });
await page.waitForFunction(() => document.querySelector('[data-s-total]')?.textContent?.startsWith('€'));
const endpoint = await page.getAttribute('[data-module=booking]', 'data-endpoint');
console.log(`endpoint: ${endpoint || '(none — mail-app fallback build)'}`);

if (endpoint) {
  const host = new URL(endpoint).origin;
  let calls = [];
  let mode = 'ok';
  await ctx.route(`${host}/**`, async (route) => {
    calls.push(route.request().postDataJSON());
    await new Promise((r) => setTimeout(r, 300)); // let the busy state show
    if (mode === 'ok') return route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' });
    if (mode === 'soft') return route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":false,"message":"bad key"}' });
    return route.fulfill({ status: 500, body: 'boom' });
  });

  // 1. success
  await fillBooking(page);
  await page.click('[data-submit]');
  await page.waitForTimeout(100);
  check((await page.getAttribute('[data-submit]', 'aria-busy')) === 'true', 'booking button shows busy state while sending');
  await page.waitForSelector('[data-done]:not([hidden])');
  check((await visibleState(page, '[data-done]')) === 'sent', 'booking success state shown');
  const body = calls[0] ?? {};
  check(calls.length === 1, `one request sent (${calls.length})`);
  check(body.email === 'ion.test@example.com' && body.replyto === 'ion.test@example.com', 'payload has email + reply-to');
  check(/BMW X7/.test(body.car) && /BMW X7/.test(body.subject), `payload names the car: ${body.car}`);
  check(/€/.test(body.message) && /\+37360000000/.test(body.message), 'payload message has price and phone');
  check(!!body.access_key === !!(await page.getAttribute('[data-module=booking]', 'data-access-key')), 'access key sent only when configured');
  check(!('botcheck' in body), 'honeypot field not forwarded');

  // 2. server error -> failure state with mail fallback, data kept
  mode = 'fail'; calls = [];
  await page.click('[data-done] [data-state=sent] [data-edit]');
  await page.click('[data-submit]');
  await page.waitForFunction(() => [...document.querySelectorAll('[data-done] [data-state]')].some((s) => !s.hidden && s.dataset.state === 'failed'));
  check(true, 'booking failure state shown on HTTP 500');
  const mail = await page.getAttribute('[data-done] [data-mail-link]', 'href');
  check(mail.startsWith('mailto:reservations@goodrent.md?subject=') && mail.includes('BMW'), 'failure offers a pre-filled mailto');
  check((await page.inputValue('#b-name')) === 'Ion Test', 'form data kept after failure');

  // 3. Web3Forms-style soft failure (200 + success:false)
  mode = 'soft';
  await page.evaluate(() => { document.querySelector('[data-done]').hidden = true; });
  await page.click('[data-submit]');
  await page.waitForFunction(() => [...document.querySelectorAll('[data-done] [data-state]')].some((s) => !s.hidden && s.dataset.state === 'failed'));
  check(true, '200 with success:false treated as failure');

  // 4. honeypot: bot fills it -> no request, fake success
  mode = 'ok'; calls = [];
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('[data-s-total]')?.textContent?.startsWith('€'));
  await fillBooking(page);
  await page.evaluate(() => { document.querySelector('[name=botcheck]').value = 'http://spam.example'; });
  await page.click('[data-submit]');
  await page.waitForSelector('[data-done]:not([hidden])');
  check(calls.length === 0, 'honeypot submission is not delivered');

  // 5. contact form success + reset, then failure
  mode = 'ok'; calls = [];
  await page.goto(BASE + '/en/contact/', { waitUntil: 'load' });
  await page.waitForTimeout(500);
  await page.click('.ct__form button[type=submit]');
  check((await page.locator('#c-name[aria-invalid=true]').count()) === 1, 'contact validates before sending');
  check(calls.length === 0, 'invalid contact form sends nothing');
  await page.fill('#c-name', 'Ana Test'); await page.fill('#c-email', 'ana@example.com'); await page.fill('#c-subj', 'Long-term rental'); await page.fill('#c-msg', 'Do you rent monthly?');
  await page.click('.ct__form button[type=submit]');
  await page.waitForSelector('[data-result]:not([hidden])');
  check((await visibleState(page, '[data-result]')) === 'sent', 'contact success state shown');
  check(calls[0]?.subject === '[goodrent.md] Long-term rental' && calls[0]?.message === 'Do you rent monthly?', 'contact payload subject + message');
  check((await page.inputValue('#c-msg')) === '', 'contact form cleared after success');
  check(/sent/i.test(await page.textContent('[data-result] [data-state=sent]')), 'EN success copy');
  mode = 'fail';
  await page.fill('#c-name', 'Ana Test'); await page.fill('#c-email', 'ana@example.com'); await page.fill('#c-msg', 'Second try');
  await page.click('.ct__form button[type=submit]');
  await page.waitForFunction(() => [...document.querySelectorAll('[data-result] [data-state]')].some((s) => !s.hidden && s.dataset.state === 'failed'));
  check((await page.inputValue('#c-msg')) === 'Second try', 'contact keeps message after failure');

  // 6. RU copy
  mode = 'ok';
  await page.goto(BASE + '/ru/kontakty/', { waitUntil: 'load' });
  await page.waitForTimeout(500);
  await page.fill('#c-name', 'Тест'); await page.fill('#c-email', 'ru@example.com'); await page.fill('#c-msg', 'Привет');
  await page.click('.ct__form button[type=submit]');
  await page.waitForSelector('[data-result]:not([hidden])');
  check(/отправлено/.test(await page.textContent('[data-result] [data-state=sent]')), 'RU success copy');
} else {
  await ctx.route('mailto:*', (r) => r.abort());
  await fillBooking(page);
  await page.click('[data-submit]');
  await page.waitForSelector('[data-done]:not([hidden])');
  check((await visibleState(page, '[data-done]')) === 'mailto', 'no endpoint → mail-app fallback state');
}

await browser.close();
console.log(`\n${problems.length ? '✗ ' + problems.length + ' problem(s)' : '✓ form checks passed'}`);
process.exit(problems.length ? 1 : 0);
