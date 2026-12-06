/*
 * Split-flap "Arrivals" board. Rows are real links rendered on the server; this script
 * cycles them through the fleet with a ripple of mechanical flips (structure inspired by the
 * 21st.dev "Flap Board" component, rewritten dependency-free for Astro).
 */
import { reduced } from './app';

const GLYPHS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789€-·';

interface Entry { href: string; cols: string[]; label: string }

export default function board(root: HTMLElement) {
  const data: Entry[] = JSON.parse(root.querySelector('script[type="application/json"]')?.textContent ?? '[]');
  const rows = [...root.querySelectorAll<HTMLAnchorElement>('[data-row]')];
  if (!rows.length || data.length <= rows.length || reduced()) return;

  let offset = rows.length;
  let timer = 0;
  let paused = false;
  const timeouts = new Set<number>();
  const later = (fn: () => void, ms: number) => { const id = window.setTimeout(() => { timeouts.delete(id); fn(); }, ms); timeouts.add(id); };

  const flipCell = (cell: HTMLElement, to: string, delay: number) => {
    const from = cell.textContent ?? ' ';
    if (from === to) return;
    const steps = 3 + Math.floor(Math.random() * 4);
    for (let s = 0; s <= steps; s++) {
      later(() => {
        cell.textContent = s === steps ? to : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        cell.classList.remove('flap');
        void cell.offsetWidth;
        cell.classList.add('flap');
      }, delay + s * 55);
    }
  };

  const setRow = (row: HTMLAnchorElement, entry: Entry, rowIndex: number) => {
    const cols = [...row.querySelectorAll<HTMLElement>('[data-col]')];
    cols.forEach((col, ci) => {
      const cells = [...col.querySelectorAll<HTMLElement>('.ch')];
      const text = (entry.cols[ci] ?? '').toUpperCase().padEnd(cells.length, ' ').slice(0, cells.length);
      cells.forEach((cell, i) => flipCell(cell, text[i], rowIndex * 90 + (ci * 6 + i) * 22));
    });
    later(() => { row.href = entry.href; row.querySelector('[data-row-label]')!.textContent = entry.label; }, 200);
  };

  const tick = () => {
    if (paused || document.hidden) return;
    rows.forEach((row, i) => setRow(row, data[(offset + i) % data.length], i));
    offset = (offset + rows.length) % data.length;
  };

  const io = new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (e.isIntersecting) timer = window.setInterval(tick, 5200);
  });
  io.observe(root);
  const pause = () => (paused = true);
  const resume = () => (paused = false);
  root.addEventListener('pointerenter', pause);
  root.addEventListener('pointerleave', resume);
  root.addEventListener('focusin', pause);
  root.addEventListener('focusout', resume);

  return () => {
    clearInterval(timer);
    timeouts.forEach(clearTimeout);
    io.disconnect();
  };
}
