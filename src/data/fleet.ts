import raw from './cars.json';
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/routes';

export type ClassKey = 'econom' | 'suv' | 'business' | 'minivan';
export const CLASS_ORDER: ClassKey[] = ['econom', 'suv', 'business', 'minivan'];

/** Day ranges of the five price tiers published on goodrent.md. */
export const TIERS = [
  { from: 1, to: 3 },
  { from: 4, to: 7 },
  { from: 8, to: 14 },
  { from: 15, to: 21 },
  { from: 22, to: Infinity },
];

export interface Car {
  slug: string;
  name: string;
  model: string;
  brand: string;
  year: number | null;
  tags: string[];
  seats: number | null;
  classes: ClassKey[];
  prices: number[];
  from: number;
  color: string | null;
  body: string | null;
  fuel: string | null;
  gearbox: string | null;
  image: ImageMetadata;
  source: string;
}

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/cars/*.jpg', { eager: true });
const imageFor = (file: string) => images[`../assets/cars/${file}`].default;

const UPPER = new Set(['BMW', 'X5', 'X7', 'RX', 'H1', 'SW', 'RAV4']);
const pretty = (w: string) =>
  UPPER.has(w) ? w : w === '520D' ? '520d' : w === 'E-CLASS' ? 'E-Class' : w.charAt(0) + w.slice(1).toLowerCase();

function parseName(name: string) {
  let n = name.toUpperCase().replace(/,/g, ' ');
  const tags: string[] = [];
  let seats: number | null = null;
  const s = n.match(/(\d)[- ](SEATS|LOCURI)/);
  if (s) { seats = +s[1]; n = n.replace(s[0], ' '); }
  const take = (re: RegExp, tag: string) => { if (re.test(n)) { tags.push(tag); n = n.replace(re, ' '); } };
  take(/PLUGIN HYBRID/, 'phev');
  take(/\bHYBRID\b/, 'hybrid');
  take(/\bDIESEL\b/, 'diesel');
  take(/\b4X4\b/, '4x4');
  take(/\bRESTYLING\b/, 'restyling');
  take(/\bBUSINESS\b/, 'business');
  n = n.replace(/\bNEW\b/, ' ').replace(/\b20\d\d\b/, ' ');
  const words = n.trim().split(/\s+/).map(pretty);
  return { brand: words[0], model: words.join(' '), tags, seats };
}

export const CARS: Car[] = (raw as any[])
  .map((c) => {
    const p = parseName(c.name);
    return {
      ...c,
      ...p,
      seats: p.seats ?? (c.body === 'Minivan' ? 8 : null),
      classes: c.classes as ClassKey[],
      from: Math.min(...c.prices),
      image: imageFor(c.image),
    } as Car;
  })
  .sort((a, b) => a.from - b.from || (b.year ?? 0) - (a.year ?? 0));

export const carBySlug = (slug: string) => CARS.find((c) => c.slug === slug);
export const minPrice = Math.min(...CARS.map((c) => c.from));
export const classMin = (k: ClassKey) => Math.min(...CARS.filter((c) => c.classes.includes(k)).map((c) => c.from));
export const classCars = (k: ClassKey) => CARS.filter((c) => c.classes.includes(k));

export function dailyRate(car: Pick<Car, 'prices'>, days: number) {
  const i = TIERS.findIndex((t) => days >= t.from && days <= t.to);
  return car.prices[i < 0 ? 4 : i];
}

// ---- Spec vocabulary (source values are Romanian/English mixed) ----
const VOCAB: Record<string, Record<Lang, string>> = {
  Alb: { ro: 'Alb', en: 'White', ru: 'Белый' },
  Negru: { ro: 'Negru', en: 'Black', ru: 'Чёрный' },
  Grey: { ro: 'Gri', en: 'Grey', ru: 'Серый' },
  'Dark grey': { ro: 'Gri închis', en: 'Dark grey', ru: 'Тёмно-серый' },
  Silver: { ro: 'Argintiu', en: 'Silver', ru: 'Серебристый' },
  Gold: { ro: 'Auriu', en: 'Gold', ru: 'Золотистый' },
  Sedan: { ro: 'Sedan', en: 'Saloon', ru: 'Седан' },
  Hatchback: { ro: 'Hatchback', en: 'Hatchback', ru: 'Хэтчбек' },
  Universal: { ro: 'Break', en: 'Estate', ru: 'Универсал' },
  Van: { ro: 'Break', en: 'Estate', ru: 'Универсал' },
  Crossover: { ro: 'Crossover', en: 'Crossover', ru: 'Кроссовер' },
  SUV: { ro: 'SUV', en: 'SUV', ru: 'Внедорожник' },
  Minivan: { ro: 'Microbuz', en: 'Minivan', ru: 'Минивэн' },
  Benzin: { ro: 'Benzină', en: 'Petrol', ru: 'Бензин' },
  Diesel: { ro: 'Motorină', en: 'Diesel', ru: 'Дизель' },
  Hybrid: { ro: 'Hibrid', en: 'Hybrid', ru: 'Гибрид' },
  Automat: { ro: 'Automată', en: 'Automatic', ru: 'Автомат' },
  Mecanic: { ro: 'Manuală', en: 'Manual', ru: 'Механика' },
};
export const tr = (v: string | null, lang: Lang) => (v ? VOCAB[v]?.[lang] ?? v : null);

/** Fuel as shown to visitors: the source lists plug-in hybrids as petrol, the name says otherwise. */
export const fuelLabel = (c: Pick<Car, 'fuel' | 'tags'>, lang: Lang) => (c.tags.includes('phev') ? TAG_LABEL.phev[lang] : tr(c.fuel, lang));

export const TAG_LABEL: Record<string, Record<Lang, string>> = {
  phev: { ro: 'Plug-in hibrid', en: 'Plug-in hybrid', ru: 'Плагин-гибрид' },
  hybrid: { ro: 'Hibrid', en: 'Hybrid', ru: 'Гибрид' },
  diesel: { ro: 'Diesel', en: 'Diesel', ru: 'Дизель' },
  '4x4': { ro: '4×4', en: '4×4', ru: '4×4' },
  restyling: { ro: 'Restyling', en: 'Facelift', ru: 'Рестайлинг' },
  business: { ro: 'Business', en: 'Business', ru: 'Business' },
};

export const CLASS_LABEL: Record<ClassKey, Record<Lang, string>> = {
  econom: { ro: 'Econom', en: 'Economy', ru: 'Эконом' },
  suv: { ro: 'SUV', en: 'SUV', ru: 'SUV' },
  business: { ro: 'Business', en: 'Business', ru: 'Бизнес' },
  minivan: { ro: 'Minivan', en: 'Minivan', ru: 'Минивэн' },
};
