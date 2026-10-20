export interface ProblemService {
  title: string;
  href: string;
}

export interface ProblemCard {
  slug: string;
  title: string;
  description: string;
  category: 'face' | 'body' | 'hair';
  image: string;
  services: ProblemService[];
}

export const tabs = [
  { id: 'all', label: 'Все проблемы' },
  { id: 'face', label: 'Лицо' },
  { id: 'body', label: 'Тело' },
  { id: 'hair', label: 'Волосы' },
];

export const problemCards: ProblemCard[] = [
  {
    slug: 'korrekzia-morscin',
    title: 'Коррекция морщин',
    description: 'Разглаживание мимических и возрастных морщин, возвращение коже упругости.',
    category: 'face',
    image: '/images/directions/card-1.jpg',
    services: [
      { title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' },
      { title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' },
      { title: 'Микроигольчатый RF-лифтинг', href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/' },
      { title: 'Биоревитализация', href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/' },
      { title: 'Нитевой лифтинг', href: '/uslugi/ineczionnaya-cosmetologia/nitevoj-lifting/' },
    ],
  },
  {
    slug: 'komedons',
    title: 'Комедоны',
    description: 'Глубокое очищение пор, устранение черных точек и профилактика воспалений.',
    category: 'face',
    image: '/images/directions/card-2.jpg',
    services: [
      { title: 'Ультразвуковая чистка лица', href: '/uslugi/apparatnaya-cosmetologia/uz-chistka-liza/' },
      { title: 'Химические пилинги', href: '/uslugi/esteticheskaya-cosmetologia/pilingi/' },
      { title: 'Карбоновый пилинг', href: '/uslugi/lazernaya-cosmetologia/karbonovyj-piling/' },
      { title: 'Фототерапия акне', href: '/uslugi/apparatnaya-cosmetologia/fototerapiya-akne/' },
    ],
  },
  {
    slug: 'pyatna',
    title: 'Пятна',
    description: 'Осветление пигментных пятен, выравнивание тона кожи.',
    category: 'face',
    image: '/images/directions/card-3.jpg',
    services: [
      { title: 'Фотоомоложение', href: '/uslugi/lazernaya-cosmetologia/fotoomolozhenie/' },
      { title: 'Лазерная шлифовка', href: '/uslugi/lazernaya-cosmetologia/lazernaya-shlifovka/' },
      { title: 'Химические пилинги', href: '/uslugi/esteticheskaya-cosmetologia/pilingi/' },
      { title: 'Карбоновый пилинг', href: '/uslugi/lazernaya-cosmetologia/karbonovyj-piling/' },
    ],
  },
  {
    slug: 'objem-gub',
    title: 'Объём губ',
    description: 'Увеличение объема, коррекция формы и контура губ.',
    category: 'face',
    image: '/images/directions/card-4.jpg',
    services: [
      { title: 'Контурная пластика губ', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/' },
      { title: 'Биоревитализация', href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/' },
      { title: 'Мезотерапия', href: '/uslugi/ineczionnaya-cosmetologia/mezoterapia/' },
    ],
  },
  {
    slug: 'oval-liza',
    title: 'Овал лица',
    description: 'Подтяжка овала лица, борьба с гравитационным птозом.',
    category: 'body',
    image: '/images/directions/card-5.jpg',
    services: [
      { title: 'Нитевой лифтинг', href: '/uslugi/ineczionnaya-cosmetologia/nitevoj-lifting/' },
      { title: 'Микроигольчатый RF-лифтинг', href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/' },
      { title: 'Инвазивный RF-лифтинг', href: '/uslugi/apparatnaya-cosmetologia/invazivnyj-rf-lifting/' },
      { title: 'Аппаратный лимфодренаж', href: '/uslugi/apparatnaya-cosmetologia/limfodrenage/' },
    ],
  },
  {
    slug: 'suhost-kogi',
    title: 'Сухость кожи',
    description: 'Интенсивное увлажнение, восстановление защитного барьера кожи.',
    category: 'body',
    image: '/images/directions/card-6.jpg',
    services: [
      { title: 'Биоревитализация', href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/' },
      { title: 'Уходовые процедуры', href: '/uslugi/esteticheskaya-cosmetologia/uhod/' },
      { title: 'Мезотерапия', href: '/uslugi/ineczionnaya-cosmetologia/mezoterapia/' },
      { title: 'PRP-терапия', href: '/uslugi/ineczionnaya-cosmetologia/plazmoterapia/' },
    ],
  },
  {
    slug: 'nosogubnie-skladki',
    title: 'Носогубные складки',
    description: 'Разглаживание глубоких складок, восполнение объема.',
    category: 'hair',
    image: '/images/directions/card-1.jpg',
    services: [
      { title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' },
      { title: 'Микроигольчатый RF-лифтинг', href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/' },
      { title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' },
      { title: 'Биоревитализация', href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/' },
    ],
  },
];