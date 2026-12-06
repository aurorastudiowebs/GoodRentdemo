/*
 * Cinematic preloader (first page view of a browser session).
 * The counter follows the real loading of first-screen images (+ web fonts), never runs
 * faster than MIN_MS, and is skipped outright if loading passes MAX_MS.
 */
const MIN_MS = 1200;
const MAX_MS = 4000;
const KEY = 'gr-preloaded';

/** Hero headline entrance — shared by the preloader and normal page loads. */
export function enterHero() {
  document.querySelectorAll('.hero').forEach((h) => h.classList.add('is-entered'));
}

const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const pad3 = (n: number) => String(n).padStart(3, '0');

export function runPreloader(): boolean {
  const html = document.documentElement;
  const root = document.querySelector<HTMLElement>('[data-preloader]');
  if (!html.classList.contains('preload') || !root) return false;
  html.classList.add('pl-run');

  // The stage exists twice (top + bottom halves); keep both copies in sync.
  const countEls = [...root.querySelectorAll<HTMLElement>('[data-count-display]')];
  const bars = [...root.querySelectorAll<HTMLElement>('[data-bar]')];
  const setCount = (s: string) => countEls.forEach((el) => (el.textContent = s));
  const t0 = performance.now();
  const remember = () => { try { sessionStorage.setItem(KEY, '1'); } catch {} };

  // Work to wait for: every image visible in the first screen (plus the preloader photo) and the fonts.
  const vh = innerHeight;
  const imgs = [...document.images].filter((img) => {
    if (root.contains(img)) return true;
    const r = img.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < vh && r.bottom > 0;
  });
  const total = imgs.length + 1;
  let done = 0;
  const tick = () => { done = Math.min(total, done + 1); };
  imgs.forEach((img) => {
    if (img.complete) tick();
    else { img.addEventListener('load', tick, { once: true }); img.addEventListener('error', tick, { once: true }); }
  });
  (document.fonts?.ready ?? Promise.resolve()).then(tick, tick);

  let shown = 0;
  let finished = false;
  const cleanup = () => html.classList.remove('preload', 'pl-run', 'pl-glint', 'pl-open');

  const finish = (skip: boolean) => {
    if (finished) return;
    finished = true;
    remember();
    if (skip) { cleanup(); enterHero(); return; } // too slow: show the page immediately
    html.classList.add('pl-glint'); // light streak along the line
    setTimeout(() => {
      html.classList.add('pl-open'); // split open from the line
      setTimeout(enterHero, 220); // headline rises while the halves part
      setTimeout(cleanup, 1250);
    }, 300);
  };

  let last = t0;
  const frame = (now: number) => {
    if (finished) return;
    const elapsed = now - t0;
    if (elapsed > MAX_MS) return finish(true);
    const real = done / total;
    const timeCap = easeInOut(Math.min(1, elapsed / MIN_MS));
    const target = Math.min(real, timeCap);
    // Time-based smoothing (~80 ms), so a low frame rate can't stall the counter.
    const dt = Math.min(250, now - last);
    last = now;
    shown += (target - shown) * (1 - Math.exp(-dt / 80));
    if (target - shown < 0.006) shown = target;
    setCount(pad3(Math.round(shown * 100)));
    bars.forEach((b) => (b.style.transform = `scaleX(${shown})`));
    if (shown >= 1) { setCount('100'); setTimeout(() => finish(false), 60); return; }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return true;
}
