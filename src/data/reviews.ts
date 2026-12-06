/*
 * Google reviews, fetched at build time from the Google Places API (New) — the authorised way to
 * display a Business Profile's reviews, with author + Google attribution. Nothing here is written
 * by hand: with no API key the site shows only the profile's public rating and a link to Google.
 *
 * Env (build time, never shipped to the browser):
 *   GOOGLE_PLACES_API_KEY   required to show reviews
 *   GOOGLE_PLACE_ID         optional; resolved automatically from the profile name/address if unset
 *   GOOGLE_REVIEWS_FIXTURE  test only: path to a JSON response used instead of the API
 */
import { readFile } from 'node:fs/promises';
import { COMPANY } from './company';

export interface Review {
  author: string;
  authorUrl: string | null;
  photo: string | null;
  rating: number;
  text: string;
  lang: string | null;
  date: string; // ISO
  url: string | null;
}
export interface ReviewData {
  rating: number;
  count: number;
  profileUrl: string;
  writeUrl: string | null;
  reviews: Review[];
  live: boolean; // true when the data came from Google at build time
  checked: string;
}

const env = (k: string) => (import.meta.env[k] as string | undefined) ?? process.env[k];
const API = 'https://places.googleapis.com/v1';
const FIELDS = 'id,rating,userRatingCount,googleMapsUri,reviews';

async function resolvePlaceId(key: string) {
  const res = await fetch(`${API}/places:searchText`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'places.id,places.displayName,places.websiteUri' },
    body: JSON.stringify({ textQuery: 'Good Rent, Aeroportul Internațional Chișinău, Bd. Dacia 80/3' }),
  });
  if (!res.ok) throw new Error(`searchText ${res.status}`);
  const data = await res.json();
  // Only accept the listing whose website is goodrent.md, so we never show another business's reviews.
  const hit = (data.places ?? []).find((p: any) => /goodrent\.md/i.test(p.websiteUri ?? ''));
  if (!hit) throw new Error('GoodRent listing not found');
  return hit.id as string;
}

async function fetchPlace(): Promise<any | null> {
  const fixture = env('GOOGLE_REVIEWS_FIXTURE');
  if (fixture) return JSON.parse(await readFile(fixture, 'utf8'));
  const key = env('GOOGLE_PLACES_API_KEY');
  if (!key) return null;
  const id = env('GOOGLE_PLACE_ID') || (await resolvePlaceId(key));
  const res = await fetch(`${API}/places/${id}`, { headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS } });
  if (!res.ok) throw new Error(`places ${res.status}`);
  return res.json();
}

/** Curation: 4★+ reviews that actually say something, most recent first, max 6. */
function curate(raw: any[]): Review[] {
  return raw
    .map((r) => ({
      author: r.authorAttribution?.displayName ?? '',
      authorUrl: r.authorAttribution?.uri ?? null,
      photo: r.authorAttribution?.photoUri ?? null,
      rating: Number(r.rating ?? 0),
      text: (r.originalText?.text ?? r.text?.text ?? '').trim(),
      lang: r.originalText?.languageCode ?? r.text?.languageCode ?? null,
      date: r.publishTime ?? '',
      url: r.googleMapsUri ?? null,
    }))
    .filter((r) => r.author && r.rating >= 4 && r.text.length >= 40 && r.date)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 6);
}

let cache: Promise<ReviewData> | null = null;

export function getReviews(): Promise<ReviewData> {
  cache ??= (async () => {
    const base: ReviewData = {
      rating: COMPANY.google.rating,
      count: COMPANY.google.count,
      profileUrl: COMPANY.google.profileUrl,
      writeUrl: null,
      reviews: [],
      live: false,
      checked: COMPANY.google.checked,
    };
    try {
      const p = await fetchPlace();
      if (!p) return base;
      return {
        rating: typeof p.rating === 'number' ? p.rating : base.rating,
        count: typeof p.userRatingCount === 'number' ? p.userRatingCount : base.count,
        profileUrl: p.googleMapsUri || base.profileUrl,
        writeUrl: p.id ? `https://search.google.com/local/writereview?placeid=${p.id}` : null,
        reviews: curate(p.reviews ?? []),
        live: true,
        checked: new Date().toISOString().slice(0, 10),
      };
    } catch (err) {
      console.warn(`[reviews] Google Places unavailable, showing profile summary only: ${(err as Error).message}`);
      return base;
    }
  })();
  return cache;
}
