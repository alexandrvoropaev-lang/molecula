export interface SitemapLink {
  title: string;
  href: string;
  children?: SitemapLink[]; // Новое поле для подпунктов
}

export interface SitemapSection {
  title: string;
  links: SitemapLink[];
}

export const sitemapSections: SitemapSection[] = [
  {
    title: 'Основные страницы',
    links: [
      { title: 'Главная', href: '/' },
      { title: 'Услуги', href: '/uslugi/' },
      { title: 'Цены', href: '/price/' },
      { title: 'Акции', href: '/actions/' },
      { title: 'Оборудование', href: '/oborudovanie/' },
      { title: 'Препараты', href: '/preparaty/' },
      { title: 'Подбор услуг', href: '/podbor/' },
      { title: 'Решение проблем', href: '/problemy/' },
      { title: 'До и после', href: '/do-posle/' },
    ],
  },
  {
    title: 'Специалисты',
    links: [
      { title: 'Все специалисты', href: '/doctors/' },
      { title: 'Сумина Д. С.', href: '/doctors/sumina/' },
      { title: 'Пантюхова В. Е.', href: '/doctors/pantuhova/' },
      { title: 'Каёнчик А. П.', href: '/doctors/caenchik/' },
      { title: 'Смецкой Р. Ю.', href: '/doctors/smezkoy/' },
      { title: 'Кузнецова Н. В.', href: '/doctors/kuznezova/' },
    ],
  },
  {
    title: 'Направления',
    links: [
      { title: 'Аппаратная косметология', href: '/uslugi/apparatnaya-cosmetologia/' ,
        children: [ { title: 'Микроигольчатый RF-лифтинг', href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/' } ] },
      { title: 'Инъекционная косметология', href: '/uslugi/ineczionnaya-cosmetologia/' },
      { title: 'Лазерная косметология', href: '/uslugi/lazernaya-cosmetologia/' },
      { title: 'Эстетическая косметология', href: '/uslugi/esteticheskaya-cosmetologia/' },
      { title: 'Трихология', href: '/uslugi/trihologia/' },
      { title: 'Дерматология', href: '/uslugi/dermatologiya/' },
      { title: 'Коррекция фигуры', href: '/uslugi/korrektsiya-figury/' },
    ],
  },
  {
    title: 'Блог и информация',
    links: [
      { title: 'Блог', href: '/blog/' },
      { title: 'Вакансии', href: '/vacance/' },
      { title: 'Документы', href: '/license/' },
      { title: 'Контакты', href: '/contacts/' },
    ],
  },
];