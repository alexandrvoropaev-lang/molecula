export interface FooterLink {
  title: string;
  href: string;
  badge?: string;
}

export interface FooterColumn {
  title: string;
  href: string;
  badge?: string;
  items: FooterLink[];
  extra?: FooterLink[];
}

export const footerColumns: FooterColumn[] = [
  {
    title: 'Инъекционные методики',
    href: '/uslugi/ineczionnaya-cosmetologia/',
    items: [
      { title: 'Контурная пластика лица', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' },
      { title: 'Контурная пластика губ', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/' },
      { title: 'Биоревитализация', href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/' },
      { title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' },
      { title: 'Мезотерапия', href: '/uslugi/ineczionnaya-cosmetologia/mezoterapia/' },
    ],
  },
  {
    title: 'Лазерная косметология',
    href: '/uslugi/lazernaya-cosmetologia/',
    items: [
      { title: 'Фотоомоложение', href: '/uslugi/lazernaya-cosmetologia/fotoomolozhenie/' },
      { title: 'Лазерная эпиляция', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' },
      { title: 'Карбоновый пилинг', href: '/uslugi/lazernaya-cosmetologia/karbonovyj-piling/' },
      { title: 'Удаление татуировок', href: '/uslugi/lazernaya-cosmetologia/udalenie-tatuirovok/' },
      { title: 'Удаление сосудистых звездочек', href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/' },
    ],
  },
  {
    title: 'Эстетическая медицина',
    href: '/uslugi/esteticheskaya-cosmetologia/',
    items: [
      { title: 'Чистка лица', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/' },
      { title: 'Химические пилинги', href: '/uslugi/esteticheskaya-cosmetologia/pilingi/' },
      { title: 'Криотерапия', href: '/uslugi/esteticheskaya-cosmetologia/krioterapia/' },
      { title: 'Лечение гипергидроза', href: '/uslugi/esteticheskaya-cosmetologia/hyperhydrosis/' },
      { title: 'Профессиональные уходы', href: '/uslugi/esteticheskaya-cosmetologia/uhod/' },
    ],
  },
  {
    title: 'Трихология',
    href: '/uslugi/trihologia/',
    // badge: 'блог',
    items: [], // Пустой массив, так как у Трихологии пункты идут в extra
    extra: [
      { title: 'Дерматология', href: '/uslugi/dermatologiya/',  },
      { title: 'Массаж', href: '/blog/massage/', badge: 'блог' },
      { title: 'Косметология для мужчин', href: '/uslugi/cosmetologia-for-man/' },
      { title: 'Решение проблем', href: '/problemy/' },
      { title: 'Подобрать процедуры', href: '/podbor/' },
    ],
  },
];

export const footerServices: FooterLink[] = [
  { title: 'Инъекционные методики', href: '/uslugi/ineczionnaya-cosmetologia/' },
  { title: 'Аппаратные методики', href: '/uslugi/apparatnaya-cosmetologia/' },
  { title: 'Лазерная косметология', href: '/uslugi/lazernaya-cosmetologia/' },
  { title: 'Эстетическая косметология', href: '/uslugi/esteticheskaya-cosmetologia/' },
  { title: 'Нитевой лифтинг', href: '/uslugi/ineczionnaya-cosmetologia/nitevoj-lifting/' },
];