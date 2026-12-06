import type { Lang } from './routes';

/**
 * All interface and editorial copy, per language.
 * Facts mirror goodrent.md; wording is rewritten for the new experience.
 */
const ro = {
  langName: 'Română',
  skip: 'Sari la conținut',
  nav: { fleet: 'Flota', services: 'Servicii', conditions: 'Condiții', about: 'Despre noi', contact: 'Contact', booking: 'Rezervă', menu: 'Meniu', close: 'Închide', home: 'Acasă' },
  status: { open: 'Oficiu deschis 24/7', local: 'Chișinău' },
  common: {
    from: 'de la', perDay: '/zi', day: 'zi', days: 'zile', book: 'Rezervă', bookCar: 'Rezervă mașina', details: 'Detalii', all: 'Toate',
    call: 'Sună', viewFleet: 'Vezi flota', back: 'Înapoi', seats: 'locuri', year: 'An', allCars: 'Toată flota', more: 'Află mai mult',
  },
  meta: {
    home: { title: 'GoodRent — Închirieri auto în Chișinău, direct din Sala Sosiri', desc: 'Închiriază o mașină nouă în Chișinău de la 23 €/zi. Oficiu 24/7 în Sala Sosiri a Aeroportului Internațional, livrare gratuită în oraș, asigurare full CASCO.' },
    fleet: { title: 'Flota GoodRent — 46 de mașini de închiriat în Chișinău', desc: 'Econom, SUV, Business și Minivan: BMW, Mercedes, Toyota, Skoda, Hyundai, Kia și altele. Prețuri pe trepte, de la 23 €/zi.' },
    services: { title: 'Servicii — închiriere cu sau fără șofer, transfer, VIP-taxi | GoodRent', desc: 'Închiriere fără șofer, cu șofer, transfer aeroport-hotel, termen lung, VIP-taxi, excursii, livrare 24/24 și kilometraj nelimitat.' },
    conditions: { title: 'Condiții de închiriere | GoodRent', desc: 'Vârsta minimă 21 de ani, termen minim 2 zile, garanție 100–500 €, plata cash, card sau transfer. Toate condițiile GoodRent.' },
    about: { title: 'Despre GoodRent — închirieri auto la aeroportul Chișinău din 2007', desc: 'Din 2007 la aeroportul Chișinău, din 2009 lider pe piața mașinilor de lux de închiriat din Moldova. 99% clienți mulțumiți.' },
    contact: { title: 'Contact — oficiul GoodRent, Sala Sosiri, Aeroportul Chișinău', desc: 'Bd. Dacia 80/3, Aeroportul Internațional Chișinău, Sala Sosiri. +373 68 900 001, +373 78 080 010. Deschis 24/7.' },
    booking: { title: 'Rezervare online — GoodRent Chișinău', desc: 'Rezervă online în mai puțin de două minute. Calculul prețului în timp real, preluare la aeroport sau livrare în Chișinău.' },
  },
  hero: {
    eyebrow: 'Aeroportul Internațional Chișinău · Sala Sosiri',
    l1: 'Ai aterizat.',
    l2: 'Cheile',
    l3: 'te așteaptă.',
    lede: 'Mașini noi de la {price} €/zi, oficiu deschis non-stop chiar în Sala Sosiri și livrare gratuită oriunde în Chișinău.',
    pickup: 'Preluare', return: 'Predare', cls: 'Clasa', any: 'Orice clasă', cta: 'Vezi prețul', scroll: 'Derulează',
  },
  board: {
    title: 'Sosiri', sub: 'Gata de plecare acum', cols: ['Mașina', 'Clasa', 'De la', 'Status'], ready: 'GATA', caption: 'Flota GoodRent, live din parcarea aeroportului. Atinge un rând pentru detalii.',
  },
  intro: {
    kicker: 'Din 2007 · Chișinău',
    text: 'Nu e nevoie să cauți un ghișeu sau să aștepți un transfer. Oficiul GoodRent e chiar în Sala Sosiri, deschis 24 de ore din 24, 365 de zile pe an. Treci de vamă, semnezi, pleci.',
  },
  classes: { kicker: 'Alege clasa', title: 'Patru feluri de a pleca la drum', count: '{n} mașini', desc: {
    econom: 'Compacte și economice pentru oraș și drumuri lungi prin Moldova.',
    suv: 'Spațiu, gardă la sol și tracțiune pentru orice traseu.',
    business: 'BMW, Mercedes, Lexus — pentru întâlniri care contează.',
    minivan: 'Șapte sau opt locuri pentru familie, prieteni sau echipă.',
  } },
  numbers: { kicker: 'În cifre', items: [
    { n: '2007', l: 'anul primei închirieri la aeroport' },
    { n: '99%', l: 'clienți mulțumiți' },
    { n: '24/7', l: 'oficiu și asistență, 365 de zile' },
    { n: '0 €', l: 'livrare și preluare în Chișinău' },
  ] },
  curve: {
    kicker: 'Preț pe trepte', title: 'Cu cât stai mai mult, cu atât plătești mai puțin pe zi', car: 'Mașina', days: 'Durata', perDay: 'pe zi', total: 'total estimat', note: 'Termen minim: 2 zile. Prețul final se confirmă la rezervare.',
  },
  steps: { kicker: 'Cum funcționează', title: 'De la avion la volan', items: [
    { t: 'Rezervi online', d: 'Alegi datele, locul și mașina. Durează mai puțin de două minute.' },
    { t: 'Confirmăm', d: 'Uneori se cere un avans de minim 50 €, inclus în prețul chiriei. Confirmarea vine pe e-mail.' },
    { t: 'Preiei cheile', d: 'În Sala Sosiri a aeroportului sau la adresa ta din Chișinău — 24/24.' },
  ] },
  servicesTeaser: { kicker: 'Mai mult decât o mașină', title: 'Servicii', cta: 'Toate serviciile' },
  faq: { kicker: 'Întrebări frecvente', title: 'Înainte să pleci', items: [
    { q: 'Cum pot închiria online o mașină în Chișinău?', a: 'Completează formularul cu datele de preluare și predare, alege mașina și trimite cererea. În anumite cazuri se cere un avans de minim 50 €, care intră în costul chiriei. Confirmarea sosește pe e-mail în câteva minute.' },
    { q: 'Ce documente sunt necesare?', a: 'Buletin sau pașaport, permis de conducere valabil (minim 2 ani vechime) și un card bancar pentru garanție. Vârsta minimă este 21 de ani.' },
    { q: 'Există limită de kilometri?', a: 'Majoritatea pachetelor includ kilometraj nelimitat pe teritoriul Moldovei. Pentru ieșiri internaționale se aplică o taxă suplimentară și se emite o împuternicire.' },
    { q: 'Ce asigurare este inclusă în preț?', a: 'Toate mașinile sunt acoperite de full CASCO și RCA. Răspunderea financiară a clientului se limitează la o franșiză redusă.' },
    { q: 'Pot prelua sau preda mașina în alt loc decât aeroportul?', a: 'Da. Livrăm și preluăm gratuit oriunde în Chișinău; pentru alte orașe se percepe o taxă calculată per km. Serviciul funcționează 24/7.' },
    { q: 'Ce fac dacă apare o defecțiune?', a: 'Sună la linia de asistență 24/7. Trimitem un service mobil sau o mașină de schimb, iar costurile sunt acoperite de asigurare, conform contractului.' },
  ] },
  cta: { title: 'Mașina ta e deja la aeroport.', sub: 'Rezervă online sau sună-ne — răspundem în română, rusă și engleză, la orice oră.' },
  fleetPage: {
    kicker: 'Flota', title: 'Alege mașina', lede: 'Mașini noi și întreținute regulat, asigurate full CASCO. Prețul pe zi scade cu fiecare treaptă de durată.',
    filterClass: 'Clasa', filterGear: 'Cutia', filterFuel: 'Combustibil', sort: 'Sortare', sortPrice: 'Preț crescător', sortPriceDesc: 'Preț descrescător', sortYear: 'Cele mai noi',
    any: 'Oricare', results: '{n} mașini', none: 'Nicio mașină nu corespunde filtrelor.', reset: 'Resetează filtrele', viewList: 'Listă', viewGrid: 'Grilă',
  },
  carPage: {
    specs: 'Specificații', color: 'Culoare', body: 'Caroserie', fuel: 'Combustibil', gearbox: 'Cutie', classes: 'Clasa', seats: 'Locuri',
    tiers: 'Preț pe zi, după durată', tierDays: '{a}–{b} zile', tierLong: 'peste 21 de zile', included: 'Inclus în preț',
    includedItems: ['Asigurare full CASCO și RCA', 'Kilometraj nelimitat în Moldova', 'Livrare gratuită în Chișinău, 24/24', 'Asistență rutieră 24/7'],
    similar: 'Din aceeași clasă', calc: 'Calculează', note: 'Modelul se oferă în funcție de disponibilitate; la nevoie, oferim o mașină din aceeași clasă, cu caracteristici similare sau superioare, fără cost suplimentar.',
  },
  services: {
    kicker: 'Servicii', title: 'Tot ce ține de drum', lede: 'De la o zi la volan până la leasing operațional, de la un transfer de la aeroport până la o excursie la mănăstirile Moldovei.',
    items: [
      { t: 'Închiriere fără șofer', d: 'O gamă largă de mașini, documente întocmite simplu și rapid și prețuri accesibile pentru orice perioadă.' },
      { t: 'Închiriere cu șofer și pază personală', d: 'Un șofer profesionist, care cunoaște orașul — ideal pentru întâlniri de afaceri sau dacă nu vrei să te gândești la trafic.' },
      { t: 'Transfer Aeroport – Hotel – Aeroport', d: 'Te așteptăm la sosire și te ducem unde ai nevoie, rapid și confortabil, 24/24.' },
      { t: 'Termen lung și leasing operațional', d: 'Închiriere lunară în Moldova, cu sau fără șofer — soluția simplă când ai nevoie de o mașină pentru o perioadă lungă.' },
      { t: 'VIP-Taxi', d: 'Nu doar un taxi, ci o mașină de lux, la orice oră și în orice direcție, cu șoferi atenți și respectuoși.' },
      { t: 'Turism vitivinicol și excursii', d: 'Excursii regulate la mănăstirile din Moldova și România, cu transport sigur și confortabil și ghid profesionist.' },
      { t: 'Livrare 24/24 oriunde în Moldova', d: 'Livrare și preluare în Chișinău și zona aeroportului la orice oră, 365 de zile pe an; pentru alte localități — taxă per km.' },
      { t: 'Kilometraj nelimitat', d: 'Parcurgi orice distanță în Moldova pe durata închirierii, fără taxe suplimentare.' },
      { t: 'Trecerea frontierei', d: 'Poți ieși din țară cu mașina închiriată: se aplică o taxă suplimentară și emitem o împuternicire.' },
    ],
  },
  conditions: {
    kicker: 'Condiții', title: 'Reguli clare, fără surprize', lede: 'Tot ce trebuie să știi înainte să semnezi. Fără costuri ascunse.',
    keys: [
      { n: '21', u: 'ani', l: 'vârsta minimă a șoferului' },
      { n: '2', u: 'zile', l: 'termenul minim de închiriere (48 de ore)' },
      { n: '100–500', u: '€', l: 'garanție, în funcție de model' },
      { n: '50', u: '€', l: 'avans minim, când e necesar' },
    ],
    groups: [
      { t: 'Șoferul și documentele', items: [
        'Vârsta minimă admisă a clientului este de 21 de ani; permisul de conducere trebuie să aibă minim 2 ani vechime.',
        'Pentru închiriere sunt necesare un act de identitate valabil (buletin sau pașaport) și permisul de conducere.',
        'GoodRent are dreptul legal de a verifica datele cu caracter personal ale clientului.',
      ] },
      { t: 'Rezervarea și garanția', items: [
        'Termenul minim de închiriere este de 2 zile (48 de ore).',
        'Garanția variază între 100 și 500 € în funcție de model și se returnează integral dacă mașina este predată fără daune și contractul a fost respectat.',
        'În anumite cazuri rezervarea este valabilă doar cu avans. Suma minimă a avansului este de 50 € și intră în costul chiriei.',
        'Modelul solicitat se oferă în funcție de disponibilitate. În situații excepționale putem oferi o altă mașină din aceeași clasă, cu caracteristici similare sau superioare, fără cost suplimentar.',
      ] },
      { t: 'Utilizarea mașinii', items: [
        'Este interzisă folosirea mașinii închiriate pentru comiterea sau pregătirea oricăror fapte cu caracter penal.',
        'Este interzisă transmiterea mașinii altor persoane fără acordul scris al GoodRent.',
        'Ieșirea din țară este posibilă cu o taxă suplimentară și în baza unei împuterniciri.',
      ] },
      { t: 'Plata și program', items: [
        'Plata se face în numerar, cu cardul bancar sau prin transfer bancar. Acceptăm VISA, MASTERCARD și AMERICAN EXPRESS.',
        'Oficiul GoodRent funcționează 24 de ore din 24, 365 de zile pe an.',
        'Livrarea și preluarea în Chișinău și zona aeroportului sunt disponibile 24/24; prețul livrării poate varia în funcție de adresă.',
      ] },
    ],
  },
  about: {
    kicker: 'Despre noi', title: 'Pe pista de aterizare din 2007', lede: 'GoodRent oferă închirieri auto la aeroportul Chișinău din 2007. În tot acest timp am învățat să înțelegem ce are nevoie fiecare șofer — de la prima cafea după zbor până la ultima zi de drum.',
    timeline: [
      { y: '2007', t: 'Prima cheie', d: 'GoodRent începe închirierile auto la Aeroportul Internațional Chișinău.' },
      { y: '2009', t: 'Lider la mașini de lux', d: 'GoodRent este recunoscut drept lider pe piața moldovenească a mașinilor de lux de închiriat.' },
      { y: 'Azi', t: '46 de mașini, 24/7', d: 'O flotă de la compacte economice la BMW X7, cu oficiu non-stop în Sala Sosiri.' },
    ],
    goalT: 'Scopul nostru', goal: 'Să conducem industria prin definirea calității serviciilor și crearea unei loialități de neegalat a clienților.',
    missionT: 'Misiunea noastră', mission: 'Oferim un serviciu de închiriere auto fără probleme, cu servicii excelente care corespund nevoilor individuale ale fiecărui client.',
    valuesT: 'Valorile noastre', values: [
      'Ne îndeplinim toate obligațiile față de clienți și angajați.',
      'Facem afaceri constant, cu standarde înalte, profesionalism și sinceritate.',
      'Suntem mereu deschiși comunicării cu partenerii și clienții.',
      'Tratăm fiecare client cu respect, demnitate și profesionalism.',
      'Ne străduim să răspundem nevoilor clienților și să le asigurăm satisfacția.',
    ],
    promises: ['Prețuri transparente, fără costuri ascunse', 'Mașini din toate clasele și manageri disponibili 24/7', '99% clienți mulțumiți', 'Mașini pentru călătorii și transport de pasageri'],
  },
  contact: {
    kicker: 'Contact', title: 'Ne găsești în Sala Sosiri', lede: 'Oficiul GoodRent e deschis non-stop. Sună, scrie sau treci pe la noi după aterizare.',
    address: 'Adresa', addressText: 'mun. Chișinău, Bd. Dacia 80/3, Aeroportul Internațional Chișinău, Sala Sosiri — oficiul GoodRent', phones: 'Telefon', email: 'E-mail', hours: 'Program', hoursText: 'Luni – Duminică, 24/7', languages: 'Vorbim', languagesText: 'Română · Русский · English',
    mapLoad: 'Încarcă harta', mapNote: 'Harta Google se încarcă doar la cerere.', openMaps: 'Deschide în Google Maps',
    formTitle: 'Scrie-ne', name: 'Nume și prenume', subject: 'Subiect', message: 'Mesaj', send: 'Trimite mesajul', social: 'Rețele',
  },
  booking: {
    kicker: 'Rezervare', title: 'Rezervă în două minute', lede: 'Completează detaliile, vezi prețul calculat în timp real și trimite cererea. Un manager confirmă disponibilitatea pe e-mail sau telefon.',
    trip: 'Călătoria', pickupLoc: 'Loc de preluare', returnLoc: 'Loc de predare', airport: 'Chișinău, Aeroport — Sala Sosiri', city: 'Livrare/preluare în Chișinău', pickupAt: 'Preluare', returnAt: 'Predare',
    carT: 'Mașina', chooseCar: 'Alege mașina', driver: 'Șoferul', name: 'Nume și prenume', phone: 'Telefon', email: 'E-mail', age: 'Vârsta', notes: 'Mențiuni (zbor, adresă de livrare, scaun copil...)',
    summary: 'Rezumat', duration: 'Durata', rate: 'Tarif pe zi', total: 'Total estimat', submit: 'Trimite cererea', minDaysWarn: 'Termenul minim de închiriere este de 2 zile.',
    sentT: 'Cererea e pregătită', sentD: 'Am deschis aplicația ta de e-mail cu cererea completată către {email}. Trimite-o — sau sună-ne pentru o confirmare imediată.', copy: 'Copiază cererea', copied: 'Copiat', againe: 'Modifică cererea',
    errors: { required: 'Câmp obligatoriu', age: 'Vârsta minimă este 21 de ani', email: 'Adresă de e-mail invalidă', dates: 'Data predării trebuie să fie după preluare', past: 'Data preluării nu poate fi în trecut' },
    consent: 'Trimițând cererea, ești de acord ca GoodRent să folosească aceste date pentru a te contacta despre rezervare.',
  },
  reviews: {
    kicker: 'Recenzii Google', title: 'Ce spun clienții', of: 'din 5', based: '{n} recenzii pe Google', checked: 'Date de pe profilul Google, {date}',
    all: 'Citește toate recenziile', write: 'Lasă o recenzie', more: 'Citește pe Google', posted: 'Publicată pe Google', stars: '{n} din 5 stele',
    empty: 'Recenziile clienților GoodRent sunt publice pe Google Maps — citește-le direct acolo.', prev: 'Recenzia anterioară', next: 'Recenzia următoare',
  },
  forms: {
    sending: 'Se trimite…',
    bookOkT: 'Cererea a fost trimisă', bookOkD: 'Mulțumim! Un manager GoodRent verifică disponibilitatea și te contactează în scurt timp pe e-mail sau telefon. Pentru o confirmare imediată, sună-ne.',
    msgOkT: 'Mesajul a fost trimis', msgOkD: 'Mulțumim! Îți răspundem cât mai curând pe e-mail.',
    failT: 'Nu am putut trimite', failD: 'Conexiunea a eșuat. Datele tale sunt păstrate — trimite-le din aplicația de e-mail sau sună-ne.', openMail: 'Trimite pe e-mail', another: 'Trimite altă cerere',
  },
  footer: { tagline: 'Închirieri auto în Chișinău. Din 2007, chiar în Sala Sosiri.', pages: 'Pagini', contact: 'Contact', payments: 'Plata: numerar, card, transfer · VISA · MASTERCARD · AMEX', rights: 'Toate drepturile rezervate.' },
  notFound: { title: 'Ruta nu există', d: 'Pagina căutată nu a aterizat aici. Încearcă flota sau pagina principală.' },
};

