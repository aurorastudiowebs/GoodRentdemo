/* Fleet index: filter, sort, list/grid views, URL sync and a cursor-following photo preview. */
import { reduced } from './app';

export default function fleet(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('[data-filters]')!;
  const list = root.querySelector<HTMLOListElement>('[data-list]')!;
  const items = [...list.querySelectorAll<HTMLLIElement>('[data-car]')];
  const countOut = root.querySelector<HTMLElement>('[data-count-out]')!;
  const none = root.querySelector<HTMLElement>('[data-none]')!;
  const preview = root.querySelector<HTMLElement>('[data-preview]')!;
  const viewBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-view]')];

  const params = new URLSearchParams(location.search);
  const preset = params.get('class');
  if (preset) {
    const r = form.querySelector<HTMLInputElement>(`input[name="class"][value="${CSS.escape(preset)}"]`);
    if (r) r.checked = true;
  }

  const apply = () => {
    const fd = new FormData(form);
    const cls = String(fd.get('class') ?? '');
    const gear = String(fd.get('gear') ?? '');
    const fuel = String(fd.get('fuel') ?? '');
    const sort = String(fd.get('sort') ?? 'price');
    let n = 0;
    items.forEach((li) => {
      const ok = (!cls || li.dataset.class!.split(' ').includes(cls)) && (!gear || li.dataset.gear === gear) && (!fuel || li.dataset.fuel === fuel);
      li.hidden = !ok;
      if (ok) n++;
    });
    const sorted = [...items].sort((a, b) => {
      const pa = +a.dataset.price!, pb = +b.dataset.price!, ya = +a.dataset.year!, yb = +b.dataset.year!;
      if (sort === 'price-desc') return pb - pa || yb - ya;
      if (sort === 'year') return yb - ya || pa - pb;
      return pa - pb || yb - ya;
    });
    sorted.forEach((li) => list.append(li));
    let idx = 0;
    sorted.forEach((li) => { if (!li.hidden) li.querySelector('.r__idx')!.textContent = String(++idx).padStart(2, '0'); });
    countOut.textContent = (countOut.dataset.tpl ?? '{n}').replace('{n}', String(n));
    none.hidden = n > 0;
    const u = new URL(location.href);
    cls ? u.searchParams.set('class', cls) : u.searchParams.delete('class');
    history.replaceState(history.state, '', u);
  };

  const setView = (v: 'list' | 'grid') => {
    list.classList.toggle('is-list', v === 'list');
    list.classList.toggle('is-grid', v === 'grid');
    viewBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
    try { localStorage.setItem('gr-view', v); } catch {}
  };
  const stored = (() => { try { return localStorage.getItem('gr-view'); } catch { return null; } })();
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  setView((stored as 'list' | 'grid') ?? (fine ? 'list' : 'grid'));
  viewBtns.forEach((b) => b.addEventListener('click', () => setView(b.dataset.view as 'list' | 'grid')));

  form.addEventListener('change', apply);
  root.querySelector('[data-reset]')?.addEventListener('click', () => { form.reset(); apply(); });
  apply();

  // Cursor preview (list view, mouse only)
  let raf = 0;
  const pos = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    pos.x = e.clientX; pos.y = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; preview.style.transform = `translate3d(${pos.x + 24}px, ${pos.y - 120}px, 0)`; });
  };
  const enter = (li: HTMLLIElement) => {
    if (!list.classList.contains('is-list') || !fine) return;
    const img = li.querySelector('img');
    if (!img) return;
    preview.replaceChildren(img.cloneNode() as HTMLImageElement);
    (preview.firstChild as HTMLImageElement).loading = 'eager';
    preview.classList.add('is-on');
  };
  const leave = () => preview.classList.remove('is-on');
  if (fine && !reduced()) {
    items.forEach((li) => { li.addEventListener('pointerenter', () => enter(li)); li.addEventListener('pointerleave', leave); });
    list.addEventListener('pointermove', onMove);
  }
  return () => { cancelAnimationFrame(raf); list.removeEventListener('pointermove', onMove); };
}
