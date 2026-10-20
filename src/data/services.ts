export interface ServiceItem {
  title: string;
  hoverText?: string;
  href: string;
  image: string;
  direction: string;
  problems: string[];
  diseases?: string[];
  // Новые поля для SEO:
  description?: string;
  price?: string;
  duration?: string;
  bodyLocation?: string;
}

export const allServices: ServiceItem[] = [
  // ================= АППАРАТНАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Микроигольчатый RF-лифтинг',
    hoverText: 'Игольчатый RF-лифтинг для омоложения и коррекции рубцов',
    href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/',
    image: '/images/directions/card-1.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['smas', 'posle-operacii', 'podtyanut-lico', 'omolodit', 'dryanlost', 'meshki-glaza'],
    diseases: ['akne', 'rubcy'],
    // SEO-данные:
    description: 'Процедура для подтяжки кожи, повышения её эластичности и омоложения. Устраняет дряблость, морщины, рубцы постакне.',
    price: '16000',
    duration: 'PT60M',
    bodyLocation: 'Лицо, шея, декольте',
  },
  {
    title: 'Ультразвуковая чистка лица',
    href: '/uslugi/apparatnaya-cosmetologia/uz-chistka-liza/',
    image: '/images/directions/card-2.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['ochistit', 'uvlazhnit', 'suzit-pory', 'osvezhit', 'omolodit'],
    diseases: ['acne', 'suhost-kogi'],
  },
  {
    title: 'Микротоковая терапия',
    href: '/uslugi/apparatnaya-cosmetologia/microtoki/',
    image: '/images/directions/card-3.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'osvezhit', 'morshiny', 'morshiny-vokrug-glaz', 'snyatie-otechnosti'],
    diseases: ['acne'],
  },
  {
    title: 'Аппаратный лимфодренаж',
    href: '/uslugi/apparatnaya-cosmetologia/limfodrenage/',
    image: '/images/directions/card-4.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['podtyanut-kozhu', 'podtyanut-lico', 'podtyanut-podborodok', 'podtyanut-sheki', 'podtyanut-zhivot', 'podtyanut-yagodicy'],
  },
  {
    title: 'Фототерапия акне',
    href: '/uslugi/apparatnaya-cosmetologia/fototerapiya-akne/',
    image: '/images/directions/card-5.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['ugrevaya-syp', 'ugrevaya-bolezn', 'osvezhit'],
  },
  {
    title: 'Инвазивный RF-лифтинг',
    href: '/uslugi/apparatnaya-cosmetologia/invazivnyj-rf-lifting/',
    image: '/images/directions/card-6.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['smas', 'podtyanut-lico', 'podtyanut-vokrug-glaz', 'dryanlost', 'oval-lica'],
  },

  // ================= ИНЪЕКЦИОННАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Биоревитализация',
    href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/',
    image: '/images/directions/card-1.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'morshiny', 'dryanlost', 'inekcii'],
  },
  {
    title: 'Мезотерапия',
    href: '/uslugi/ineczionnaya-cosmetologia/mezoterapia/',
    image: '/images/directions/card-2.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'inekcii'],
  },
  {
    title: 'Нитевой лифтинг',
    href: '/uslugi/ineczionnaya-cosmetologia/nitevoj-lifting/',
    image: '/images/directions/card-3.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['podtyanut-lico', 'podtyanut-podborodok', 'podtyanut-sheki', 'oval-lica'],
  },
  {
    title: 'Контурная пластика губ',
    href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/',
    image: '/images/directions/card-4.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['inekcii', 'kollagen'],
  },
  {
    title: 'Коррекция морщин',
    href: '/uslugi/ineczionnaya-cosmetologia/botox/',
    image: '/images/directions/card-5.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['morshiny', 'morshiny-vokrug-glaz', 'inekcii'],
  },
  {
    title: 'PRP-терапия',
    href: '/uslugi/ineczionnaya-cosmetologia/plazmoterapia/',
    image: '/images/directions/card-6.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['omolodit', 'inekcii', 'kollagen'],
  },

  // ================= ЛАЗЕРНАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Лазерная эпиляция',
    href: '/uslugi/lazernaya-cosmetologia/epilyacziya/',
    image: '/images/directions/card-1.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['zazhivlenie', 'reabilitaciya'],
  },
  {
    title: 'Фотоомоложение',
    href: '/uslugi/lazernaya-cosmetologia/fotoomolozhenie/',
    image: '/images/directions/card-2.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['ochistit', 'uvlazhnit', 'suzit-pory', 'osvezhit', 'lazernaya-shlifovka'],
  },
  {
    title: 'Карбоновый пилинг',
    href: '/uslugi/lazernaya-cosmetologia/karbonovyj-piling/',
    image: '/images/directions/card-3.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['ochistit', 'suzit-pory', 'ugrevaya-syp', 'lazernaya-shlifovka'],
  },
  {
    title: 'Удаление татуировок',
    href: '/uslugi/lazernaya-cosmetologia/udalenie-tatuirovok/',
    image: '/images/directions/card-4.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: [],
  },
  {
    title: 'Удаление сосудов',
    href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/',
    image: '/images/directions/card-5.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['zazhivlenie', 'reabilitaciya', 'snyatie-otechnosti'],
  },
  {
    title: 'Лазерная шлифовка',
    href: '/uslugi/lazernaya-cosmetologia/lazernaya-shlifovka/',
    image: '/images/directions/card-6.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['lazernaya-shlifovka', 'rubcy', 'omolodit'],
  },

  // ================= ЭСТЕТИЧЕСКАЯ КОСМЕТОЛОГИЯ (Уходовые) =================
  {
    title: 'Косметологическая чистка лица',
    href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/',
    image: '/images/directions/card-1.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['ochistit', 'suzit-pory', 'ugrevaya-syp'],
  },
  {
    title: 'Химические пилинги',
    href: '/uslugi/esteticheskaya-cosmetologia/pilingi/',
    image: '/images/directions/card-2.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['ochistit', 'omolodit', 'osvezhit', 'lazernaya-shlifovka'],
  },
  {
    title: 'Уходовые процедуры',
    href: '/uslugi/esteticheskaya-cosmetologia/uhod/',
    image: '/images/directions/card-3.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['uvlazhnit', 'osvezhit', 'omolodit'],
  },
  {
    title: 'Криотерапия',
    href: '/uslugi/esteticheskaya-cosmetologia/krioterapia/',
    image: '/images/directions/card-4.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['osvezhit', 'suzit-pory'],
  },
  {
    title: 'Лечение акне',
    href: '/uslugi/esteticheskaya-cosmetologia/ugrevaya-bolezn/',
    image: '/images/directions/card-5.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['ugrevaya-syp', 'ugrevaya-bolezn'],
  },

  // ================= ТРИХОЛОГИЯ =================
  {
    title: 'PRP-терапия для волос',
    href: '/uslugi/trihologia/prp/',
    image: '/images/directions/card-1.jpg',
    direction: 'trihologia',
    problems: ['alopeciya'],
  },
  {
    title: 'Мезотерапия головы',
    href: '/uslugi/trihologia/mezoterapia/',
    image: '/images/directions/card-2.jpg',
    direction: 'trihologia',
    problems: ['alopeciya'],
  },

  // ================= КОРРЕКЦИЯ ФИГУРЫ =================
  {
    title: 'Аппаратный массаж',
    href: '/uslugi/korrektsiya-figury/apparatnyj-massazh/',
    image: '/images/directions/card-1.jpg',
    direction: 'korrektsiya-figury',
    problems: ['podtyanut-zhivot', 'podtyanut-yagodicy'],
  },
  {
    title: 'BTL EMSCULPT NEO',
    href: '/uslugi/korrektsiya-figury/emsculpt/',
    image: '/images/directions/card-2.jpg',
    direction: 'korrektsiya-figury',
    problems: ['podtyanut-zhivot', 'podtyanut-yagodicy'],
  },

    // ================= ЭПИЛЯЦИЯ =================
  {
    title: 'Лазерная эпиляция',
    href: '/uslugi/lazernaya-cosmetologia/epilyacziya/',
    image: '/images/directions/card-1.jpg',
    direction: 'epilyaciya',
    problems: [],
  },
  {
    title: 'Фотоэпиляция',
    href: '/uslugi/lazernaya-cosmetologia/fotoepilyacziya/',
    image: '/images/directions/card-2.jpg',
    direction: 'epilyaciya',
    problems: [],
  },
  {
    title: 'Электроэпиляция',
    href: '/uslugi/lazernaya-cosmetologia/electroepilyaciya/',
    image: '/images/directions/card-3.jpg',
    direction: 'epilyaciya',
    problems: [],
  },
  {
    title: 'Восковая депиляция',
    href: '/uslugi/lazernaya-cosmetologia/wax/',
    image: '/images/directions/card-4.jpg',
    direction: 'epilyaciya',
    problems: [],
  },

  // ================= МУЖСКАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Чистка лица для мужчин',
    href: '/uslugi/cosmetologia-for-man/chistka/',
    image: '/images/directions/card-1.jpg',
    direction: 'cosmetologia-for-man',
    problems: [],
  },
  {
    title: 'Уходовые процедуры',
    href: '/uslugi/cosmetologia-for-man/uhod/',
    image: '/images/directions/card-2.jpg',
    direction: 'cosmetologia-for-man',
    problems: [],
  },
  {
    title: 'Лазерная эпиляция',
    href: '/uslugi/cosmetologia-for-man/epilyaciya/',
    image: '/images/directions/card-3.jpg',
    direction: 'cosmetologia-for-man',
    problems: [],
  },
  {
    title: 'Борьба с выпадением волос',
    href: '/uslugi/cosmetologia-for-man/hair/',
    image: '/images/directions/card-4.jpg',
    direction: 'cosmetologia-for-man',
    problems: [],
  },
];

// Хелпер: получить услуги по направлению
export const getServicesByDirection = (slug: string): ServiceItem[] =>
  allServices.filter((s) => s.direction === slug);