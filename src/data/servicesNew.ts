// ============================================================
//  Карточки услуг — данные и категории
//  Один компонент обслуживает все страницы: страница передаёт
//  только id категории, карточки берутся отсюда.
// ============================================================

/** Цветовая тема карточки. Определяет акцент, свечение и оттенок рамки. */
export type ServiceTheme =
  | 'blue'
  | 'mint'
  | 'amber'
  | 'teal'
  | 'lime'
  | 'violet'
  | 'indigo'
  | 'coral';

export interface ServiceCard {
  /** Уникальный идентификатор (не обязателен для рендера, удобно для ключей/аналитики) */
  slug: string;
  /** Верхняя строка слева — аппарат или бренд методики */
  brand: string;
  /** Капс-надпись над заголовком, цвет берётся из темы */
  eyebrow: string;
  /** Название услуги */
  title: string;
  /** Нижняя строка: зоны, цена, длительность */
  note?: string;
  /** Ссылка на страницу услуги */
  href: string;
  /** Оценка 1–5. Если не указана — блок со звёздами не рендерится */
  rating?: number;
  /** Подпись рядом со звёздами, например «5,0» */
  ratingValue?: string;
  /** Тема. Если не указана — назначается по кругу из списка */
  theme?: ServiceTheme;
  /** Необязательная картинка для круга в углу (уходит в getImage) */
  icon?: string;
}

