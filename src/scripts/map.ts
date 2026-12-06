/* Google map only loads on request: saves ~1 MB and avoids third-party cookies until asked. */
export default function map(root: HTMLElement) {
  const btn = root.querySelector<HTMLButtonElement>('[data-map-load]');
  if (!btn) return;
  const load = () => {
    const f = document.createElement('iframe');
    f.src = root.dataset.src!;
    f.title = 'Google Maps — GoodRent, Aeroportul Internațional Chișinău';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    root.replaceChildren(f);
  };
  btn.addEventListener('click', load, { once: true });
}
