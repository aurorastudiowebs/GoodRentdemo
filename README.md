# GoodRent — website redesign

Static Astro site for GoodRent (car rental, Chișinău International Airport). Romanian at `/`, English at `/en/`, Russian at `/ru/`, with localised URLs.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Static build to `dist/` (163 pages + sitemap) |
| `npm run preview` | Serve `dist/` on :4321 |
| `npm run qa` | Playwright checks against the preview server: every page type × 3 languages × 3 viewports (overflow, console errors, broken images, h1, alt) and key interactions |
| `npm run qa:shots` | Same, plus full-page screenshots in `qa-shots/` |
| `npm run qa:forms` | Form delivery tests (mocked endpoint, or mail-app fallback when none is set) |
| `npm run qa:a11y` | axe-core WCAG 2.2 AA audit + page weight for every page type in RO/EN/RU |
| `npm run qa:preloader` | Preloader: real-progress counter, 1.2 s minimum, curtains → hero entrance, once per session, 4 s skip, reduced motion |
| `npm run scrape` | Refresh fleet data and photos from goodrent.md into `src/data/cars.json` and `src/assets/cars/` |

## Form delivery setup

1. Create a form with a hosted form service, sending to reservations@goodrent.md:
   - **Web3Forms** (free tier): get an access key at web3forms.com.
   - **Formspree**: create a form and copy its `https://formspree.io/f/…` endpoint.
2. Copy `.env.example` to `.env` and set `PUBLIC_FORM_ENDPOINT` (plus `PUBLIC_FORM_ACCESS_KEY` for Web3Forms). On a host such as Netlify, Vercel or Cloudflare Pages, set the same variables in the project settings instead.
3. `npm run build`, then `npm run qa:forms` against the preview to check the wiring (it mocks the endpoint, so no real emails are sent).

Each submission includes the subject, name, email (as reply-to), phone, car, dates, estimated price and language, plus the full request as `message`.

## Google reviews setup

The Reviews section (home and About) never contains hand-written reviews. It shows real ones from GoodRent's Google Business profile ([Good Rent on Google Maps](https://maps.google.com/?cid=5344570707210306311)) through the official Google Places API, fetched at build time.

1. In Google Cloud, enable **Places API (New)** and create an API key restricted to it.
2. Set `GOOGLE_PLACES_API_KEY` in `.env` (or the host's build settings) and rebuild. Rebuild periodically, e.g. a weekly scheduled deploy, to keep reviews and the rating fresh.
3. The build shows the most recent 4-5 star reviews that have real text (Google returns up to 5) and shows each with the author's name, photo, rating, date and a link to the original on Google.

Without a key the section shows the profile's public rating (4.5 from 157 reviews, checked 6 Dec 2026) and links to read and write reviews on Google. Tests use `scripts/fixtures/places-test.json`, which holds clearly labelled placeholder data and is never part of a production build.

## Where things live

- `src/i18n/dict.ts` — all copy in RO / EN / RU. `src/i18n/routes.ts` — localised URLs.
- `src/data/` — fleet (`cars.json`, `fleet.ts`) and company facts (`company.ts`).
- `src/pages/[...path].astro` — one route table for every page and language.
- `src/views/` — page layouts; `src/components/` — shared sections.
- `src/scripts/` — client modules, loaded only on pages that use them (`data-module="…"`):
  preloader (`preloader.ts`), Arrivals flap board, price curve, fleet filters, booking, contact form, map.

## Notes

- **Privacy page** (`/confidentialitate/`, `/en/privacy/`, `/ru/konfidentsialnost/`) describes what this site actually does with form data. It is a plain-language draft: have it reviewed legally before launch.
- **Forms:** booking and contact validate in the browser, then POST JSON to the form endpoint set at build time (see below). With no endpoint, or if sending fails, the visitor gets a pre-filled email to reservations@goodrent.md plus the phone numbers, so no request is lost. A hidden honeypot field drops bot submissions.
- **Fonts:** Manrope is self-hosted as one file (`public/fonts/`, OFL). Display text keeps leading ≥ 1.04 so Romanian comma-below (ș, ț) never touches the line below.
- **Preloader** (`components/Preloader.astro`, `scripts/preloader.ts`): first page view per browser session only (`sessionStorage` key `gr-preloaded`). The counter follows the loading of first-screen images and fonts, takes at least 1.2 s, and is skipped instantly if loading passes 4 s. It is never shown with reduced motion, and a head-script fail-safe uncovers the page if scripts don't run. To see it again, clear session storage or open a new tab.
- **Hero** is a split layout: copy left, GoodRent's own BMW X7 photo (Chișinău airport) right. At 100 % the preloader splits open along its progress line, the photo settles from a zoom and the headline rises.
- **Motion** respects `prefers-reduced-motion`: no preloader, and the hero shows without animation.
