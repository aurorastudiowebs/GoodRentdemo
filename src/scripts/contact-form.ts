/*
 * Contact form: inline validation, then delivery to the configured form endpoint.
 * Falls back to the visitor's mail app when no endpoint is configured or sending fails.
 */
import { busy, deliveryFrom, mailtoHref, send } from './submit';

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function setErr(input: HTMLElement, msg: string) {
  const err = document.getElementById(`${input.id}-err`);
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) { err.textContent = msg; input.setAttribute('aria-describedby', err.id); }
}

export default function contactForm(form: HTMLFormElement) {
  const result = form.querySelector<HTMLElement>('[data-result]')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const delivery = deliveryFrom(form);
  let sending = false;

  const show = (state: 'sent' | 'failed' | 'mailto') => {
    result.querySelectorAll<HTMLElement>('[data-state]').forEach((s) => (s.hidden = s.dataset.state !== state));
    result.hidden = false;
    result.focus({ preventScroll: false });
  };

  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (sending) return;
    const req = form.dataset.errRequired!, bad = form.dataset.errEmail!;
    let first: HTMLElement | null = null;
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]').forEach((el) => {
      const v = el.value.trim();
      const msg = !v ? req : el.type === 'email' && !isEmail(v) ? bad : '';
      setErr(el, msg);
      if (msg && !first) first = el;
    });
    if (first) { (first as HTMLElement).focus(); return; }

    const fd = new FormData(form);
    const name = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const message = String(fd.get('message') ?? '').trim();
    const subject = `[goodrent.md] ${String(fd.get('subject') ?? '').trim() || name}`;
    const mail = mailtoHref(delivery.to, subject, `${message}\n\n— ${name} <${email}>`);
    result.querySelector<HTMLAnchorElement>('[data-mail-link]')!.href = mail;

    if (!delivery.endpoint) { location.href = mail; show('mailto'); return; }

    sending = true;
    busy(btn, true, form.dataset.sending);
    const r = await send(delivery, { subject, name, email, message, language: document.documentElement.lang }, String(fd.get('botcheck') ?? ''));
    busy(btn, false);
    sending = false;
    if (r === 'sent') { form.reset(); show('sent'); } else show('failed');
  };

  form.addEventListener('submit', onSubmit);
  return () => form.removeEventListener('submit', onSubmit);
}
