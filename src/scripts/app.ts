/* Global client runtime: initialises page modules on every (view-transition) navigation. */
import { enterHero } from './preloader';

type Cleanup = () => void;
type Module = (root: HTMLElement) => Cleanup | void | Promise<Cleanup | void>;

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const loaders: Record<string, () => Promise<{ default: Module }>> = {
  board: () => import('./board'),
  curve: () => import('./curve'),
  fleet: () => import('./fleet'),
  booking: () => import('./booking'),
  'contact-form': () => import('./contact-form'),
  map: () => import('./map'),
  quick: () => import('./quick'),
  classes: () => import('./classes'),
  reviews: () => import('./reviews'),
};

let cleanups: Cleanup[] = [];

function header(): Cleanup {
  const hdr = document.querySelector<HTMLElement>('[data-hdr]');
  if (!hdr) return () => {};
  let last = scrollY;
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      hdr.classList.toggle('is-scrolled', y > 24);
      const menuOpen = document.querySelector('[data-menu].is-open');
      hdr.classList.toggle('is-hidden', !menuOpen && y > 400 && y > last + 4);
      if (y < last - 4) hdr.classList.remove('is-hidden');
      last = y;
      ticking = false;
    });
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  return () => removeEventListener('scroll', onScroll);
}

function menu(): Cleanup {
  const btn = document.querySelector<HTMLButtonElement>('[data-burger]');
  const panel = document.querySelector<HTMLElement>('[data-menu]');
  if (!btn || !panel) return () => {};
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) panel.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  };
  const toggle = () => set(btn.getAttribute('aria-expanded') !== 'true');
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && panel.classList.contains('is-open')) { set(false); btn.focus(); } };
  btn.addEventListener('click', toggle);
  addEventListener('keydown', onKey);
  return () => { set(false); btn.removeEventListener('click', toggle); removeEventListener('keydown', onKey); };
}

function split() {
  document.querySelectorAll<HTMLElement>('[data-split]:not([data-split-done])').forEach((el) => {
    let i = 0;
    const walk = (node: Node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const parts = (n.textContent ?? '').split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.append(p); return; }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.textContent = p;
            inner.style.setProperty('--i', String(i++));
            w.append(inner);
            frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !(n as HTMLElement).classList.contains('w')) walk(n);
      });
    };
    // Word spans stay in the accessibility tree: screen readers read the text as normal.
    walk(el);
    el.dataset.splitDone = '';
  });
}

function reveal(): Cleanup {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal],[data-split],[data-clip]');
  if (reduced() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return () => {}; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((e) => io.observe(e));
  return () => io.disconnect();
}

function counters(): Cleanup {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (reduced()) return () => {};
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target as HTMLElement;
      const final = el.textContent ?? '';
      const m = final.match(/\d+/);
      if (!m) return;
      const target = +m[0];
      const start = target > 1000 ? target - 40 : 0;
      const t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / 1400);
        const v = Math.round(start + (target - start) * (1 - Math.pow(1 - k, 4)));
        el.textContent = final.replace(m[0], String(v));
        if (k < 1) requestAnimationFrame(step); else el.textContent = final;
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  els.forEach((e) => io.observe(e));
  return () => io.disconnect();
}

async function init() {
  cleanups.forEach((c) => c());
  // Hero entrance: right away, unless the first-visit preloader will trigger it when the curtains open.
  if (!document.documentElement.classList.contains('preload')) requestAnimationFrame(() => requestAnimationFrame(enterHero));
  cleanups = [header(), menu()];
  split();
  cleanups.push(reveal(), counters());
  const roots = document.querySelectorAll<HTMLElement>('[data-module]');
  for (const root of roots) {
    const name = root.dataset.module!;
    const load = loaders[name];
    if (!load) continue;
    try {
      const mod = await load();
      const c = await mod.default(root);
      if (c) cleanups.push(c);
    } catch (err) {
      console.error(`[module:${name}]`, err);
    }
  }
}

export function boot() {
  document.addEventListener('astro:page-load', init);
  document.addEventListener('astro:before-preparation', () => {
    const w = document.querySelector('.wipe');
    w?.classList.remove('is-on');
    void (w as HTMLElement | null)?.offsetWidth;
    w?.classList.add('is-on');
  });
  document.addEventListener('astro:before-swap', () => { cleanups.forEach((c) => c()); cleanups = []; document.body.style.overflow = ''; });
}
