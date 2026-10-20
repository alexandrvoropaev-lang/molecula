export interface Direction {
  title: string;
  slug: string;
  description: string;
  image: string;
  moreCount: number;
  services: { title: string; href: string }[];
}

export const directionsList: Direction[] = [
  {
    title: 'Аппаратная косметология',
    slug: 'apparatnaya-cosmetologia',
    description: 'Подчеркивание естественной красоты и устранение видимых дефектов кожи',
    image: '/images/uslugi/bg-apparatnaya.jpg',
    moreCount: 9,
    services: [
      { title: 'Микроигольчатый RF-лифтинг', href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/' },
      { title: 'Микротоковая терапия', href: '/uslugi/apparatnaya-cosmetologia/microtoki/' },
      { title: 'УЗ-чистка лица', href: '/uslugi/apparatnaya-cosmetologia/uz-chistka-liza/' },
      { title: 'Фототерапия акне', href: '/uslugi/apparatnaya-cosmetologia/fototerapiya-akne/' },
    ],
  },
  {
    title: 'Уходовые процедуры',
    slug: 'esteticheskaya-cosmetologia',
    description: 'Оценка состояния кожи специалистами и назначение индивидуальной программы ухода',
    image: '/images/uslugi/bg-esteticheskaya.jpg',
    moreCount: 9,
    services: [
      { title: 'Фотодинамическая терапия HELO4 PRO LED', href: '/uslugi/esteticheskaya-cosmetologia/helo4/' },
      { title: 'NEW: лифтинг уходы с NAD+', href: '/uslugi/esteticheskaya-cosmetologia/nad/' },
      { title: 'Гидропилинг на аппарате ProFacial', href: '/uslugi/esteticheskaya-cosmetologia/profacial/' },
      { title: 'Профессиональная чистка лица', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/' },
    ],
  },
  {
    title: 'Инъекционные методики',
    slug: 'ineczionnaya-cosmetologia',
    description: 'Омолаживайте кожу изнутри под руководством опытных косметологов.',
    image: '/images/uslugi/bg-inekcionnaya.jpg',
    moreCount: 6,
    services: [
      { title: 'Коллагенотерапия', href: '/uslugi/ineczionnaya-cosmetologia/collagen/' },
      { title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' },
      { title: 'Контурная пластика филлерами (гиалуроновая кислота)', href: '/uslugi/ineczionnaya-cosmetologia/filler/' },
      { title: 'Биоревитализация', href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/' },
    ],
  },
  {
    title: 'Лазерные методики',
    slug: 'lazernaya-cosmetologia',
    description: 'Красивая, бархатистая, гладкая кожа – мечта любой женщины вне зависимости от возраста',
    image: '/images/uslugi/bg-laser.jpg',
    moreCount: 2,
    services: [
      { title: 'Лазерное омоложение Picosurе', href: '/uslugi/lazernaya-cosmetologia/picosure/' },
      { title: 'Лазерное омоложение Fotona 4D', href: '/uslugi/lazernaya-cosmetologia/fotona/' },
      { title: 'Лазерная шлифовка AcuPulse', href: '/uslugi/lazernaya-cosmetologia/acupulse/' },
      { title: 'Лазерная эпиляция Cynosure Apogee+', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' },
    ],
  },
  {
    title: 'Коррекция фигуры',
    slug: 'korrektsiya-figury',
    description: 'Избавиться от жировых ловушек, подтянуть кожу и прокачать мышцы',
    image: '/images/uslugi/bg-figura.jpg',
    moreCount: 6,
    services: [
      { title: 'VIP LINE - для коррекции фигуры', href: '/uslugi/korrektsiya-figury/vipline/' },
      { title: 'Аппаратный массаж ICOON', href: '/uslugi/korrektsiya-figury/icoon/' },
      { title: 'BTL EMSCULPT NEO', href: '/uslugi/korrektsiya-figury/emsculpt/' },
      { title: 'SPA-уходы для лица и тела THALION', href: '/uslugi/korrektsiya-figury/thalion/' },
    ],
  },
  {
    title: 'Трихология',
    slug: 'trihologia',
    description: 'Современные методы диагностики и лечения для сохранения здоровья и красоты волос.',
    image: '/images/uslugi/bg-trichology.jpg',
    moreCount: 5,
    services: [
      { title: 'Мезотерапия волосистой части головы', href: '/uslugi/trihologia/mezoterapia/' },
      { title: 'Трихоскопия', href: '/uslugi/trihologia/trihoskopiya/' },
      { title: 'PRP-терапия для волос', href: '/uslugi/trihologia/prp/' },
      { title: 'Лазерная терапия волос', href: '/uslugi/trihologia/lazer/' },
    ],
  },
  {
    title: 'Дерматология',
    slug: 'dermatologiya',
    description: 'Профессиональная помощь в решении проблем кожи от опытных дерматологов.',
    image: '/images/uslugi/bg-dermatology.jpg',
    moreCount: 8,
    services: [
      { title: 'Лечение акне (угревой болезни)', href: '/uslugi/dermatologiya/akne/' },
      { title: 'Дерматоскопия', href: '/uslugi/dermatologiya/dermatoskopiya/' },
      { title: 'Удаление доброкачественных образований', href: '/uslugi/dermatologiya/udalenie/' },
      { title: 'Лечение гипергидроза', href: '/uslugi/dermatologiya/gipergidroz/' },
    ],
  },
];