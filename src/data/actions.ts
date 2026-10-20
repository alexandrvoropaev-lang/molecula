export interface Action {
  title: string;
  date: string;
  text: string;
  image: string;
  href: string;
  /** Показывать ли на главной */
  featured?: boolean;
}

export const allActions: Action[] = [
  {
    title: 'ХИТ! Эндосфера - 1 процедура в подарок*!',
    date: 'Только до 31 октября!',
    text: 'Скульптурирование тела: -8 см и -6 кг за курс! *Процедура в подарок при покупке курса из 5 процедур.',
    image: '/images/actions/action-1.jpg',
    href: '/actions/quanta/',
    featured: true,
  },
  {
    title: 'Regenera - СКИДКА 10%',
    date: 'Только до 31 октября!',
    text: 'Первый и единственный в мире 100% способ восстановления собственных волос без операции!',
    image: '/images/actions/action-2.jpg',
    href: '/actions/regenera/',
    featured: true,
  },
  {
    title: 'Консультация трихолога с диагностикой TrichoScience - 2500 руб.',
    date: 'Только до 31 октября!',
    text: 'При проведении любой процедуры в день консультации - консультация БЕСПЛАТНО!',
    image: '/images/actions/action-3.jpg',
    href: '/actions/tricholog/',
    featured: true,
  },
  {
    title: 'Онлайн консультация врача-косметолога бесплатно!',
    date: 'Только до 31 октября!',
    text: 'Ответы на вопросы, оценка результатов.',
    image: '/images/actions/action-4.jpg',
    href: '/actions/online/',
    featured: true,
  },
  // ============ ДОПОЛНИТЕЛЬНЫЕ АКЦИИ (только на странице /actions/) ============
  {
    title: 'Комплексная чистка лица со скидкой 20%',
    date: 'Только до 15 ноября!',
    text: 'Полный уход: ультразвуковая чистка + маска + массаж. Идеально для подготовки к праздникам.',
    image: '/images/actions/action-5.jpg',
    href: '/actions/cleaning/',
  },
  {
    title: 'Первый сеанс лазерной эпиляции зоны бикини — 1500 ₽',
    date: 'Только до 30 ноября!',
    text: 'Познакомьтесь с александритовым лазером по специальной цене.',
    image: '/images/actions/action-6.jpg',
    href: '/actions/laser-bikini/',
  },
];

export const homeActions = allActions.filter((a) => a.featured);