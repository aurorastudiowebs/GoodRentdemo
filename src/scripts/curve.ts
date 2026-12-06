/* Tiered-price explorer: a step chart of the car's five published tiers with a draggable duration. */
interface CarLite { slug: string; name: string; prices: number[] }
const TIER_START = [1, 4, 8, 15, 22];
const MAX_DAYS = 30;

export const rateFor = (prices: number[], days: number) => {
  let i = 0;
  TIER_START.forEach((s, k) => { if (days >= s) i = k; });
  return prices[i];
};

export default function curve(root: HTMLElement) {
  const cars: CarLite[] = JSON.parse(root.querySelector('script[type="application/json"]')?.textContent ?? '[]');
  const select = root.querySelector<HTMLSelectElement>('[data-car]');
  const range = root.querySelector<HTMLInputElement>('[data-days]');
  const svg = root.querySelector<SVGSVGElement>('svg');
  const out = {
    days: root.querySelector<HTMLElement>('[data-out-days]'),
    rate: root.querySelector<HTMLElement>('[data-out-rate]'),
    total: root.querySelector<HTMLElement>('[data-out-total]'),
    book: root.querySelector<HTMLAnchorElement>('[data-out-book]'),
  };
  if (!range || !svg) return;
  const W = 600, H = 220, P = 8;
  const path = svg.querySelector<SVGPathElement>('[data-line]')!;
  const area = svg.querySelector<SVGPathElement>('[data-area]')!;
  const dot = svg.querySelector<SVGCircleElement>('[data-dot]')!;
  const guide = svg.querySelector<SVGLineElement>('[data-guide]')!;
  const labels = svg.querySelector<SVGGElement>('[data-labels]')!;

  const current = () => cars.find((c) => c.slug === select?.value) ?? cars[0];
  const xOf = (d: number) => P + ((d - 1) / (MAX_DAYS - 1)) * (W - 2 * P);

  const draw = () => {
    const car = current();
    const max = car.prices[0] * 1.15, min = car.prices[4] * 0.7;
    const yOf = (v: number) => P + (1 - (v - min) / (max - min)) * (H - 2 * P - 24);
    let d = '';
    for (let day = 1; day <= MAX_DAYS; day++) {
      const x = xOf(day), y = yOf(rateFor(car.prices, day));
      d += day === 1 ? `M${x},${y}` : `H${x}V${y}`;
    }
    path.setAttribute('d', d);
    area.setAttribute('d', `${d}V${H}H${xOf(1)}Z`);
    labels.innerHTML = TIER_START.map((s, i) => {
      const e = TIER_START[i + 1] ? TIER_START[i + 1] - 1 : MAX_DAYS;
      const x = (xOf(s) + xOf(e)) / 2;
      return `<text x="${x}" y="${yOf(car.prices[i]) - 10}" text-anchor="middle">€${car.prices[i]}</text>`;
    }).join('');
    const days = +range.value;
    const rate = rateFor(car.prices, days);
    const x = xOf(days), y = yOf(rate);
    dot.setAttribute('cx', String(x)); dot.setAttribute('cy', String(y));
    guide.setAttribute('x1', String(x)); guide.setAttribute('x2', String(x)); guide.setAttribute('y1', String(y));
    if (out.days) out.days.textContent = String(days);
    if (out.rate) out.rate.textContent = `€${rate}`;
    if (out.total) out.total.textContent = `€${rate * days}`;
    range.setAttribute('aria-valuetext', `${days} — €${rate}`);
    if (out.book) {
      const u = new URL(out.book.href, location.href);
      u.searchParams.set('car', car.slug);
      u.searchParams.set('days', String(days));
      out.book.href = u.pathname + u.search;
    }
    range.style.setProperty('--p', `${((days - 2) / (MAX_DAYS - 2)) * 100}%`);
  };
  range.addEventListener('input', draw);
  select?.addEventListener('change', draw);
  draw();
  return () => { range.removeEventListener('input', draw); select?.removeEventListener('change', draw); };
}
