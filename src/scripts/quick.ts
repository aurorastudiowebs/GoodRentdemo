/* Shared date helpers + the hero's quick search bar (a plain GET form; JS only adds sensible defaults). */
export const pad = (n: number) => String(n).padStart(2, '0');
export const toLocal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;

export function defaultRange(days = 3) {
  const a = new Date();
  a.setDate(a.getDate() + 1);
  a.setHours(10, 0, 0, 0);
  const b = new Date(a);
  b.setDate(b.getDate() + days);
  return [a, b] as const;
}

export default function quick(root: HTMLElement) {
  const from = root.querySelector<HTMLInputElement>('[name="from"]');
  const to = root.querySelector<HTMLInputElement>('[name="to"]');
  if (!from || !to) return;
  const [a, b] = defaultRange();
  const now = new Date();
  now.setMinutes(0, 0, 0);
  from.min = toLocal(now);
  if (!from.value) from.value = toLocal(a);
  if (!to.value) to.value = toLocal(b);
  const sync = () => {
    const f = new Date(from.value);
    if (isNaN(+f)) return;
    const min = new Date(f.getTime() + 48 * 3600e3);
    to.min = toLocal(min);
    if (new Date(to.value) < min) to.value = toLocal(min);
  };
  sync();
  from.addEventListener('change', sync);
  return () => from.removeEventListener('change', sync);
}
