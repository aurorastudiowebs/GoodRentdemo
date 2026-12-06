// Facts taken from goodrent.md (contacts, conditions, about, services, FAQ).
export const COMPANY = {
  name: 'GoodRent',
  legal: 'GoodRent MD',
  founded: 2007,
  luxuryLeaderSince: 2009,
  satisfied: 99,
  phones: [
    { display: '+373 68 900 001', tel: '+37368900001' },
    { display: '+373 78 080 010', tel: '+37378080010' },
  ],
  email: 'reservations@goodrent.md',
  address: {
    street: 'Bd. Dacia 80/3',
    city: 'Chișinău',
    country: 'MD',
    geo: { lat: 46.93535, lng: 28.93535 },
  },
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d681.085044710239!2d28.93534778666901!3d46.93535284949346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c978293f93fbcf%3A0x334a09761c646724!2z0JrQuNGI0LjQvdGR0LLRgdC60LjQuSDQnNC10LbQtNGD0L3QsNGA0L7QtNC90YvQuSDQkNGN0YDQvtC_0L7RgNGC!5e0!3m2!1sru!2s!4v1556815794598!5m2',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=46.93535,28.93535',
  social: [
    { name: 'Facebook', url: 'https://www.facebook.com/goodrent.md' },
    { name: 'OK.ru', url: 'https://ok.ru/profile/444232501453' },
  ],
  /** Google Business profile "Good Rent" (verified: same address, phone and website). */
  google: {
    profileUrl: 'https://maps.google.com/?cid=5344570707210306311',
    // Public figures shown on the profile, checked 6 Dec 2026. Replaced by live values when the Places API is configured.
    rating: 4.5,
    count: 157,
    checked: '2026-12-06',
  },
  /** Form delivery, set at build time (see .env.example). Empty endpoint = mail-app fallback. */
  forms: {
    endpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) ?? '',
    accessKey: (import.meta.env.PUBLIC_FORM_ACCESS_KEY as string | undefined) ?? '',
  },
  minAge: 21,
  minLicenceYears: 2,
  minDays: 2,
  deposit: [100, 500],
  advance: 50,
};