type Dict = typeof ro;

const en: Dict = {
  langName: 'English',
  skip: 'Skip to content',
  nav: { fleet: 'Fleet', services: 'Services', conditions: 'Terms', about: 'About', contact: 'Contact', booking: 'Book', menu: 'Menu', close: 'Close', home: 'Home' },
  status: { open: 'Desk open 24/7', local: 'Chișinău' },
  common: {
    from: 'from', perDay: '/day', day: 'day', days: 'days', book: 'Book', bookCar: 'Book this car', details: 'Details', all: 'All',
    call: 'Call', viewFleet: 'See the fleet', back: 'Back', seats: 'seats', year: 'Year', allCars: 'Full fleet', more: 'Learn more',
  },
  meta: {
    home: { title: 'GoodRent — Car rental in Chișinău, right in the Arrivals hall', desc: 'Rent a new car in Chișinău from €23/day. 24/7 desk in the Arrivals hall of Chișinău International Airport, free delivery in the city, full CASCO insurance.' },
    fleet: { title: 'GoodRent fleet — 46 cars for rent in Chișinău', desc: 'Economy, SUV, Business and Minivan: BMW, Mercedes, Toyota, Skoda, Hyundai, Kia and more. Tiered prices from €23/day.' },
    services: { title: 'Services — self-drive, chauffeur, transfers, VIP taxi | GoodRent', desc: 'Self-drive and chauffeured rental, airport–hotel transfers, long-term rental, VIP taxi, tours, 24/7 delivery and unlimited mileage.' },
    conditions: { title: 'Rental terms | GoodRent', desc: 'Minimum age 21, minimum rental 2 days, €100–500 deposit, pay by cash, card or bank transfer. All GoodRent rental terms.' },
    about: { title: 'About GoodRent — airport car rental in Chișinău since 2007', desc: 'At Chișinău airport since 2007, leader in Moldova’s luxury car rental market since 2009. 99% satisfied customers.' },
    contact: { title: 'Contact — GoodRent desk, Arrivals hall, Chișinău Airport', desc: '80/3 Dacia Blvd, Chișinău International Airport, Arrivals hall. +373 68 900 001, +373 78 080 010. Open 24/7.' },
    booking: { title: 'Book online — GoodRent Chișinău', desc: 'Book online in under two minutes. Live price calculation, pick-up at the airport or delivery anywhere in Chișinău.' },
  },
  hero: {
    eyebrow: 'Chișinău International Airport · Arrivals hall',
    l1: 'You’ve landed.',
    l2: 'Your keys',
    l3: 'are waiting.',
    lede: 'New cars from €{price}/day, a desk that never closes right in the Arrivals hall, and free delivery anywhere in Chișinău.',
    pickup: 'Pick-up', return: 'Return', cls: 'Class', any: 'Any class', cta: 'See prices', scroll: 'Scroll',
  },
  board: {
    title: 'Arrivals', sub: 'Ready to drive now', cols: ['Car', 'Class', 'From', 'Status'], ready: 'READY', caption: 'The GoodRent fleet, live from the airport car park. Tap a row for details.',
  },
  intro: {
    kicker: 'Since 2007 · Chișinău',
    text: 'No hunting for a counter, no waiting for a shuttle. The GoodRent desk is right in the Arrivals hall, open 24 hours a day, 365 days a year. Clear customs, sign, drive.',
  },
  classes: { kicker: 'Pick a class', title: 'Four ways to hit the road', count: '{n} cars', desc: {
    econom: 'Compact and frugal — for the city and long drives across Moldova.',
    suv: 'Space, ground clearance and traction for any route.',
    business: 'BMW, Mercedes, Lexus — for meetings that matter.',
    minivan: 'Seven or eight seats for family, friends or the team.',
  } },
  numbers: { kicker: 'By the numbers', items: [
    { n: '2007', l: 'first rental at the airport' },
    { n: '99%', l: 'satisfied customers' },
    { n: '24/7', l: 'desk and support, 365 days' },
    { n: '€0', l: 'delivery and collection in Chișinău' },
  ] },
  curve: {
    kicker: 'Tiered pricing', title: 'The longer you drive, the less you pay per day', car: 'Car', days: 'Duration', perDay: 'per day', total: 'estimated total', note: 'Minimum rental: 2 days. Final price is confirmed on booking.',
  },
  steps: { kicker: 'How it works', title: 'From the plane to the wheel', items: [
    { t: 'Book online', d: 'Choose dates, place and car. It takes less than two minutes.' },
    { t: 'We confirm', d: 'Some bookings need an advance of at least €50, deducted from the rental price. Confirmation arrives by email.' },
    { t: 'Collect the keys', d: 'In the airport Arrivals hall or at your address in Chișinău — around the clock.' },
  ] },
  servicesTeaser: { kicker: 'More than a car', title: 'Services', cta: 'All services' },
  faq: { kicker: 'FAQ', title: 'Before you go', items: [
    { q: 'How do I rent a car online in Chișinău?', a: 'Fill in the form with your pick-up and return details, choose the car and send the request. Some bookings need an advance of at least €50, which counts towards the rental. Confirmation arrives by email within minutes.' },
    { q: 'Which documents do I need?', a: 'An ID card or passport, a valid driving licence held for at least 2 years, and a bank card for the deposit. Minimum age is 21.' },
    { q: 'Is there a mileage limit?', a: 'Most packages include unlimited mileage within Moldova. For trips abroad an extra fee applies and we issue a power of attorney.' },
    { q: 'What insurance is included?', a: 'Every car is covered by full CASCO and RCA (MTPL). Your financial liability is limited to a reduced excess.' },
    { q: 'Can I collect or return the car somewhere other than the airport?', a: 'Yes. Delivery and collection anywhere in Chișinău are free; other towns are charged per km. The service runs 24/7.' },
    { q: 'What if the car breaks down?', a: 'Call our 24/7 assistance line. We send mobile service or a replacement car, and costs are covered by insurance under the contract.' },
  ] },
  cta: { title: 'Your car is already at the airport.', sub: 'Book online or call us — we answer in Romanian, Russian and English, at any hour.' },
  fleetPage: {
    kicker: 'Fleet', title: 'Choose your car', lede: 'New, regularly serviced cars with full CASCO cover. The daily rate drops with every duration tier.',
    filterClass: 'Class', filterGear: 'Gearbox', filterFuel: 'Fuel', sort: 'Sort', sortPrice: 'Price: low to high', sortPriceDesc: 'Price: high to low', sortYear: 'Newest first',
    any: 'Any', results: '{n} cars', none: 'No car matches these filters.', reset: 'Reset filters', viewList: 'List', viewGrid: 'Grid',
  },
  carPage: {
    specs: 'Specifications', color: 'Colour', body: 'Body', fuel: 'Fuel', gearbox: 'Gearbox', classes: 'Class', seats: 'Seats',
    tiers: 'Daily rate by duration', tierDays: '{a}–{b} days', tierLong: '22+ days', included: 'Included',
    includedItems: ['Full CASCO and RCA insurance', 'Unlimited mileage within Moldova', 'Free delivery in Chișinău, 24/7', '24/7 roadside assistance'],
    similar: 'Same class', calc: 'Calculate', note: 'Models are subject to availability; if needed we provide a car of the same class with similar or better features at no extra cost.',
  },
  services: {
    kicker: 'Services', title: 'Everything the road needs', lede: 'From a single day behind the wheel to operational leasing, from an airport pick-up to a tour of Moldova’s monasteries.',
    items: [
      { t: 'Self-drive rental', d: 'A wide choice of cars, quick and simple paperwork, and fair prices for any period.' },
      { t: 'Chauffeur & personal security', d: 'A professional driver who knows the city — ideal for business meetings or when you’d rather not think about traffic.' },
      { t: 'Airport – Hotel – Airport transfer', d: 'We meet you on arrival and take you wherever you need, quickly and comfortably, 24/7.' },
      { t: 'Long-term rental & operational leasing', d: 'Monthly rental in Moldova, with or without a driver — the easy answer when you need a car for a long time.' },
      { t: 'VIP taxi', d: 'Not just a taxi but a luxury car, any hour, any direction, with attentive and courteous drivers.' },
      { t: 'Wine tourism & tours', d: 'Regular trips to the monasteries of Moldova and Romania, with safe, comfortable transport and a professional guide.' },
      { t: '24/7 delivery across Moldova', d: 'Delivery and collection in Chișinău and the airport area at any hour, 365 days a year; other towns — per-km fee.' },
      { t: 'Unlimited mileage', d: 'Drive any distance within Moldova during your rental with no extra charge.' },
      { t: 'Crossing the border', d: 'You can leave the country in your rental car: an extra fee applies and we issue a power of attorney.' },
    ],
  },
  conditions: {
    kicker: 'Terms', title: 'Clear rules, no surprises', lede: 'Everything you need to know before you sign. No hidden costs.',
    keys: [
      { n: '21', u: 'yrs', l: 'minimum driver age' },
      { n: '2', u: 'days', l: 'minimum rental period (48 hours)' },
      { n: '100–500', u: '€', l: 'deposit, depending on the model' },
      { n: '50', u: '€', l: 'minimum advance, when required' },
    ],
    groups: [
      { t: 'Driver & documents', items: [
        'The minimum age is 21; the driving licence must have been held for at least 2 years.',
        'You need a valid ID (ID card or passport) and a driving licence.',
        'GoodRent has the legal right to verify the customer’s personal data.',
      ] },
      { t: 'Booking & deposit', items: [
        'The minimum rental period is 2 days (48 hours).',
        'The deposit ranges from €100 to €500 depending on the model and is returned in full if the car comes back undamaged and the contract was respected.',
        'Some bookings are only valid with an advance. The minimum advance is €50 and counts towards the rental price.',
        'The requested model is subject to availability. In exceptional cases we may provide another car of the same class with similar or better features at no extra cost.',
      ] },
      { t: 'Using the car', items: [
        'Rental cars may not be used to commit or prepare any criminal act.',
        'The car may not be handed to other people without GoodRent’s written consent.',
        'Driving abroad is possible for an extra fee and with a power of attorney.',
      ] },
      { t: 'Payment & hours', items: [
        'Pay by cash, bank card or bank transfer. We accept VISA, MASTERCARD and AMERICAN EXPRESS.',
        'The GoodRent desk is open 24 hours a day, 365 days a year.',
        'Delivery and collection in Chișinău and the airport area are available 24/7; the delivery price may vary with the address.',
      ] },
    ],
  },
  about: {
    kicker: 'About', title: 'On the runway since 2007', lede: 'GoodRent has been renting cars at Chișinău airport since 2007. Over the years we have learned what every driver needs — from the first coffee after the flight to the last day on the road.',
    timeline: [
      { y: '2007', t: 'The first key', d: 'GoodRent starts renting cars at Chișinău International Airport.' },
      { y: '2009', t: 'Luxury leader', d: 'GoodRent is recognised as the leader of Moldova’s luxury car rental market.' },
      { y: 'Today', t: '46 cars, 24/7', d: 'A fleet from frugal compacts to the BMW X7, with a round-the-clock desk in the Arrivals hall.' },
    ],
    goalT: 'Our goal', goal: 'To lead our industry by defining service quality and building unmatched customer loyalty.',
    missionT: 'Our mission', mission: 'To deliver hassle-free car rental with excellent service that fits each customer’s individual needs.',
    valuesT: 'Our values', values: [
      'We honour every commitment to our customers and our team.',
      'We do business consistently, with high standards, professionalism and honesty.',
      'We are always open to dialogue with partners and customers.',
      'We treat every customer with respect, dignity and professionalism.',
      'We work to meet our customers’ needs and earn their satisfaction.',
    ],
    promises: ['Transparent prices, no hidden costs', 'Cars in every class, managers available 24/7', '99% satisfied customers', 'Cars for travel and passenger transport'],
  },
  contact: {
    kicker: 'Contact', title: 'Find us in the Arrivals hall', lede: 'The GoodRent desk never closes. Call, write, or drop by after you land.',
    address: 'Address', addressText: '80/3 Dacia Blvd, Chișinău International Airport, Arrivals hall — GoodRent desk, Chișinău', phones: 'Phone', email: 'Email', hours: 'Hours', hoursText: 'Monday – Sunday, 24/7', languages: 'We speak', languagesText: 'Română · Русский · English',
    mapLoad: 'Load map', mapNote: 'The Google map only loads when you ask for it.', openMaps: 'Open in Google Maps',
    formTitle: 'Write to us', name: 'Full name', subject: 'Subject', message: 'Message', send: 'Send message', social: 'Social',
  },
  booking: {
    kicker: 'Booking', title: 'Book in two minutes', lede: 'Fill in the details, watch the price update live and send the request. A manager confirms availability by email or phone.',
    trip: 'Trip', pickupLoc: 'Pick-up location', returnLoc: 'Return location', airport: 'Chișinău Airport — Arrivals hall', city: 'Delivery/collection in Chișinău', pickupAt: 'Pick-up', returnAt: 'Return',
    carT: 'Car', chooseCar: 'Choose a car', driver: 'Driver', name: 'Full name', phone: 'Phone', email: 'Email', age: 'Age', notes: 'Notes (flight, delivery address, child seat...)',
    summary: 'Summary', duration: 'Duration', rate: 'Daily rate', total: 'Estimated total', submit: 'Send request', minDaysWarn: 'The minimum rental period is 2 days.',
    sentT: 'Your request is ready', sentD: 'We opened your email app with the completed request to {email}. Send it — or call us for instant confirmation.', copy: 'Copy request', copied: 'Copied', againe: 'Edit request',
    errors: { required: 'Required', age: 'Minimum age is 21', email: 'Invalid email address', dates: 'Return must be after pick-up', past: 'Pick-up cannot be in the past' },
    consent: 'By sending the request you agree that GoodRent may use these details to contact you about the booking.',
  },
  reviews: {
    kicker: 'Google reviews', title: 'What drivers say', of: 'out of 5', based: '{n} reviews on Google', checked: 'From the Google profile, {date}',
    all: 'Read all reviews', write: 'Write a review', more: 'Read on Google', posted: 'Posted on Google', stars: '{n} out of 5 stars',
    empty: 'GoodRent’s customer reviews are public on Google Maps — read them there.', prev: 'Previous review', next: 'Next review',
  },
  forms: {
    sending: 'Sending…',
    bookOkT: 'Request sent', bookOkD: 'Thank you! A GoodRent manager is checking availability and will contact you shortly by email or phone. For instant confirmation, call us.',
    msgOkT: 'Message sent', msgOkD: 'Thank you! We will reply by email as soon as possible.',
    failT: 'We couldn’t send it', failD: 'The connection failed. Your details are kept — send them from your email app or call us.', openMail: 'Send by email', another: 'Send another request',
  },
  footer: { tagline: 'Car rental in Chișinău. Since 2007, right in the Arrivals hall.', pages: 'Pages', contact: 'Contact', payments: 'Payment: cash, card, transfer · VISA · MASTERCARD · AMEX', rights: 'All rights reserved.' },
  notFound: { title: 'No such route', d: 'The page you were looking for didn’t land here. Try the fleet or the home page.' },
};

