export interface Action {
  slug: string;
  title: string;
  h1Title: string;
  seoTitle: string;
  date?: string;
  
  // Новые поля для текстов:
  sliderText?: string;  // Для карточки в слайдере на главной
  gridText?: string;    // Для карточки в сетке на /actions/
  pageTitle?: string;
  pageText?: string;    // Для самой страницы акции (может содержать HTML)
  formService?: string;
  detailLink?: string;
  detailLinkText?: string;
  image: string;
  video?: string;
  videoPoster?: string;
  href: string;
  featured?: boolean;
  badgeText?: string;
  isPublished?: boolean;
}

export const allActions: Action[] = [
    {
    slug: 'quanta',
    title: 'Скидки до 50% на лазерную эпиляцию!',
    h1Title: 'Скидки на лазерную эпиляцию!',
    seoTitle: 'Скидки на лазерную эпиляцию в Курске в клинике «Молекула»',
    date: 'ТОЛЬКО ДО 1 ФЕВРАЛЯ!',
    sliderText: 'Мы работаем на итальянском александритовом лазере Quanta System — это золотой стандарт лазерной эпиляции!',
    gridText: 'Мы работаем на итальянском александритовом лазере Quanta System — это золотой стандарт лазерной эпиляции!',
    pageTitle: 'Подробности акции:',
    pageText: `
     <blockquote>
  Работаем на александритовом лазере Quanta System - золотой стандарт лазерной эпиляции!
</blockquote>
      <ul>
  <li><strong>Скидка 50% на первую процедуру.</strong> Вы можете выбрать ЛЮБУЮ одну зону и оценить эффективность лазера с половинной стоимостью.</li>
  <li><strong>Скидка 20% на комплексы.</strong> Планируете проработать несколько зон? Наши комплексные предложения становятся еще доступнее.</li>
  <li><strong>Скидка 10% на вторую зону.</strong> Если выбираете две зоны, меньшая по стоимости обрабатывается с приятной десятипроцентной выгодой.</li></ul>
  <p style="font-style: italic;">Важно: скидки не суммируются между собой, но вы всегда можете выбрать наиболее подходящий для себя вариант.</p>
    `,
    image: '/images/actions/action-2.jpg',
    video: '/video/hero-mobile.mp4',
    videoPoster: '/images/hero/hero-poster-mobile.webp',
    href: '/actions/quanta/',
    featured: true,
    badgeText: 'Хит',
    formService: 'на лазерную эпиляцию по акции',
    detailLink: '/uslugi/lazernaya-cosmetologia/epilyacziya/',
    detailLinkText: 'О процедуре',
  },

  {
    slug: 'micro',
    title: 'Микроигольчатый фракционный RF-лифтинг + экзосомы в подарок',
    h1Title: 'Игольчатый RF-лифтинг + экзосомы в подарок',
    seoTitle: 'RF-лифтинг со скидкой — Акция клиники «Молекула»',
    date: 'НОВИНКА!',
    sliderText: 'Микроиглы с радиоволновой энергией запускают синтез коллагена, а экзосомы работают на клеточном уровне - ускоряют регенерацию и усиливают результат.',
    gridText: 'Микроиглы с радиоволновой энергией запускают синтез коллагена, а экзосомы работают на клеточном уровне - ускоряют регенерацию и усиливают результат.',
    pageTitle: 'Кратко о процедуре:',
    pageText: `
      <p>Микроиглы с радиоволновой энергией запускают синтез коллагена, а экзосомы работают на клеточном уровне - ускоряют регенерацию и усиливают результат.</p>
      <p>* При проведении RF-лифтинга области лица, шеи и декольте, процедура с экзосомами в подарок.</p>
    `,
    image: '/images/actions/action-1.jpg',
    href: '/actions/micro/',
    featured: true,
    // badgeText: 'Хит',
    formService: 'на микроигольчатый RF-лифтинг',
    detailLink: '/uslugi/apparatnaya-cosmetologia/invazivnyj-rf-lifting/',
    detailLinkText: 'Подробнее',
  },

  {
    slug: 'cortexil',
    title: 'PRP терапия CORTEXIL - естественное восстановление собственной плазмой',
    h1Title: 'PRP терапия CORTEXIL',
    seoTitle: 'PRP терапия CORTEXIL - естественное восстановление собственной плазмой',
    date: 'Только до 1 февраля!',
    sliderText: 'Первая пробирка по стандартному прайсу, вторая со скидкой 50%. Большой объем плазмы позволяет проработать большую зону.',
    gridText: 'Первая пробирка по стандартному прайсу, вторая со скидкой 50%. Большой объем плазмы позволяет проработать большую зону.',
    pageText: `
      <p>PRP терапия CORTEXIL - естественное восстановление собственной плазмой. Первая пробирка по стандартному прайсу, вторая со скидкой 50%. Большой объем плазмы позволяет проработать большую зону. Точное количество пробирок определяет врач.</p>
    `,
    image: '/images/actions/action-3.jpg',
    href: '/actions/cortexil/',
    featured: true,
    badgeText: 'Акция',
    isPublished: true,
  },
  {
    slug: 'online',
    title: 'Онлайн консультация врача-косметолога бесплатно!',
    h1Title: 'Бесплатная онлайн консультация косметолога',
    seoTitle: 'Онлайн консультация косметолога — Акция клиники «Молекула»',
    date: 'Только до 31 октября!',
    sliderText: 'Ответы на вопросы, оценка результатов.',
    gridText: 'Ответы на вопросы, оценка результатов.',
    pageText: `
      <p>Ответы на вопросы, оценка результатов.</p>
    `,
    image: '/images/actions/action-4.jpg',
    href: '/actions/online/',
    featured: true,
    badgeText: 'Акция',
    isPublished: false,
  },
  {
    slug: 'cleaning',
    title: 'Комплексная чистка лица со скидкой 20%. Спешите успеть. Только в Курске!',
    h1Title: 'Комплексная чистка лица со скидкой 20%',
    seoTitle: 'Чистка лица со скидкой — Акция клиники «Молекула»',
    date: 'Только до 15 ноября!',
    sliderText: 'Полный уход: ультразвуковая чистка + маска + массаж.',
    gridText: 'Полный уход: ультразвуковая чистка + маска + массаж. Идеально для подготовки к праздникам.',
    pageText: `
      <p>Полный уход: ультразвуковая чистка + маска + массаж. Идеально для подготовки к праздникам.</p>
    `,
    image: '/images/actions/action-5.jpg',
    href: '/actions/cleaning/',
    badgeText: 'Акция',
    isPublished: false,
  },
  {
    slug: 'laser-bikini',
    title: 'Первый сеанс лазерной эпиляции зоны бикини — 1500 ₽',
    h1Title: 'Первый сеанс лазерной эпиляции бикини за 1500 ₽',
    seoTitle: 'Лазерная эпиляция бикини — Акция клиники «Молекула»',
    date: 'Только до 30 ноября!',
    sliderText: 'Познакомьтесь с александритовым лазером по специальной цене.',
    gridText: 'Познакомьтесь с александритовым лазером по специальной цене.',
    pageText: `
      <p>Познакомьтесь с александритовым лазером по специальной цене.</p>
    `,
    image: '/images/actions/action-6.jpg',
    href: '/actions/laser-bikini/',
    badgeText: 'Акция',
    isPublished: false,
  },
].filter(action => action.isPublished !== false);

export const homeActions = allActions.filter((a) => a.featured);