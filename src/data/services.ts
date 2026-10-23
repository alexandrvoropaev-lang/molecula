export interface ServiceItem {
  title: string;
  hoverText?: string;
  href: string;
  image: string;
  direction: string | string[];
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
    hoverText: 'Микроигольчатый RF-лифтинг',
    href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/',
    image: '/images/services/04.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['smas', 'posle-operacii', 'podtyanut-lico', 'omolodit', 'dryanlost', 'meshki-glaza'],
    diseases: ['akne', 'rubcy', 'komedons'],
    // SEO-данные:
    description: 'Процедура для подтяжки кожи, повышения её эластичности и омоложения. Устраняет дряблость, морщины, рубцы постакне.',
    price: '16000',
    duration: 'PT60M',
    bodyLocation: 'Лицо, шея, декольте',
  },
  {
    title: 'Ультразвуковая чистка лица',
    href: '/uslugi/apparatnaya-cosmetologia/uz-chistka-liza/',
    image: '/images/services/01.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['ochistit', 'uvlazhnit', 'suzit-pory', 'osvezhit', 'omolodit'],
    diseases: ['acne'],
  },
  {
    title: 'Микротоковая терапия',
    href: '/uslugi/apparatnaya-cosmetologia/microtoki/',
    image: '/images/services/03.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'osvezhit', 'morshiny', 'morshiny-vokrug-glaz', 'snyatie-otechnosti'],
    diseases: ['acne','oval-liza'], 
  },
  {
    title: 'Аппаратный лимфодренаж',
    href: '/uslugi/apparatnaya-cosmetologia/limfodrenage/',
    image: '/images/services/05.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['podtyanut-kozhu', 'podtyanut-lico', 'podtyanut-podborodok', 'podtyanut-sheki', 'podtyanut-zhivot', 'podtyanut-yagodicy'],
  },
  {
    title: 'Фототерапия акне',
    href: '/uslugi/apparatnaya-cosmetologia/fototerapiya-akne/',
    image: '/images/services/06.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['ugrevaya-syp', 'ugrevaya-bolezn', 'osvezhit'],
  },
  {
    title: 'Инвазивный RF-лифтинг',
    href: '/uslugi/apparatnaya-cosmetologia/invazivnyj-rf-lifting/',
    image: '/images/services/07.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: ['smas', 'podtyanut-lico', 'podtyanut-vokrug-glaz', 'dryanlost', 'oval-lica'],
  },

  // ================= ИНЪЕКЦИОННАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Биоревитализация',
    href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/',
    image: '/images/services/02.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'morshiny', 'dryanlost', 'inekcii'],
     diseases: ['korrekzia-morscin', 'suhost-kogi', 'pyatna','nosogubnie-skladki'],
  },
  {
    title: 'Мезотерапия',
    href: '/uslugi/ineczionnaya-cosmetologia/mezoterapia/',
    image: '/images/services/08.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'inekcii'],
      diseases: ['korrekzia-morscin', 'suhost-kogi', 'komedons','pyatna','nosogubnie-skladki'],
  },
    {
    title: 'Биорепарация',
    href: '/uslugi/ineczionnaya-cosmetologia/bioreparazia/',
    image: '/images/services/10.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'inekcii'],
     diseases: ['suhost-kogi','pyatna','nosogubnie-skladki'],
  },
      {
    title: '3D-моделирование лица',
    href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/',
    image: '/images/services/14.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'inekcii'],
     diseases: ['korrekzia-morscin','oval-liza','nosogubnie-skladki'],
  },
      {
    title: 'Бланширование',
    href: '/uslugi/ineczionnaya-cosmetologia/blanshirovanie/',
    image: '/images/services/15.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'inekcii'],
  },
        {
    title: 'Интралипотерапия',
    hoverText: 'Липолитики для лица и тела',
    href: '/uslugi/ineczionnaya-cosmetologia/intralipoterapia/',
    image: '/images/services/16.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['uvlazhnit', 'omolodit', 'inekcii'],
       diseases: ['oval-liza'],
  },
  {
    title: 'Нитевой лифтинг',
    href: '/uslugi/nitevoi-lifting/',
    image: '/images/services/09.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['podtyanut-lico', 'podtyanut-podborodok', 'podtyanut-sheki', 'oval-lica'],
      diseases: ['korrekzia-morscin','oval-liza','nosogubnie-skladki'],
  },
  {
    title: 'Контурная пластика губ',
    href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/',
    image: '/images/services/11.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['inekcii', 'kollagen'],
      diseases: ['objem-gub'],
  },
  {
    title: 'Ботулинотерапия',
    hoverText: 'Коррекция морщин ботулотоксином',
    href: '/uslugi/ineczionnaya-cosmetologia/botox/',
    image: '/images/services/12.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['morshiny', 'morshiny-vokrug-glaz', 'inekcii'],
      diseases: ['korrekzia-morscin', 'komedons'],
  },
  {
    title: 'PRP-терапия',
    href: '/uslugi/ineczionnaya-cosmetologia/plazmoterapia/',
    image: '/images/services/13.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: ['omolodit', 'inekcii', 'kollagen'],
      diseases: ['komedons'],
  },
    {
    title: 'Лечение гипергидроза',
    href: '/uslugi/esteticheskaya-cosmetologia/hyperhydrosis/',
    image: '/images/services/17.jpg',
    direction: ['ineczionnaya-cosmetologia', 'esteticheskaya-cosmetologia'], // <-- Массив!
    problems: ['omolodit', 'inekcii', 'kollagen'],
  },

  // ================= ЛАЗЕРНАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Лазерная эпиляция',
    hoverText: 'Александритовый лазер',
    href: '/uslugi/lazernaya-cosmetologia/epilyacziya/',
    image: '/images/services/18.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['zazhivlenie', 'reabilitaciya'],
  },
  {
    title: 'Фотоомоложение',
    href: '/uslugi/lazernaya-cosmetologia/fotoomolozhenie/',
    image: '/images/services/19.jpg',
     direction: ['lazernaya-cosmetologia', 'apparatnaya-cosmetologia'],
    problems: ['ochistit', 'uvlazhnit', 'suzit-pory', 'osvezhit', 'lazernaya-shlifovka'],
  },
   {
    title: 'Фотоэпиляция',
    href: '/uslugi/lazernaya-cosmetologia/fotoepilyacziya/',
    image: '/images/services/24.jpg',
     direction: ['lazernaya-cosmetologia', 'apparatnaya-cosmetologia'],
    problems: ['ochistit', 'uvlazhnit', 'suzit-pory', 'osvezhit', 'lazernaya-shlifovka'],
  },
  {
    title: 'Карбоновый пилинг',
    href: '/uslugi/lazernaya-cosmetologia/karbonovyj-piling/',
    image: '/images/services/20.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['ochistit', 'suzit-pory', 'ugrevaya-syp', 'lazernaya-shlifovka'],
  },
  {
    title: 'Удаление татуировок',
    href: '/uslugi/lazernaya-cosmetologia/udalenie-tatuirovok/',
    image: '/images/services/21.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: [],
  },
  {
    title: 'Удаление мелких сосудов',
    hoverText: 'Удаление сосудистых звездочек',
    href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/',
    image: '/images/services/22.jpg',
    direction: ['lazernaya-cosmetologia', 'apparatnaya-cosmetologia'],
    problems: ['zazhivlenie', 'reabilitaciya', 'snyatie-otechnosti'],
  },
  {
    title: 'Удаление перманентного макиияжа',
    href: '/uslugi/lazernaya-cosmetologia/udalenie-permanentnogo-makiyazha/',
    image: '/images/services/23.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['lazernaya-shlifovka', 'rubcy', 'omolodit'],
  },

  // ================= ЭСТЕТИЧЕСКАЯ КОСМЕТОЛОГИЯ (Уходовые) =================
  {
    title: 'Косметологическая чистка лица',
    href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/',
    image: '/images/services/25.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['ochistit', 'suzit-pory', 'ugrevaya-syp'],
      diseases: ['komedons'],
  },
  {
    title: 'Химические пилинги',
    href: '/uslugi/esteticheskaya-cosmetologia/pilingi/',
    image: '/images/services/26.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['ochistit', 'omolodit', 'osvezhit', 'lazernaya-shlifovka'],
     diseases: ['korrekzia-morscin', 'komedons','pyatna'],
  },
    {
    title: 'Чистка лица COMODEX',
    href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/chistka-liza-comodex/',
    image: '/images/services/27.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['ochistit', 'omolodit', 'osvezhit', 'lazernaya-shlifovka'],
  },
  {
    title: 'Уходовые процедуры',
    hoverText: 'Профессиональные уходовые процедуры для лица и тела',
    href: '/uslugi/esteticheskaya-cosmetologia/uhod/',
    image: '/images/services/28.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['uvlazhnit', 'osvezhit', 'omolodit'],
    diseases: ['suhost-kogi', 'komedons'],
  },
  {
    title: 'Криотерапия',
     hoverText: 'Криотерапия жидким азотом',
    href: '/uslugi/esteticheskaya-cosmetologia/krioterapia/',
    image: '/images/services/29.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: ['osvezhit', 'suzit-pory'],
     diseases: ['komedons'],
  },
  {
    title: 'Комплексное лечение акне',
    href: '/uslugi/esteticheskaya-cosmetologia/ugrevaya-bolezn/',
    image: '/images/services/30.jpg',
    direction: ['dermatologiya', 'esteticheskaya-cosmetologia'],
    problems: ['ugrevaya-syp', 'ugrevaya-bolezn'],
  },

  // ================= ТРИХОЛОГИЯ =================
  {
    title: 'PRP-терапия для волос',
    href: 'javascript:void(0)',
    image: '/images/services/33.jpg',
    direction: 'trihologia',
    problems: ['alopeciya'],
  },
  {
    title: 'Мезотерапия головы',
     hoverText: 'Мезотерапия волосистой части головы',
    href: 'javascript:void(0)',
    image: '/images/services/34.jpg',
    direction: 'trihologia',
    problems: ['alopeciya'],
  },
    {
    title: 'Трихокопия',
    href: 'javascript:void(0)',
    image: '/images/services/32.jpg',
    direction: 'trihologia',
    problems: ['alopeciya'],
  },

    // ================= ДЕРМАТОЛОГИЯ =================

  {
    title: 'Дерматоскопия',
    href: 'javascript:void(0)',
    image: '/images/services/31.jpg',
    direction: 'dermatologiya',
    problems: ['ugrevaya-syp', 'ugrevaya-bolezn'],
  },

  // ================= КОРРЕКЦИЯ ФИГУРЫ =================
  {
    title: 'Антицеллюлитная инъекционная косметология',
    href: 'javascript:void(0)',
    image: '/images/services/35.jpg',
    direction: 'korrektsiya-figury',
    problems: ['podtyanut-zhivot', 'podtyanut-yagodicy'],
  },
  {
    title: 'Медицинский массаж',
    href: '/blog/massage/',
    image: '/images/services/36.jpg',
    direction: 'korrektsiya-figury',
    problems: ['podtyanut-zhivot', 'podtyanut-yagodicy'],
  },

    // ================= ЭПИЛЯЦИЯ =================
  {
    title: 'Лазерная эпиляция',
    href: '/uslugi/lazernaya-cosmetologia/epilyacziya/',
    image: '/images/services/card-1.jpg',
    direction: 'epilyaciya',
    problems: [],
  },
  {
    title: 'Фотоэпиляция',
    href: '/uslugi/lazernaya-cosmetologia/fotoepilyacziya/',
    image: '/images/services/card-2.jpg',
    direction: 'epilyaciya',
    problems: [],
  },
  {
    title: 'Электроэпиляция',
    href: '/uslugi/lazernaya-cosmetologia/electroepilyaciya/',
    image: '/images/services/card-3.jpg',
    direction: 'epilyaciya',
    problems: [],
  },
  {
    title: 'Восковая депиляция',
    href: '/uslugi/lazernaya-cosmetologia/wax/',
    image: '/images/services/card-4.jpg',
    direction: 'epilyaciya',
    problems: [],
  },

  // ================= МУЖСКАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Чистка лица для мужчин',
    href: '/uslugi/cosmetologia-for-man/chistka/',
    image: '/images/services/card-1.jpg',
    direction: 'cosmetologia-for-man',
    problems: [],
  },
  {
    title: 'Уходовые процедуры',
    href: '/uslugi/cosmetologia-for-man/uhod/',
    image: '/images/services/card-2.jpg',
    direction: 'cosmetologia-for-man',
    problems: [],
  },
  {
    title: 'Лазерная эпиляция',
    href: '/uslugi/cosmetologia-for-man/epilyaciya/',
    image: '/images/services/card-3.jpg',
    direction: 'cosmetologia-for-man',
    problems: [],
  },
  {
    title: 'Борьба с выпадением волос',
    href: '/uslugi/cosmetologia-for-man/hair/',
    image: '/images/services/card-4.jpg',
    direction: 'cosmetologia-for-man',
    problems: [],
  },
];

// Хелпер: получить услуги по направлению (с поддержкой массивов)
export const getServicesByDirection = (slug: string): ServiceItem[] =>
  allServices.filter((s) => {
    if (Array.isArray(s.direction)) {
      return s.direction.includes(slug);
    }
    return s.direction === slug;
  });