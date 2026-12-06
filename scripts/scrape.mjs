// One-off: pulls the fleet (names, classes, tiered prices, specs, photos) from goodrent.md
// into src/data/cars.json and src/assets/cars/*.jpg. Re-run to refresh the catalogue.
import { writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const BASE = 'https://goodrent.md';
const EUR = '€';
const CLASSES = { econom: '/econom-class/', suv: '/suv/', business: '/business/', minivan: '/minivan/' };
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&euro;/g, EUR).replace(/&lt;/g, '<').replace(/\s+/g, ' ');
const get = async (u) => (await fetch(BASE + u, { headers: { 'user-agent': 'Mozilla/5.0 site-migration' } })).text();
const slugify = (s) => s.toLowerCase().replace(/,/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const cars = new Map();
for (const [cls, url] of Object.entries(CLASSES)) {
  const html = await get(url);
  const hrefs = [...html.matchAll(/href="(\/[^"]+\/)"><div class="rent_button">\s*Detail/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    const page = await get(href);
    const text = strip(page);
    const name = ((text.match(/Chirie masina (.*?) Chisinau/) || [])[1] || href).trim();
    const table = page.slice(page.indexOf('Zile</th>'), page.indexOf('</table>', page.indexOf('Zile</th>')));
    const prices = [...table.matchAll(/class="currency">[^<]*<\/span>\s*(\d+)/g)].map((m) => +m[1]); // tiers: 1-3, 4-7, 8-14, 15-21, 21+ days
    const spec = (k) => (text.match(new RegExp(k + ':\\s*([\\p{L} ]+?)\\s+(?:Caroserie|Combustibil|Model|Cutia|An|Rezerva)', 'u')) || [])[1]?.trim() || null;
    const img = (page.match(/\/upload\/cars\/cars\/(?!preview)[a-z0-9_]+\.jpg/i) || [])[0];
    const key = name.toUpperCase() + '|' + prices.join(',');
    if (cars.has(key)) { const c = cars.get(key); if (!c.classes.includes(cls)) c.classes.push(cls); continue; }
    let slug = slugify(name);
    if ([...cars.values()].some((c) => c.slug === slug)) slug += '-' + slugify(spec('Culoare') || 'alt');
    const yearSpec = (text.match(/An:\s*(20\d\d)/) || [])[1];
    cars.set(key, {
      slug, name, classes: [cls], source: BASE + href, prices,
      color: spec('Culoare'), body: spec('Caroserie'), fuel: spec('Combustibil'), gearbox: spec('Cutia de transmisie') ?? (text.match(/Cutia de transmisie:\s*(Automat|Mecanic)/) || [])[1] ?? null,
      year: +((name.match(/20\d\d/) || [])[0] || yearSpec) || null,
      image: img ? img.split('/').pop() : null,
    });
    process.stdout.write('.');
  }
}

await mkdir('src/assets/cars', { recursive: true });
for (const c of cars.values()) {
  if (!c.image) continue;
  const out = 'src/assets/cars/' + c.image;
  if (existsSync(out)) continue;
  await writeFile(out, Buffer.from(await (await fetch(BASE + '/upload/cars/cars/' + c.image)).arrayBuffer()));
}
await writeFile('src/data/cars.json', JSON.stringify([...cars.values()], null, 1));
console.log('\n', cars.size, 'cars');
