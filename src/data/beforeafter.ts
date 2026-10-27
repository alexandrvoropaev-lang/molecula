export interface BeforeAfterCase {
  before: string;
  after: string;
  description: string;
  services: { title: string; href: string }[];
  specialists: { name: string; href: string }[];
  main?: boolean; // Если true — показывается на главной
}

export interface BeforeAfterCategory {
  id: string;
  label: string;
  cases: BeforeAfterCase[];
}

export const beforeAfterData: BeforeAfterCategory[] = [
  {
    id: 'epil',
    label: 'Лазерная эпиляция',
    cases: [
      {
        before: '/images/do-posle/80-1.jpg',
        after: '/images/do-posle/80-2.jpg',
        description: 'Результат после лазерной эпиляции александритовым лазером',
        main: true, // <-- ВЫВОДИМ НА ГЛАВНУЮ
        services: [{ title: 'Лазерная эпиляция', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
      {
        before: '/images/do-posle/81-1.jpg',
        after: '/images/do-posle/81-2.jpg',
        description: 'Результат после лазерной эпиляции',
        services: [{ title: 'Лазерная эпиляция', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
       {
        before: '/images/do-posle/82-1.jpg',
        after: '/images/do-posle/82-2.jpg',
        description: 'Эпиляция голеней',
        main: true, // <-- ВЫВОДИМ НА ГЛАВНУЮ
        services: [{ title: 'Лазерная эпиляция', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
        {
        before: '/images/do-posle/83-1.jpg',
        after: '/images/do-posle/83-2.jpg',
        description: 'Эпиляция зоны подбородка',
        services: [{ title: 'Лазерная эпиляция', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
        {
        before: '/images/do-posle/84-1.jpg',
        after: '/images/do-posle/84-2.jpg',
        description: 'Лазерная эпиляция подмышек',
        services: [{ title: 'Лазерная эпиляция', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
              {
        before: '/images/do-posle/85-1.jpg',
        after: '/images/do-posle/85-2.jpg',
        description: 'Лазерная эпиляция зоны подбородка',
        services: [{ title: 'Лазерная эпиляция', href: '/uslugi/lazernaya-cosmetologia/epilyacziya/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
    ],
  },
   {
    id: 'konturnaya',
    label: 'Контурная пластика',
    cases: [
      {
        before: '/images/do-posle/1-01.jpg',
        after: '/images/do-posle/1-02.jpg',
        description: 'Результат контурной пластики губ',
        services: [{ title: 'Контурная пластика губ', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
        {
        before: '/images/do-posle/2-01.jpg',
        after: '/images/do-posle/2-02.jpg',
        description: 'Коррекция формы губ. Изменения очертаний и полноты ',
        services: [{ title: 'Контурная пластика губ', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
        {
        before: '/images/do-posle/3-01.jpg',
        after: '/images/do-posle/3-02.jpg',
        description: 'Коррекция губ филлерами',
        services: [{ title: 'Контурная пластика губ', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
        {
        before: '/images/do-posle/4-01.jpg',
        after: '/images/do-posle/4-02.jpg',
        description: 'Увеличение губ. Создание объема и коррекция',
        services: [{ title: 'Контурная пластика губ', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
        {
        before: '/images/do-posle/24-1.jpg',
        after: '/images/do-posle/24-2.jpg',
        description: 'Контурная пластика ушей',
        services: [{ title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
       {
        before: '/images/do-posle/25-1.jpg',
        after: '/images/do-posle/25-2.jpg',
        description: 'Контурная пластика подбородка',
        services: [{ title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
      {
        before: '/images/do-posle/27-1.jpg',
        after: '/images/do-posle/27-2.jpg',
        description: 'Контурная пластика. Фото до и после',
        services: [{ title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
        {
        before: '/images/do-posle/21-1.jpg',
        after: '/images/do-posle/21-2.jpg',
        description: 'Контурная пластика. Фото до и после',
        services: [{ title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
              {
        before: '/images/do-posle/29-1.jpg',
        after: '/images/do-posle/29-2.jpg',
        description: 'Контурная пластика. Фото до и после',
        services: [{ title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
        {
        before: '/images/do-posle/30-1.jpg',
        after: '/images/do-posle/30-2.jpg',
        description: 'Контурная пластика. Фото до и после',
        
        services: [{ title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
              {
        before: '/images/do-posle/26-1.jpg',
        after: '/images/do-posle/26-2.jpg',
        description: 'Контурная пластика носа. Фото до и после',
        main: true, // <-- ВЫВОДИМ НА ГЛАВНУЮ
        services: [{ title: 'Контурная пластика', href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/' }],
       specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
      
    ],
  },
  {
    id: 'botox',
    label: 'Ботулинотерапия',
    cases: [
      {
        before: '/images/do-posle/40-1.jpg',
        after: '/images/do-posle/40-2.jpg',
        description: 'Результат коррекции морщин',
        services: [{ title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
            {
        before: '/images/do-posle/41-1.jpg',
        after: '/images/do-posle/41-2.jpg',
        description: 'Результат коррекции морщин',
        services: [{ title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                        {
        before: '/images/do-posle/43-1.jpg',
        after: '/images/do-posle/43-2.jpg',
        description: 'Результат коррекции морщин',
        services: [{ title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                              {
        before: '/images/do-posle/44-1.jpg',
        after: '/images/do-posle/44-2.jpg',
        description: 'Результат коррекции морщин',
        services: [{ title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                              {
        before: '/images/do-posle/45-1.jpg',
        after: '/images/do-posle/45-2.jpg',
        description: 'Результат коррекции морщин',
        main: true, // <-- ВЫВОДИМ НА ГЛАВНУЮ
        services: [{ title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                              {
        before: '/images/do-posle/47-1.jpg',
        after: '/images/do-posle/47-2.jpg',
        description: 'Результат коррекции морщин',
        services: [{ title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                                    {
        before: '/images/do-posle/46-1.jpg',
        after: '/images/do-posle/46-2.jpg',
        description: 'Результат коррекции морщин',
        services: [{ title: 'Ботулинотерапия', href: '/uslugi/ineczionnaya-cosmetologia/botox/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
    ],
  },
  {
    id: 'chistka',
    label: 'Чистка лица',
    cases: [
      {
        before: '/images/do-posle/50-1.jpg',
        after: '/images/do-posle/50-2.jpg',
        description: 'Чистка лица. Фото до и после',
        services: [{ title: 'Косметологическая чистка лица', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
            {
        before: '/images/do-posle/51-1.jpg',
        after: '/images/do-posle/51-2.jpg',
        description: 'Чистка лица. Фото до и после',
        services: [{ title: 'Косметологическая чистка лица', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                  {
        before: '/images/do-posle/52-1.jpg',
        after: '/images/do-posle/52-2.jpg',
        description: 'Чистка лица. Фото до и после',
        main: true, // <-- ВЫВОДИМ НА ГЛАВНУЮ
        services: [{ title: 'Косметологическая чистка лица', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                        {
        before: '/images/do-posle/53-1.jpg',
        after: '/images/do-posle/53-2.jpg',
        description: 'Чистка лица. Фото до и после',
        services: [{ title: 'Косметологическая чистка лица', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                              {
        before: '/images/do-posle/74-1.jpg',
        after: '/images/do-posle/74-2.jpg',
        description: 'Чистка лица. Фото до и после',
        services: [{ title: 'Косметологическая чистка лица', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
                                    {
        before: '/images/do-posle/75-1.jpg',
        after: '/images/do-posle/75-2.jpg',
        description: 'Чистка лица. Фото до и после',
        services: [{ title: 'Косметологическая чистка лица', href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
    ],
  },
  {
    id: 'udalenie',
    label: 'Удаление новообразований',
    cases: [
      {
        before: '/images/do-posle/55-1.jpg',
        after: '/images/do-posle/55-2.jpg',
        description: 'Удаление пигментных пятен',
        services: [{ title: 'Микроигольчатый RF-лифтинг', href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
      {
        before: '/images/do-posle/71-1.jpg',
        after: '/images/do-posle/71-2.jpg',
        description: 'Удаление сосудистых звездочек',
        main: true, // <-- ВЫВОДИМ НА ГЛАВНУЮ
        services: [
          { title: 'Удаление мелких сосудов', href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/' }
        ],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
      {
        before: '/images/do-posle/70-1.jpg',
        after: '/images/do-posle/70-2.jpg',
        description: 'Удаление мелких сосудов',
        services: [{ title: 'Удаление мелких сосудов', href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/' }],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
     {
        before: '/images/do-posle/72-1.jpg',
        after: '/images/do-posle/72-2.jpg',
        description: 'Удаление мелких сосудов',
        services: [
          { title: 'Удаление мелких сосудов', href: '/uslugi/inekcionnaya/botox/' },

        ],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
{
        before: '/images/do-posle/73-1.jpg',
        after: '/images/do-posle/73-2.jpg',
        description: 'Удаление мелких сосудов',
        services: [
          { title: 'Удаление мелких сосудов', href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/' },
        ],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
      {
        before: '/images/do-posle/77-1.jpg',
        after: '/images/do-posle/77-2.jpg',
        description: 'Удаление перманентного макияжа',
        services: [
          { title: 'Удаление перманентного макияжа', href: '/uslugi/lazernaya-cosmetologia/udalenie-permanentnogo-makiyazha-lazerom/' },
        ],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
      {
        before: '/images/do-posle/61-1.jpg',
        after: '/images/do-posle/61-2.jpg',
        description: 'Удаление перманентного макияжа',
        main: true, // <-- ВЫВОДИМ НА ГЛАВНУЮ
        services: [
          { title: 'Удаление перманентного макияжа', href: '/uslugi/lazernaya-cosmetologia/udalenie-permanentnogo-makiyazha-lazerom/' },
        ],
        specialists: [{ name: 'Сумина Д. С.', href: '/doctors/sumina/' }]
      },
    ],
  },

];

// Вспомогательная функция: получаем только те кейсы, которые нужны на главной
export function getMainCases(): BeforeAfterCase[] {
  return beforeAfterData.flatMap(category => category.cases).filter(item => item.main);
}