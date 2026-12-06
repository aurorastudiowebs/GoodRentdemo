/*
 * Booking: live quote from the car's published tiers, inline validation, then the
 * request is composed for the reservations mailbox (mailto) and can be copied.
 */
import { rateFor } from './curve';
import { defaultRange, toLocal } from './quick';
import { isEmail, setErr } from './contact-form';
import { busy, deliveryFrom, mailtoHref, send } from './submit';

interface CarD { slug: string; name: string; cls: string[]; prices: number[]; spec: string; img: string }

export default function booking(root: HTMLElement) {
  const cars: CarD[] = JSON.parse(root.querySelector('[data-cars]')!.textContent!);
  const L = JSON.parse(root.querySelector('[data-labels]')!.textContent!);
  const form = root.querySelector<HTMLFormElement>('form')!;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const el = {
    from: $<HTMLInputElement>('#b-from'), to: $<HTMLInputElement>('#b-to'), car: $<HTMLSelectElement>('#b-car'),
    img: $<HTMLImageElement>('[data-s-img]'), name: $('[data-s-name]'), spec: $('[data-s-spec]'),
    days: $('[data-s-days]'), rate: $('[data-s-rate]'), total: $('[data-s-total]'), warn: $('[data-s-warn]'),
    submit: $<HTMLButtonElement>('[data-submit]'), done: $('[data-done]'), card: $('.bk__card'),
  };

  // Prefill from URL (?car=&days=&from=&to=&class=) — the hero bar and price explorer link here.
  const q = new URLSearchParams(location.search);
  const [a, b] = defaultRange(+(q.get('days') ?? 3) || 3);
  el.from.value = q.get('from') || toLocal(a);
  el.to.value = q.get('to') || (q.get('days') && q.get('from') ? toLocal(new Date(new Date(q.get('from')!).getTime() + +q.get('days')! * 864e5)) : toLocal(b));
  const now = new Date(); now.setMinutes(0, 0, 0);
  el.from.min = toLocal(now);
  const wanted = q.get('car') ?? (q.get('class') ? cars.find((c) => c.cls.includes(q.get('class')!))?.slug : null);
  if (wanted && cars.some((c) => c.slug === wanted)) el.car.value = wanted;

  const days = () => {
    const f = new Date(el.from.value), t = new Date(el.to.value);
    if (isNaN(+f) || isNaN(+t) || t <= f) return 0;
    return Math.ceil((+t - +f) / 864e5);
  };
  const car = () => cars.find((c) => c.slug === el.car.value) ?? cars[0];

  const render = () => {
    const c = car(), d = days();
    if (el.img.dataset.src !== c.img) { el.img.src = c.img; el.img.dataset.src = c.img; el.img.alt = c.name; }
    el.name.textContent = c.name;
    el.spec.textContent = c.spec;
    if (d > 0) {
      const r = rateFor(c.prices, d);
      el.days.textContent = `${d} ${d === 1 ? L.day : L.days}`;
      el.rate.textContent = `€${r}${L.perDay}`;
      el.total.textContent = `€${r * d}`;
    } else { el.days.textContent = el.rate.textContent = el.total.textContent = '—'; }
    el.warn.hidden = !(d > 0 && d < 2);
  };

  const validate = () => {
    const E = L.errors;
    const checks: [HTMLInputElement, string][] = [];
    const f = new Date(el.from.value), t = new Date(el.to.value);
    checks.push([el.from, !el.from.value ? E.required : f < new Date(Date.now() - 36e5) ? E.past : '']);
    checks.push([el.to, !el.to.value ? E.required : t <= f ? E.dates : '']);
    const name = $<HTMLInputElement>('#b-name'), phone = $<HTMLInputElement>('#b-phone'), email = $<HTMLInputElement>('#b-email'), age = $<HTMLInputElement>('#b-age');
    checks.push([name, name.value.trim() ? '' : E.required]);
    checks.push([phone, phone.value.replace(/\D/g, '').length >= 6 ? '' : E.required]);
    checks.push([email, !email.value.trim() ? E.required : isEmail(email.value.trim()) ? '' : E.email]);
    checks.push([age, !age.value ? E.required : +age.value < 21 ? E.age : '']);
    let first: HTMLElement | null = null;
    checks.forEach(([i, m]) => { setErr(i, m); if (m && !first) first = i; });
    if (first) (first as HTMLElement).focus();
    return !first && days() >= 2;
  };

  const compose = () => {
    const fd = new FormData(form), c = car(), d = days(), r = rateFor(c.prices, d), F = L.mail.fields;
    const lines = [
      `${F.car}: ${c.name}`, `${F.from}: ${String(fd.get('from')).replace('T', ' ')}`, `${F.to}: ${String(fd.get('to')).replace('T', ' ')}`,
      `${F.pl}: ${fd.get('pl')}`, `${F.rl}: ${fd.get('rl')}`, `${F.days}: ${d}`, `${F.rate}: €${r}`, `${F.total}: €${r * d}`, '',
      `${F.name}: ${fd.get('name')}`, `${F.phone}: ${fd.get('phone')}`, `${F.email}: ${fd.get('email')}`, `${F.age}: ${fd.get('age')}`,
    ];
    if (String(fd.get('notes') ?? '').trim()) lines.push(`${F.notes}: ${fd.get('notes')}`);
    return { subject: `${L.mail.subject} — ${c.name} — ${String(fd.get('from')).slice(0, 10)}`, body: lines.join('\n') };
  };

  const delivery = deliveryFrom(root);
  const showState = (state: 'sent' | 'failed' | 'mailto') => {
    el.done.querySelectorAll<HTMLElement>('[data-state]').forEach((s) => (s.hidden = s.dataset.state !== state));
    el.done.hidden = false;
    el.done.focus();
  };

  let last = '';
  let sending = false;
  const submit = async () => {
    if (sending) return;
    if (!validate()) { if (days() > 0 && days() < 2) el.warn.focus?.(); return; }
    const m = compose();
    last = `${m.subject}\n\n${m.body}`;
    const mail = mailtoHref(delivery.to, m.subject, m.body);
    root.querySelector<HTMLAnchorElement>('[data-mail-link]')!.href = mail;
    if (!delivery.endpoint) { location.href = mail; showState('mailto'); return; }

    const fd = new FormData(form);
    sending = true;
    busy(el.submit, true, root.dataset.sending);
    const result = await send(delivery, {
      subject: m.subject,
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      message: m.body,
      car: car().name,
      pickup: String(fd.get('from') ?? '').replace('T', ' '),
      return: String(fd.get('to') ?? '').replace('T', ' '),
      language: document.documentElement.lang,
    }, String(fd.get('botcheck') ?? ''));
    busy(el.submit, false);
    sending = false;
    // Fields are kept either way: after a failure nothing is lost, after success "send another" starts from them.
    showState(result === 'sent' ? 'sent' : 'failed');
  };

  const syncTo = () => {
    const f = new Date(el.from.value);
    if (isNaN(+f)) return;
    const min = new Date(+f + 2 * 864e5);
    el.to.min = toLocal(min);
    if (new Date(el.to.value) <= f) el.to.value = toLocal(min);
  };

  form.addEventListener('input', render);
  form.addEventListener('change', render);
  el.from.addEventListener('change', () => { syncTo(); render(); });
  el.submit.addEventListener('click', submit);
  form.addEventListener('submit', (e) => { e.preventDefault(); submit(); });
  root.querySelectorAll<HTMLButtonElement>('[data-edit]').forEach((b) =>
    b.addEventListener('click', () => { el.done.hidden = true; $<HTMLInputElement>('#b-name').focus(); }));
  root.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((copyBtn) =>
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(last); const o = copyBtn.textContent; copyBtn.textContent = copyBtn.dataset.copied!; setTimeout(() => (copyBtn.textContent = o), 1800); } catch {}
    }));
  render();
}