export interface ServiceCategory {
  id: string;
  cards: ServiceCard[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'laser',
    cards: [
      {
        slug: 'lazernaya-epilyaciya',
        brand: 'Хит!',
        eyebrow: 'Александритовый лазер',
        title: 'Лазерная эпиляция',
        note: 'Стойкое сокращение количества волос, замедление их роста',
        href: '/uslugi/lazernaya-cosmetologia/epilyacziya/',
        rating: 5,
        ratingValue: '5,0',
        theme: 'blue',
      },
      {
        slug: 'lazernoe-omolozhenie',
        brand: '',
        eyebrow: 'Без реабилитации',
        title: 'Фотоомоложение E-Light',
        note: 'Уменьшает пигментацию, выравнивает тон',
        href: '/uslugi/lazernaya-cosmetologia/fotoomolozhenie/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'mint',
      },
      {
        slug: 'udalenie-sosudov',
        brand: '',
        eyebrow: 'Сосуды и купероз',
        title: 'Лазерное удаление сосудов',
        note: 'Удаление телеангиэктазий и сосудистой сеточки',
        href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/',
         rating: 5,
        ratingValue: '4,8',
        theme: 'amber',
      },
      {
        slug: 'pigmentaciya',
        brand: '',
        eyebrow: 'Пигментные пятна',
        title: 'Лазерное удаление пигментации',
        note: 'Избавиться от пигментных пятен, выровнять тон кожи',
        href: 'javascript:void(0)',
        rating: 5,
        ratingValue: '4,8',
        theme: 'violet',
      },
      {
        slug: 'udalenie-tatuirovok',
        brand: '',
        eyebrow: 'Неодимовый лазер',
        title: 'Удаление татуировок',
        note: 'Осветление татуировки, полное удаление (многократно)',
        href: '/uslugi/lazernaya-cosmetologia/udalenie-tatuirovok/',
         rating: 5,
        ratingValue: '4,9',
        theme: 'teal',
      },
    {
        slug: 'udalenie-permanentnogo-makiyazha',
        brand: '',
        eyebrow: 'Неодимовый лазер',
        title: 'Перманентный макияж',
        note: 'Удаление до полного исчезновения перманентного макияжа',
        href: '/uslugi/lazernaya-cosmetologia/udalenie-permanentnogo-makiyazha-lazerom/',
         rating: 5,
        ratingValue: '4,8',
        theme: 'teal',
      },
      {
        slug: 'karbonovyj-piling',
        brand: '',
        eyebrow: 'Обновление кожи',
        title: 'Карбоновый пилинг',
        note: 'Улучшение текстуры кожи, сужение пор',
        href: '/uslugi/lazernaya-cosmetologia/karbonovyj-piling/',
         rating: 5,
        ratingValue: '4,8',
        theme: 'coral',
      },
    ],
  },
  {
    id: 'apparat',
    cards: [
      {
        slug: 'rf-lifting-inus',
        brand: 'Хит!',
        eyebrow: 'Подтяжка кожи',
        title: 'Микроигольчатый RF-лифтинг',
        note: 'Улучшение текстуры кожи, снижение дряблости',
        href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/',
        rating: 5,
        ratingValue: '5,0',
        theme: 'lime',
      },
      {
        slug: 'uz-chistka-liza',
        brand: '',
        eyebrow: 'Очищение пор',
        title: 'Ультразвуковая чистка лица',
        note: 'Удаление черных точек, улучшение текстуры',
        href: '/uslugi/apparatnaya-cosmetologia/uz-chistka-liza/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'indigo',
      },
      {
        slug: 'microtoki',
        brand: '',
        eyebrow: 'Тонус мышц',
        title: 'Микротоковая терапия',
        note: 'Восстановление клеточного метаболизма, микроциркуляции',
        href: '/uslugi/apparatnaya-cosmetologia/microtoki/',
        rating: 5,
        ratingValue: '4,8',
        theme: 'blue',
      },
      {
        slug: 'limfodrenage',
        brand: '',
        eyebrow: 'Устранение отеков',
        title: 'Аппаратный лимфодренаж',
        note: 'Противоотечный, спазмолитический эффект',
        href: '/uslugi/apparatnaya-cosmetologia/limfodrenage/',
        rating: 5,
        ratingValue: '4,8',
        theme: 'mint',
      },
      {
        slug: 'fototerapiya',
        brand: 'Хит!',
        eyebrow: 'Лечение угревой сыпи',
        title: 'Фототерапия акне',
        note: 'Снизить выработку кожного сала и запустить регенерацию кожи',
        href: '/uslugi/apparatnaya-cosmetologia/fototerapiya-akne/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'teal',
      },
      {
        slug: 'innofill',
        brand: 'Хит!',
        eyebrow: 'Четкость овала лица',
        title: 'Инъекционный RF-лифтинг',
        note: 'Уплотнить ткани и запустить выработку собственного коллагена',
        href: '/blog/innofill/',
        rating: 5,
        ratingValue: '5,0',
        theme: 'amber',
      },
    ],
  },
    {
    id: 'ineczio',
    cards: [
      {
        slug: 'biorevitalizacia',
        brand: '',
        eyebrow: 'Увлажнение кожи',
        title: 'Биоревитализация',
        note: 'Повышение тонуса и эластичности, стимуляция синтеза коллагена',
        href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/',
        rating: 5,
        ratingValue: '5,0',
        theme: 'blue',
      },
      {
        slug: 'mezoterapia',
        brand: '',
        eyebrow: 'Разглаживание морщин',
        title: 'Мезотерапия',
        note: 'Улучшение микроциркуляции, стимуляция синтеза коллагена и эластина',
        href: '/uslugi/ineczionnaya-cosmetologia/mezoterapia/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'mint',
      },
      {
        slug: 'bioreparazia',
        brand: '',
        eyebrow: 'Обновление клеток кожи',
        title: 'Биорепарация',
        note: 'Уменьшение морщин и пигментации, стимуляция выработки коллагена',
        href: '/uslugi/ineczionnaya-cosmetologia/bioreparazia/',
         rating: 5,
        ratingValue: '4,9',
        theme: 'teal',
      },
      {
        slug: 'konturnaya-plastika',
        brand: '',
        eyebrow: 'Контур лица',
        title: '3D-моделирование лица',
        note: 'Восполнение утраченных объёмов, восстановление чёткого овала лица',
        href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/',
         rating: 5,
        ratingValue: '5,0',
        theme: 'amber',
      },
      {
        slug: 'blanshirovanie',
        brand: '',
        eyebrow: 'Рельеф кожи',
        title: 'Бланширование',
        note: 'Выравнивание поверхностного рельефа кожи, формы и объемов лица',
        href: '/uslugi/ineczionnaya-cosmetologia/blanshirovanie/',
         rating: 5,
        ratingValue: '4,9',
        theme: 'lime',
      },
      {
        slug: 'intralipoterapia',
        brand: '',
        eyebrow: 'Липолитики',
        title: 'Интралипотерапия',
        note: 'Уменьшение объёма локальных жировых отложений без хирургического вмешательства',
        href: '/uslugi/ineczionnaya-cosmetologia/intralipoterapia/',
         rating: 5,
        ratingValue: '4,9',
        theme: 'violet',
      },
       {
        slug: 'nitevoi-lifting',
        brand: '',
        eyebrow: 'Векторная подтяжка',
        title: 'Нитевой лифтинг',
        note: 'Нитевой лифтинг Aptos, Double Needle, тредлифтинг 3D-мезонити',
        href: '/uslugi/nitevoi-lifting/',
         rating: 5,
        ratingValue: '4,9',
        theme: 'coral',
      },
       {
        slug: 'konturnaya-plastika-gub',
        brand: 'Хит!',
        eyebrow: 'Объем и форма губ',
        title: 'Контурная пластика губ',
        note: 'Увеличение объёма и подчёркивание формы губ, коррекция асимметрии',
        href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/',
         rating: 5,
        ratingValue: '5,0',
        theme: 'indigo',
      },
       {
        slug: 'botox',
        brand: 'Хит!',
        eyebrow: 'Коррекция морщин',
        title: 'Ботулинотерапия',
        note: 'Разглаживание мимических морщин, уменьшение складок',
        href: '/uslugi/ineczionnaya-cosmetologia/botox/',
                 rating: 5,
        ratingValue: '5,0',
        theme: 'mint',
      },
       {
        slug: 'plazmoterapia',
        brand: 'Хит!',
        eyebrow: 'Плазмотерапия',
        title: 'PRP-терапия',
        note: 'Повышение плотности и упругости кожи, разглаживание мелких морщин',
        href: '/uslugi/ineczionnaya-cosmetologia/plazmoterapia/',
                 rating: 5,
        ratingValue: '5,0',
        theme: 'blue',
      },
       {
        slug: 'hyperhydrosis',
        brand: '',
        eyebrow: 'Повышенная потливость',
        title: 'Лечение гипергидроза',
        note: 'Снижение потоотделения, устранение влажности, запаха',
        href: '/uslugi/esteticheskaya-cosmetologia/hyperhydrosis/',
                 rating: 5,
        ratingValue: '5,0',
        theme: 'amber',
      },
    ],
  },
   {
    id: 'estet',
    cards: [
      {
        slug: 'chistka-liza',
        brand: 'Хит!',
        eyebrow: 'Удаление комедонов',
        title: 'Косметологическая чистка лица',
        note: 'Глубокое очищение пор, улучшение текстуры',
        href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/',
        rating: 5,
        ratingValue: '5,0',
        theme: 'lime',
      },
      {
        slug: 'pilingi',
        brand: '',
        eyebrow: 'Обновление кожи',
        title: 'Химические пилинги',
        note: 'PRP-T33, Rose de Mer, BioRePeel Cl3 и другие пилинги',
        href: '/uslugi/esteticheskaya-cosmetologia/pilingi/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'indigo',
      },
      {
        slug: 'microtoki',
        brand: '',
        eyebrow: 'Очищение пор',
        title: 'Чистка лица COMODEX',
        note: 'Снижение жирности кожи, уменьшение воспалений',
        href: '/uslugi/apparatnaya-cosmetologia/microtoki/',
        rating: 5,
        ratingValue: '4,8',
        theme: 'blue',
      },
      {
        slug: 'uhod',
        brand: '',
        eyebrow: 'Здоровье кожи',
        title: 'Уходовые процедуры',
        note: 'Улучшение тургора и контура, профилактика возрастных изменений',
        href: '/uslugi/esteticheskaya-cosmetologia/uhod/',
        rating: 5,
        ratingValue: '4,8',
        theme: 'mint',
      },
      {
        slug: 'krioterapia',
        brand: '',
        eyebrow: 'Снижение отёков',
        title: 'Криотерапия жидким азотом',
        note: 'Улучшение кровообращения, стимуляция выработки коллагена',
        href: '/uslugi/esteticheskaya-cosmetologia/krioterapia/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'teal',
      },
      {
        slug: 'ugrevaya-bolezn',
        brand: '',
        eyebrow: 'Угревая болезнь',
        title: 'Комплексное лечение акне',
        note: 'Нормализация работы сальных желёз, профилактика рубцевания',
        href: '/uslugi/esteticheskaya-cosmetologia/ugrevaya-bolezn/',
        rating: 5,
        ratingValue: '5,0',
        theme: 'amber',
      },
    ],
  },
   {
    id: 'dermatologia',
    cards: [
      {
        slug: 'rf-lifting-inus',
        brand: '',
        eyebrow: 'Неинвазивная диагностика',
        title: 'Дерматоскопия',
        note: 'Диагностика новообразований, раннее выявление меланомы',
        href: '/uslugi/dermatologiya/dermatoskopiya/',
        rating: 5,
        ratingValue: '5,0',
        theme: 'lime',
      },
      {
        slug: 'ugrevaya-bolezn',
        brand: '',
        eyebrow: 'Угревая болезнь',
        title: 'Комплексное лечение акне',
        note: 'Нормализация работы сальных желёз, профилактика рубцевания',
        href: '/uslugi/esteticheskaya-cosmetologia/ugrevaya-bolezn/',
        rating: 5,
        ratingValue: '5,0',
        theme: 'amber',
      },
    ],
  },
     {
    id: 'trihologia',
    cards: [
      {
        slug: 'prp-terapiya',
        brand: '',
        eyebrow: 'Выпадение волос',
        title: 'PRP-терапия для волос',
        note: 'Снижение выпадения волос, увеличение плотности',
        href: '/uslugi/trihologia/prp-terapiya/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'lime',
      },
      {
        slug: 'mezoterapiya-dlya-volos',
        brand: '',
        eyebrow: 'Качество волос',
        title: 'Мезотерапия кожи головы',
        note: 'Питание волосяных фолликулов, микроциркуляция кожи головы',
        href: '/uslugi/trihologia/mezoterapiya-dlya-volos/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'indigo',
      },
            {
        slug: 'trihoskopiya',
        brand: '',
        eyebrow: 'Неинвазивная диагностика',
        title: 'Трихоскопия',
        note: 'Оценка состояния волосяных фолликулов, мониторинг лечения',
        href: '/uslugi/trihologia/trihoskopiya/',
        rating: 5,
        ratingValue: '4,9',
        theme: 'coral',
      },
    ],
  },
       {
    id: 'figura',
    cards: [
      {
        slug: 'anticellyulitnaya',
        brand: '',
        eyebrow: 'Качество кожи',
        title: 'Антицеллюлитная косметология',
        note: 'Инъекционные методики против целлюлита и локальных жировых отложений.',
        href: '/uslugi/korrektsiya-figury/anticellyulitnaya-kosmetologiya/',
        rating: 5,
        ratingValue: '4,7',
        theme: 'lime',
      },
      {
        slug: 'massazh',
        brand: '',
        eyebrow: 'Здоровье и красота',
        title: 'Медицинский массаж',
        note: 'Мощный инструмент для восстановления и поддержания здоровья тела',
        href: '/blog/massazh/',
        rating: 5,
        ratingValue: '4,6',
        theme: 'indigo',
      },
    ],
  },
];

/** Категория по id — используется в компоненте */
export function getServiceCategory(id: string): ServiceCategory | undefined {
  return serviceCategories.find((category) => category.id === id);
}

/** Все id категорий — удобно для типизации страниц и generateStaticParams */
export const serviceCategoryIds = serviceCategories.map((category) => category.id);

export type ServiceCategoryId = (typeof serviceCategories)[number]['id'];