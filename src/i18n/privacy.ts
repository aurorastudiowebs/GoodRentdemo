import type { Lang } from './routes';

/*
 * Privacy notice describing what THIS website actually does with data.
 * Plain-language draft: have GoodRent's legal adviser review before launch.
 */
interface Privacy { title: string; desc: string; nav: string; kicker: string; lede: string; updated: string; sections: { t: string; p: string[] }[] }

export const PRIVACY: Record<Lang, Privacy> = {
  ro: {
    title: 'Politica de confidențialitate | GoodRent', desc: 'Ce date colectează site-ul GoodRent prin formularele de rezervare și contact, de ce, cât timp le păstrăm și cum ne poți contacta.',
    nav: 'Confidențialitate', kicker: 'Confidențialitate', lede: 'Ce date ne trimiți prin acest site, de ce avem nevoie de ele și cum le protejăm.', updated: 'Ultima actualizare: decembrie 2026',
    sections: [
      { t: 'Cine prelucrează datele', p: ['GoodRent MD, oficiul din Sala Sosiri a Aeroportului Internațional Chișinău, Bd. Dacia 80/3, mun. Chișinău. Contact: reservations@goodrent.md, +373 68 900 001.'] },
      { t: 'Ce date colectăm', p: ['Formularul de rezervare: nume și prenume, telefon, e-mail, vârstă, mașina aleasă, datele și locurile de preluare și predare, mențiunile tale.', 'Formularul de contact: nume, e-mail, subiect și mesaj.', 'Nu folosim conturi de utilizator, cookie-uri de publicitate sau instrumente de analiză.'] },
      { t: 'De ce', p: ['Pentru a verifica disponibilitatea, a confirma și a gestiona închirierea și pentru a-ți răspunde la mesaje. Vârsta este necesară deoarece vârsta minimă a șoferului este de 21 de ani.', 'La încheierea contractului, GoodRent are dreptul să verifice datele cu caracter personal ale clientului, conform condițiilor de închiriere.'] },
      { t: 'Cum ajung datele la noi', p: ['Formularele trimit datele printr-un serviciu de livrare a formularelor către căsuța reservations@goodrent.md sau, dacă alegi, prin aplicația ta de e-mail. Nu vindem și nu transmitem datele în scop de marketing.'] },
      { t: 'Servicii terțe', p: ['Harta Google se încarcă doar dacă apeși „Încarcă harta”; atunci Google poate primi adresa ta IP.', 'Fonturile Cormorant Garamond și JetBrains Mono se încarcă de la Google Fonts.'] },
      { t: 'Cât timp le păstrăm', p: ['Cererile care nu devin rezervări se șterg după soluționare. Datele din contractele de închiriere se păstrează atât cât cer obligațiile legale și contabile.'] },
      { t: 'Drepturile tale', p: ['Poți cere oricând acces la datele tale, corectarea sau ștergerea lor, scriind la reservations@goodrent.md.'] },
    ],
  },
  en: {
    title: 'Privacy policy | GoodRent', desc: 'What the GoodRent website collects through its booking and contact forms, why, how long we keep it and how to reach us.',
    nav: 'Privacy', kicker: 'Privacy', lede: 'What you send us through this website, why we need it and how we protect it.', updated: 'Last updated: December 2026',
    sections: [
      { t: 'Who handles your data', p: ['GoodRent MD, desk in the Arrivals hall of Chișinău International Airport, 80/3 Dacia Blvd, Chișinău. Contact: reservations@goodrent.md, +373 68 900 001.'] },
      { t: 'What we collect', p: ['Booking form: full name, phone, email, age, chosen car, pick-up and return dates and places, and your notes.', 'Contact form: name, email, subject and message.', 'We use no user accounts, advertising cookies or analytics tools.'] },
      { t: 'Why', p: ['To check availability, confirm and manage your rental and reply to your messages. We ask your age because the minimum driver age is 21.', 'When signing the contract, GoodRent has the right to verify the customer’s personal data, as set out in the rental terms.'] },
      { t: 'How it reaches us', p: ['The forms deliver your details through a form delivery service to reservations@goodrent.md or, if you choose, through your own email app. We never sell your data or share it for marketing.'] },
      { t: 'Third-party services', p: ['The Google map only loads if you press “Load map”; Google may then receive your IP address.', 'The Cormorant Garamond and JetBrains Mono fonts are loaded from Google Fonts.'] },
      { t: 'How long we keep it', p: ['Requests that do not become bookings are deleted once handled. Rental contract data is kept for as long as legal and accounting obligations require.'] },
      { t: 'Your rights', p: ['You can ask at any time to see, correct or delete your data by writing to reservations@goodrent.md.'] },
    ],
  },
  ru: {
    title: 'Политика конфиденциальности | GoodRent', desc: 'Какие данные собирает сайт GoodRent через формы бронирования и обратной связи, зачем, как долго мы их храним и как с нами связаться.',
    nav: 'Конфиденциальность', kicker: 'Конфиденциальность', lede: 'Какие данные вы отправляете через этот сайт, зачем они нам и как мы их защищаем.', updated: 'Последнее обновление: декабрь 2026',
    sections: [
      { t: 'Кто обрабатывает данные', p: ['GoodRent MD, офис в зале прилёта Международного аэропорта Кишинёв, бул. Дачия 80/3, мун. Кишинёв. Контакты: reservations@goodrent.md, +373 68 900 001.'] },
      { t: 'Какие данные мы собираем', p: ['Форма бронирования: имя и фамилия, телефон, e-mail, возраст, выбранный автомобиль, даты и места получения и возврата, ваш комментарий.', 'Форма обратной связи: имя, e-mail, тема и сообщение.', 'Мы не используем учётные записи, рекламные cookie или инструменты аналитики.'] },
      { t: 'Зачем', p: ['Чтобы проверить наличие, подтвердить и оформить аренду и ответить на ваши сообщения. Возраст нужен, потому что минимальный возраст водителя — 21 год.', 'При заключении договора GoodRent имеет право проверить персональные данные клиента в соответствии с условиями аренды.'] },
      { t: 'Как данные попадают к нам', p: ['Формы передают данные через сервис доставки форм на адрес reservations@goodrent.md или, по вашему выбору, через ваше почтовое приложение. Мы не продаём данные и не передаём их для маркетинга.'] },
      { t: 'Сторонние сервисы', p: ['Карта Google загружается, только если вы нажмёте «Загрузить карту»; тогда Google может получить ваш IP-адрес.', 'Шрифты Cormorant Garamond и JetBrains Mono загружаются с Google Fonts.'] },
      { t: 'Сколько мы храним данные', p: ['Заявки, не ставшие бронированием, удаляются после обработки. Данные договоров аренды хранятся столько, сколько требуют законодательные и бухгалтерские обязательства.'] },
      { t: 'Ваши права', p: ['Вы можете в любой момент запросить доступ к своим данным, их исправление или удаление, написав на reservations@goodrent.md.'] },
    ],
  },
};
