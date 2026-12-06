export const LANGS = ['ro', 'en', 'ru'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'ro';

export const HTML_LANG: Record<Lang, string> = { ro: 'ro-MD', en: 'en', ru: 'ru' };
export const OG_LOCALE: Record<Lang, string> = { ro: 'ro_MD', en: 'en_US', ru: 'ru_RU' };

export type PageKey = 'home' | 'fleet' | 'services' | 'conditions' | 'about' | 'contact' | 'booking' | 'privacy';

/** Localised URL segments. RO is served from the root, EN under /en/, RU under /ru/. */
export const SEGMENTS: Record<PageKey, Record<Lang, string>> = {
  home: { ro: '', en: '', ru: '' },
  fleet: { ro: 'flota', en: 'fleet', ru: 'avtopark' },
  services: { ro: 'servicii', en: 'services', ru: 'uslugi' },
  conditions: { ro: 'conditii', en: 'terms', ru: 'usloviya' },
  about: { ro: 'despre', en: 'about', ru: 'o-nas' },
  contact: { ro: 'contact', en: 'contact', ru: 'kontakty' },
  booking: { ro: 'rezervare', en: 'booking', ru: 'bronirovanie' },
  privacy: { ro: 'confidentialitate', en: 'privacy', ru: 'konfidentsialnost' },
};

const prefix = (lang: Lang) => (lang === DEFAULT_LANG ? '/' : `/${lang}/`);

export function href(lang: Lang, page: PageKey, sub?: string): string {
  const seg = SEGMENTS[page][lang];
  let p = prefix(lang) + (seg ? seg + '/' : '');
  if (sub) p += sub + '/';
  return p;
}

/** Every locale's URL for the same page — feeds hreflang and the language switcher. */
export function alternates(page: PageKey, sub?: string): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((l) => [l, href(l, page, sub)])) as Record<Lang, string>;
}