const ru: Dict = {
  langName: 'Русский',
  skip: 'К содержанию',
  nav: { fleet: 'Автопарк', services: 'Услуги', conditions: 'Условия', about: 'О нас', contact: 'Контакты', booking: 'Бронь', menu: 'Меню', close: 'Закрыть', home: 'Главная' },
  status: { open: 'Офис открыт 24/7', local: 'Кишинёв' },
  common: {
    from: 'от', perDay: '/день', day: 'день', days: 'дн.', book: 'Забронировать', bookCar: 'Забронировать авто', details: 'Подробнее', all: 'Все',
    call: 'Позвонить', viewFleet: 'Смотреть автопарк', back: 'Назад', seats: 'мест', year: 'Год', allCars: 'Весь автопарк', more: 'Подробнее',
  },
  meta: {
    home: { title: 'GoodRent — аренда авто в Кишинёве прямо в зале прилёта', desc: 'Аренда новых автомобилей в Кишинёве от 23 €/день. Офис 24/7 в зале прилёта Международного аэропорта, бесплатная доставка по городу, полное КАСКО.' },
    fleet: { title: 'Автопарк GoodRent — 46 автомобилей в аренду в Кишинёве', desc: 'Эконом, SUV, Бизнес и Минивэн: BMW, Mercedes, Toyota, Skoda, Hyundai, Kia и другие. Ступенчатые цены от 23 €/день.' },
    services: { title: 'Услуги — аренда с водителем и без, трансфер, VIP-такси | GoodRent', desc: 'Аренда без водителя и с водителем, трансфер аэропорт–отель, долгосрочная аренда, VIP-такси, экскурсии, доставка 24/7 и безлимитный пробег.' },
    conditions: { title: 'Условия аренды | GoodRent', desc: 'Минимальный возраст 21 год, минимальный срок 2 дня, залог 100–500 €, оплата наличными, картой или переводом. Все условия GoodRent.' },
    about: { title: 'О GoodRent — аренда авто в аэропорту Кишинёва с 2007 года', desc: 'В аэропорту Кишинёва с 2007 года, с 2009 года — лидер рынка аренды премиальных автомобилей в Молдове. 99% довольных клиентов.' },
    contact: { title: 'Контакты — офис GoodRent, зал прилёта, аэропорт Кишинёва', desc: 'Бул. Дачия 80/3, Международный аэропорт Кишинёв, зал прилёта. +373 68 900 001, +373 78 080 010. Открыто 24/7.' },
    booking: { title: 'Онлайн-бронирование — GoodRent Кишинёв', desc: 'Бронирование онлайн меньше чем за две минуты. Расчёт цены в реальном времени, выдача в аэропорту или доставка по Кишинёву.' },
  },
  hero: {
    eyebrow: 'Международный аэропорт Кишинёв · Зал прилёта',
    l1: 'Вы приземлились.',
    l2: 'Ключи',
    l3: 'уже ждут.',
    lede: 'Новые автомобили от {price} €/день, круглосуточный офис прямо в зале прилёта и бесплатная доставка по всему Кишинёву.',
    pickup: 'Получение', return: 'Возврат', cls: 'Класс', any: 'Любой класс', cta: 'Узнать цену', scroll: 'Листайте',
  },
  board: {
    title: 'Прилёт', sub: 'Готовы к выдаче', cols: ['Автомобиль', 'Класс', 'От', 'Статус'], ready: 'ГОТОВ', caption: 'Автопарк GoodRent — прямо с парковки аэропорта. Нажмите на строку, чтобы узнать больше.',
  },
  intro: {
    kicker: 'С 2007 года · Кишинёв',
    text: 'Не нужно искать стойку или ждать трансфер. Офис GoodRent находится прямо в зале прилёта и работает 24 часа в сутки, 365 дней в году. Прошли контроль, подписали, поехали.',
  },
  classes: { kicker: 'Выберите класс', title: 'Четыре способа отправиться в путь', count: '{n} авто', desc: {
    econom: 'Компактные и экономичные — для города и дальних поездок по Молдове.',
    suv: 'Простор, клиренс и полный привод для любого маршрута.',
    business: 'BMW, Mercedes, Lexus — для встреч, которые имеют значение.',
    minivan: 'Семь или восемь мест для семьи, друзей или команды.',
  } },
  numbers: { kicker: 'В цифрах', items: [
    { n: '2007', l: 'первая аренда в аэропорту' },
    { n: '99%', l: 'довольных клиентов' },
    { n: '24/7', l: 'офис и поддержка, 365 дней' },
    { n: '0 €', l: 'доставка и возврат по Кишинёву' },
  ] },
  curve: {
    kicker: 'Ступенчатые цены', title: 'Чем дольше аренда, тем ниже цена за день', car: 'Автомобиль', days: 'Срок', perDay: 'в день', total: 'итого, ориентировочно', note: 'Минимальный срок — 2 дня. Окончательная цена подтверждается при бронировании.',
  },
  steps: { kicker: 'Как это работает', title: 'Из самолёта — за руль', items: [
    { t: 'Бронируете онлайн', d: 'Выбираете даты, место и автомобиль. Это занимает меньше двух минут.' },
    { t: 'Мы подтверждаем', d: 'Иногда нужна предоплата от 50 €, которая входит в стоимость аренды. Подтверждение приходит на e-mail.' },
    { t: 'Получаете ключи', d: 'В зале прилёта аэропорта или по вашему адресу в Кишинёве — круглосуточно.' },
  ] },
  servicesTeaser: { kicker: 'Больше, чем автомобиль', title: 'Услуги', cta: 'Все услуги' },
  faq: { kicker: 'Частые вопросы', title: 'Перед поездкой', items: [
    { q: 'Как арендовать автомобиль онлайн в Кишинёве?', a: 'Заполните форму с датами получения и возврата, выберите автомобиль и отправьте заявку. В некоторых случаях нужна предоплата от 50 €, которая входит в стоимость аренды. Подтверждение приходит на e-mail в течение нескольких минут.' },
    { q: 'Какие документы нужны?', a: 'Паспорт или удостоверение личности, действующие права (стаж не менее 2 лет) и банковская карта для залога. Минимальный возраст — 21 год.' },
    { q: 'Есть ли ограничение пробега?', a: 'Большинство пакетов включают безлимитный пробег по Молдове. Для выезда за границу взимается доплата и оформляется доверенность.' },
    { q: 'Какая страховка включена в цену?', a: 'Все автомобили застрахованы по полному КАСКО и ОСАГО (RCA). Финансовая ответственность клиента ограничена сниженной франшизой.' },
    { q: 'Можно получить или вернуть авто не в аэропорту?', a: 'Да. Доставка и возврат по всему Кишинёву бесплатны; для других городов взимается плата за км. Сервис работает 24/7.' },
    { q: 'Что делать при поломке?', a: 'Позвоните на линию поддержки 24/7. Мы отправим мобильный сервис или подменный автомобиль, расходы покрывает страховка по договору.' },
  ] },
  cta: { title: 'Ваш автомобиль уже в аэропорту.', sub: 'Бронируйте онлайн или звоните — отвечаем на румынском, русском и английском в любое время.' },
  fleetPage: {
    kicker: 'Автопарк', title: 'Выберите автомобиль', lede: 'Новые автомобили с регулярным обслуживанием и полным КАСКО. Цена за день снижается с каждой ступенью срока.',
    filterClass: 'Класс', filterGear: 'Коробка', filterFuel: 'Топливо', sort: 'Сортировка', sortPrice: 'Сначала дешевле', sortPriceDesc: 'Сначала дороже', sortYear: 'Сначала новые',
    any: 'Любое', results: '{n} авто', none: 'Нет автомобилей с такими фильтрами.', reset: 'Сбросить фильтры', viewList: 'Список', viewGrid: 'Сетка',
  },
  carPage: {
    specs: 'Характеристики', color: 'Цвет', body: 'Кузов', fuel: 'Топливо', gearbox: 'Коробка', classes: 'Класс', seats: 'Мест',
    tiers: 'Цена за день по сроку аренды', tierDays: '{a}–{b} дн.', tierLong: 'от 22 дней', included: 'Включено',
    includedItems: ['Полное КАСКО и ОСАГО (RCA)', 'Безлимитный пробег по Молдове', 'Бесплатная доставка по Кишинёву 24/7', 'Помощь на дороге 24/7'],
    similar: 'Тот же класс', calc: 'Рассчитать', note: 'Модель предоставляется при наличии; при необходимости мы предложим автомобиль того же класса с аналогичными или лучшими характеристиками без доплаты.',
  },
  services: {
    kicker: 'Услуги', title: 'Всё, что нужно в дороге', lede: 'От одного дня за рулём до операционного лизинга, от встречи в аэропорту до поездки по монастырям Молдовы.',
    items: [
      { t: 'Аренда без водителя', d: 'Большой выбор автомобилей, быстрое и простое оформление и доступные цены на любой срок.' },
      { t: 'Аренда с водителем и личной охраной', d: 'Профессиональный водитель, который знает город, — идеально для деловых встреч или если не хотите думать о пробках.' },
      { t: 'Трансфер аэропорт – отель – аэропорт', d: 'Встретим по прилёте и доставим куда нужно — быстро и комфортно, 24/7.' },
      { t: 'Долгосрочная аренда и операционный лизинг', d: 'Помесячная аренда в Молдове с водителем или без — простое решение, когда автомобиль нужен надолго.' },
      { t: 'VIP-такси', d: 'Не просто такси, а роскошный автомобиль в любое время и в любом направлении, с внимательными водителями.' },
      { t: 'Винный туризм и экскурсии', d: 'Регулярные поездки по монастырям Молдовы и Румынии — безопасный, комфортный транспорт и профессиональный гид.' },
      { t: 'Доставка 24/7 по Молдове', d: 'Доставка и возврат по Кишинёву и в районе аэропорта в любое время, 365 дней в году; в другие города — оплата за км.' },
      { t: 'Безлимитный пробег', d: 'Проезжайте любое расстояние по Молдове за время аренды без доплат.' },
      { t: 'Выезд за границу', d: 'Можно выехать из страны на арендованном автомобиле: взимается доплата и оформляется доверенность.' },
    ],
  },
  conditions: {
    kicker: 'Условия', title: 'Понятные правила, без сюрпризов', lede: 'Всё, что важно знать до подписания договора. Без скрытых платежей.',
    keys: [
      { n: '21', u: 'год', l: 'минимальный возраст водителя' },
      { n: '2', u: 'дня', l: 'минимальный срок аренды (48 часов)' },
      { n: '100–500', u: '€', l: 'залог, в зависимости от модели' },
      { n: '50', u: '€', l: 'минимальная предоплата, если нужна' },
    ],
    groups: [
      { t: 'Водитель и документы', items: [
        'Минимальный возраст клиента — 21 год; стаж вождения — не менее 2 лет.',
        'Для аренды нужны действующий документ, удостоверяющий личность (паспорт или удостоверение), и водительские права.',
        'GoodRent имеет законное право проверить персональные данные клиента.',
      ] },
      { t: 'Бронирование и залог', items: [
        'Минимальный срок аренды — 2 дня (48 часов).',
        'Залог составляет от 100 до 500 € в зависимости от модели и возвращается полностью, если автомобиль сдан без повреждений и условия договора соблюдены.',
        'В некоторых случаях бронь действительна только при предоплате. Минимальная предоплата — 50 €, она входит в стоимость аренды.',
        'Модель предоставляется при наличии. В исключительных случаях мы можем предложить другой автомобиль того же класса с аналогичными или лучшими характеристиками без доплаты.',
      ] },
      { t: 'Использование автомобиля', items: [
        'Запрещено использовать арендованный автомобиль для совершения или подготовки любых преступлений.',
        'Запрещено передавать автомобиль третьим лицам без письменного согласия GoodRent.',
        'Выезд за границу возможен с доплатой и по доверенности.',
      ] },
      { t: 'Оплата и режим работы', items: [
        'Оплата наличными, банковской картой или банковским переводом. Принимаем VISA, MASTERCARD и AMERICAN EXPRESS.',
        'Офис GoodRent работает 24 часа в сутки, 365 дней в году.',
        'Доставка и возврат по Кишинёву и в районе аэропорта доступны 24/7; стоимость доставки может зависеть от адреса.',
      ] },
    ],
  },
  about: {
    kicker: 'О нас', title: 'На взлётной полосе с 2007 года', lede: 'GoodRent сдаёт автомобили в аэропорту Кишинёва с 2007 года. За это время мы научились понимать, что нужно каждому водителю, — от первого кофе после перелёта до последнего дня в дороге.',
    timeline: [
      { y: '2007', t: 'Первый ключ', d: 'GoodRent начинает работу по аренде автомобилей в Международном аэропорту Кишинёв.' },
      { y: '2009', t: 'Лидер премиум-сегмента', d: 'GoodRent признан лидером молдавского рынка аренды премиальных автомобилей.' },
      { y: 'Сегодня', t: '46 автомобилей, 24/7', d: 'Автопарк от экономичных компактов до BMW X7 и круглосуточный офис в зале прилёта.' },
    ],
    goalT: 'Наша цель', goal: 'Вести отрасль вперёд, задавая стандарты качества сервиса и создавая непревзойдённую лояльность клиентов.',
    missionT: 'Наша миссия', mission: 'Предоставлять беспроблемную аренду автомобилей с отличным сервисом, отвечающим индивидуальным потребностям каждого клиента.',
    valuesT: 'Наши ценности', values: [
      'Мы выполняем все обязательства перед клиентами и сотрудниками.',
      'Ведём бизнес последовательно, с высокими стандартами, профессионализмом и честностью.',
      'Всегда открыты к диалогу с партнёрами и клиентами.',
      'Относимся к каждому клиенту с уважением, достоинством и профессионализмом.',
      'Стремимся удовлетворить потребности клиентов и заслужить их доверие.',
    ],
    promises: ['Прозрачные цены без скрытых платежей', 'Автомобили всех классов, менеджеры на связи 24/7', '99% довольных клиентов', 'Автомобили для путешествий и перевозки пассажиров'],
  },
  contact: {
    kicker: 'Контакты', title: 'Мы в зале прилёта', lede: 'Офис GoodRent работает круглосуточно. Звоните, пишите или заходите сразу после посадки.',
    address: 'Адрес', addressText: 'мун. Кишинёв, бул. Дачия 80/3, Международный аэропорт Кишинёв, зал прилёта — офис GoodRent', phones: 'Телефон', email: 'E-mail', hours: 'Режим работы', hoursText: 'Понедельник – воскресенье, 24/7', languages: 'Говорим', languagesText: 'Română · Русский · English',
    mapLoad: 'Загрузить карту', mapNote: 'Карта Google загружается только по запросу.', openMaps: 'Открыть в Google Maps',
    formTitle: 'Напишите нам', name: 'Имя и фамилия', subject: 'Тема', message: 'Сообщение', send: 'Отправить сообщение', social: 'Соцсети',
  },
  booking: {
    kicker: 'Бронирование', title: 'Бронь за две минуты', lede: 'Заполните данные, смотрите расчёт цены в реальном времени и отправьте заявку. Менеджер подтвердит наличие по e-mail или телефону.',
    trip: 'Поездка', pickupLoc: 'Место получения', returnLoc: 'Место возврата', airport: 'Аэропорт Кишинёв — зал прилёта', city: 'Доставка/возврат по Кишинёву', pickupAt: 'Получение', returnAt: 'Возврат',
    carT: 'Автомобиль', chooseCar: 'Выберите автомобиль', driver: 'Водитель', name: 'Имя и фамилия', phone: 'Телефон', email: 'E-mail', age: 'Возраст', notes: 'Комментарий (рейс, адрес доставки, детское кресло...)',
    summary: 'Итог', duration: 'Срок', rate: 'Цена за день', total: 'Итого, ориентировочно', submit: 'Отправить заявку', minDaysWarn: 'Минимальный срок аренды — 2 дня.',
    sentT: 'Заявка готова', sentD: 'Мы открыли ваше почтовое приложение с готовой заявкой на {email}. Отправьте её — или позвоните для мгновенного подтверждения.', copy: 'Скопировать заявку', copied: 'Скопировано', againe: 'Изменить заявку',
    errors: { required: 'Обязательное поле', age: 'Минимальный возраст — 21 год', email: 'Неверный e-mail', dates: 'Возврат должен быть позже получения', past: 'Дата получения не может быть в прошлом' },
    consent: 'Отправляя заявку, вы соглашаетесь, что GoodRent использует эти данные, чтобы связаться с вами по поводу брони.',
  },
  reviews: {
    kicker: 'Отзывы Google', title: 'Что говорят клиенты', of: 'из 5', based: '{n} отзывов в Google', checked: 'Данные профиля Google, {date}',
    all: 'Читать все отзывы', write: 'Оставить отзыв', more: 'Читать в Google', posted: 'Опубликовано в Google', stars: '{n} из 5 звёзд',
    empty: 'Отзывы клиентов GoodRent опубликованы в Google Maps — читайте их там.', prev: 'Предыдущий отзыв', next: 'Следующий отзыв',
  },
  forms: {
    sending: 'Отправляем…',
    bookOkT: 'Заявка отправлена', bookOkD: 'Спасибо! Менеджер GoodRent проверит наличие и свяжется с вами по e-mail или телефону. Для мгновенного подтверждения позвоните нам.',
    msgOkT: 'Сообщение отправлено', msgOkD: 'Спасибо! Мы ответим по e-mail как можно скорее.',
    failT: 'Не удалось отправить', failD: 'Ошибка соединения. Ваши данные сохранены — отправьте их из почтового приложения или позвоните нам.', openMail: 'Отправить по e-mail', another: 'Отправить ещё заявку',
  },
  footer: { tagline: 'Аренда авто в Кишинёве. С 2007 года — прямо в зале прилёта.', pages: 'Страницы', contact: 'Контакты', payments: 'Оплата: наличные, карта, перевод · VISA · MASTERCARD · AMEX', rights: 'Все права защищены.' },
  notFound: { title: 'Такого маршрута нет', d: 'Страница не приземлилась здесь. Загляните в автопарк или на главную.' },
};

export const DICT: Record<Lang, Dict> = { ro, en, ru };
export const fmt = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
