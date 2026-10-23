export interface SitemapLink {
  title: string;
  href: string;
  children?: SitemapLink[];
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
      { title: 'О клинике', href: '/about/' },
      { title: 'Услуги', href: '/uslugi/' },
      { title: 'Цены', href: '/price/' },
      { title: 'Акции', href: '/actions/' },
      { title: 'Оборудование', href: '/oborudovanie/' },
      { title: 'Препараты', href: '/preparaty/' },
      { title: 'Подбор услуг', href: '/podbor/' },
      { title: 'До и после', href: '/do-posle/' },
      { title: 'Отзывы', href: '/reviews/' },
      { title: 'Документы', href: '/license/' },
      { title: 'Вакансии', href: '/vacance/' },
      { title: 'Контакты', href: '/contacts/' },
    ],
  },
  {
    title: 'Специалисты',
    links: [
      {
        title: 'Все специалисты',
        href: '/doctors/',
        children: [
          { title: 'Сумина Д. С.', href: '/doctors/sumina/' },
          { title: 'Пантюхова В. Е.', href: '/doctors/pantuhova/' },
          { title: 'Пушилина (добавь инициалы)', href: '/doctors/pushilina/' },
          { title: 'Кузнецова Н. В.', href: '/doctors/kuznezova/' },
          { title: 'Каёнчик А. П.', href: '/doctors/caenchik/' },
          { title: 'Смецкой Р. Ю.', href: '/doctors/smezkoy/' },
        ]
      },
    ],
  },
  {
    title: 'Направления и услуги',
    links: [
      { 
        title: 'Аппаратная косметология', 
        href: '/uslugi/apparatnaya-cosmetologia/',
        children: [
          { title: 'УЗ-чистка лица', href: '/uslugi/apparatnaya-cosmetologia/uz-chistka-liza/' },
          { title: 'Аппаратный лимфодренаж', href: '/uslugi/apparatnaya-cosmetologia/limfodrenage/' },
          { title: 'Микротоковая терапия', href: '/uslugi/apparatnaya-cosmetologia/microtoki/' },
          { title: 'Микроигольчатый RF-лифтинг', href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/' },
        ]
      },
      { 
        title: 'Инъекционная косметология', 
        href: '/uslugi/ineczionnaya-cosmetologia/',
        children: [
          { title: 'Интралипотерапия', href: '/uslugi/ineczionnaya-cosmetologia/intralipoterapia/' },
          { title: 'Биоревитализация', href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/' },
          { title: 'Мезотерапия', href: '/uslugi/ineczionnaya-cosmetologia/mezoterapia/' },
          { title: 'Биорепарация', href: '/uslugi/ineczionnaya-cosmetologia/bioreparazia/' },
          { title: 'Контурная пластика лица', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' },
          { title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' },
          { title: 'Контурная пластика губ', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/' },
          { title: 'Бланширование', href: '/uslugi/ineczionnaya-cosmetologia/blanshirovanie/' },
          { title: 'Плазмотерапия', href: '/uslugi/ineczionnaya-cosmetologia/plazmoterapia/' },
        ]
      },
      { 
        title: 'Нитевой лифтинг', 
        href: '/uslugi/nitevoi-lifting/',

      },
      { 
        title: 'Лазерная косметология', 
        href: '/uslugi/lazernaya-cosmetologia/',
        children: [
          { title: 'Лазерная эпиляция', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' },
          { title: 'Фотоэпиляция', href: '/uslugi/lazernaya-cosmetologia/fotoepilyacziya/' },
          { title: 'Карбоновый пилинг', href: '/uslugi/lazernaya-cosmetologia/karbonovyj-piling/' },
          { title: 'Фотоомоложение', href: '/uslugi/lazernaya-cosmetologia/fotoomolozhenie/' },
          { title: 'Удаление татуировок', href: '/uslugi/lazernaya-cosmetologia/udalenie-tatuirovok/' },
          { title: 'Удаление перманентного макияжа', href: '/uslugi/lazernaya-cosmetologia/udalenie-permanentnogo-makiyazha-lazerom/' },
          { title: 'Удаление сосудистых звездочек', href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/' },
        ]
      },
      { 
        title: 'Эстетическая косметология', 
        href: '/uslugi/esteticheskaya-cosmetologia/',
        children: [
          { title: 'Лечение гипергидроза', href: '/uslugi/esteticheskaya-cosmetologia/hyperhydrosis/' },
          { 
            title: 'Чистка лица', 
            href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/',
            children: [
              { title: 'Чистка Comodex', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/chistka-liza-comodex/' },
              { title: 'Чистка Balance Line', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/balance-line/' },
            ]
          },
          { title: 'Химические пилинги', href: '/uslugi/esteticheskaya-cosmetologia/pilingi/' },
          { title: 'Уходовые процедуры', href: '/uslugi/esteticheskaya-cosmetologia/uhod/' },
          { title: 'Криотерапия', href: '/uslugi/esteticheskaya-cosmetologia/krioterapia/' },
          { title: 'Лечение акне', href: '/uslugi/esteticheskaya-cosmetologia/ugrevaya-bolezn/' },
        ]
      },
      { title: 'Трихология', href: '/uslugi/trihologia/' },
      { title: 'Дерматология', href: '/uslugi/dermatologiya/' },
      { title: 'Коррекция фигуры', href: '/uslugi/korrektsiya-figury/' },
      { title: 'Косметология для мужчин', href: '/uslugi/cosmetologia-for-man/' },
    ],
  },
  {
    title: 'Решение проблем',
    links: [
      {
        title: 'Все проблемы',
        href: '/problemy/',
        children: [
          { title: 'Коррекция морщин', href: '/problemy/korrekzia-morscin/' },
          { title: 'Комедоны', href: '/problemy/komedons/' },
          { title: 'Пигментные пятна', href: '/problemy/pyatna/' },
          { title: 'Увеличение объема губ', href: '/problemy/objem-gub/' },
          { title: 'Овал лица', href: '/problemy/oval-liza/' },
          { title: 'Сухость кожи', href: '/problemy/suhost-kogi/' },
          { title: 'Носогубные складки', href: '/problemy/nosogubnie-skladki/' },
        ]
      },
    ],
  },
  {
    title: 'Блог и статьи',
    links: [
      {
        title: 'Все статьи',
        href: '/blog/',
        children: [
          { title: 'Трихология', href: '/blog/trihologia/' },
          { title: 'Парафинотерапия', href: '/blog/parafinoterapiya/' },
          { title: 'Пигментные пятна', href: '/blog/pyatna/' },
          { title: 'Коррекция носа', href: '/blog/korrekciya-nosa/' },
          { title: 'Массаж лица и тела', href: '/blog/massazh-lica-i-tela/' },
          { title: 'Носогубные складки', href: '/blog/nosogubnie-skladki/' },
          { title: 'Дерматология', href: '/blog/dermatologiya/' },
          { title: 'Массаж', href: '/blog/massazh/' },
        ]
      },
    ],
  },
];