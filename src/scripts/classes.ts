/* Class index: hovering or focusing a class swaps the large photograph beside the list. */
export default function classes(root: HTMLElement) {
  const items = [...root.querySelectorAll<HTMLElement>('[data-class]')];
  const pics = [...root.querySelectorAll<HTMLElement>('[data-pic]')];
  const activate = (key: string) => {
    items.forEach((i) => i.classList.toggle('is-active', i.dataset.class === key));
    pics.forEach((p) => p.classList.toggle('is-active', p.dataset.pic === key));
  };
  const handlers = items.map((i) => {
    const h = () => activate(i.dataset.class!);
    i.addEventListener('pointerenter', h);
    i.addEventListener('focusin', h);
    return () => { i.removeEventListener('pointerenter', h); i.removeEventListener('focusin', h); };
  });
  return () => handlers.forEach((h) => h());
}
