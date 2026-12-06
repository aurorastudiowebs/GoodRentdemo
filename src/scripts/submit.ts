/*
 * Shared form delivery. The site is static, so forms POST JSON to a hosted form endpoint
 * configured at build time (PUBLIC_FORM_ENDPOINT, optional PUBLIC_FORM_ACCESS_KEY).
 * Works with Web3Forms (access_key in the body) and Formspree-style endpoints (URL only).
 * Without an endpoint, or if delivery fails, callers fall back to the visitor's mail app.
 */
export interface Delivery { endpoint: string; key: string; to: string }

export const deliveryFrom = (el: HTMLElement): Delivery => ({
  endpoint: el.dataset.endpoint ?? '',
  key: el.dataset.accessKey ?? '',
  to: el.dataset.email ?? '',
});

export type SendResult = 'sent' | 'failed' | 'no-endpoint';

export async function send(d: Delivery, payload: { subject: string; name: string; email: string; message: string; [k: string]: string }, honeypot: string): Promise<SendResult> {
  if (!d.endpoint) return 'no-endpoint';
  if (honeypot) return 'sent'; // a bot filled the hidden field: pretend success, deliver nothing
  const body: Record<string, string> = {
    ...payload,
    from_name: `GoodRent website — ${payload.name}`,
    replyto: payload.email, // Web3Forms
    _replyto: payload.email, // Formspree
    _subject: payload.subject, // Formspree
  };
  if (d.key) body.access_key = d.key;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(d.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    if (!res.ok) return 'failed';
    // Web3Forms answers 200 with { success:false } on some errors.
    const data = await res.json().catch(() => ({}));
    return data && data.success === false ? 'failed' : 'sent';
  } catch {
    return 'failed';
  } finally {
    clearTimeout(timer);
  }
}

export const mailtoHref = (to: string, subject: string, body: string) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Button busy state: keeps the label width stable and announces progress. */
export function busy(btn: HTMLButtonElement, on: boolean, label?: string) {
  if (on) {
    btn.dataset.label = btn.innerHTML;
    btn.style.minWidth = `${btn.offsetWidth}px`;
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    btn.textContent = label ?? '…';
  } else {
    btn.disabled = false;
    btn.removeAttribute('aria-busy');
    if (btn.dataset.label) btn.innerHTML = btn.dataset.label;
    btn.style.minWidth = '';
  }
}
