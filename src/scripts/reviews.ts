/* Review rail: previous/next buttons scroll one card; buttons disable at either end. */
export default function reviews(root: HTMLElement) {
  const rail = root.querySelector<HTMLElement>('[data-rail]');
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-next]');
  if (!rail || !prev || !next) return;
  const step = () => (rail.querySelector('li')?.getBoundingClientRect().width ?? 300) + 24;
  const sync = () => {
    prev.disabled = rail.scrollLeft <= 4;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
  };
  const go = (dir: number) => rail.scrollBy({ left: dir * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const onPrev = () => go(-1);
  const onNext = () => go(1);
  const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } };
  prev.addEventListener('click', onPrev);
  next.addEventListener('click', onNext);
  rail.addEventListener('keydown', onKey);
  rail.addEventListener('scroll', sync, { passive: true });
  const ro = new ResizeObserver(sync);
  ro.observe(rail);
  sync();
  return () => {
    prev.removeEventListener('click', onPrev);
    next.removeEventListener('click', onNext);
    rail.removeEventListener('keydown', onKey);
    rail.removeEventListener('scroll', sync);
    ro.disconnect();
  };
}
