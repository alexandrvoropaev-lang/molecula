export interface ReviewItem {
  id: number;
  target: string[]; // Теперь это массив
  name: string;
  initial: string;
  platform: string; 
  dateIso: string; // НОВОЕ: Для сортировки (ГГГГ-ММ-ДД)
  text: string;
  rating: number;
  tags: string[];
}

export interface PlatformTab {
  id: string;
  label: string; 
  rating?: string;
  platformLogo?: string; 
  platformClass?: string; 
  avatarColor?: 'yellow' | 'peach' | 'red' | 'blue'; 
  url?: string; // ссылка на профиль клиники на этой платформе
}

export const platformsData: PlatformTab[] = [
{ id: 'all', label: 'Все отзывы' },
// Замени ссылки ниже на реальные URL твоих страниц!
{ id: 'yandex', label: 'Яндекс', rating: '5.0', platformLogo: '/icons/ya_maps.svg', avatarColor: 'yellow', url: 'https://yandex.ru/maps/org/molekula/236528393725/reviews?add-review=true' },
{ id: 'yandex-uslugi', label: 'Яндекс.Услуги', rating: '5.0', platformLogo: '/icons/ya_usl.svg', avatarColor: 'red', url: 'https://uslugi.yandex.ru/profile/Molekula-sprav236528393725' },
{ id: 'yandex-biz', label: 'Яндекс.Бизнес', rating: '5.0', platformLogo: '/icons/ya_biz.svg', avatarColor: 'peach', url: 'https://yandex.ru/profile/236528393725' },
{ id: 'popravku', label: 'НаПоправку', rating: '5.0', platformLogo: '/icons/popravku.svg', avatarColor: 'peach', url: 'https://napopravku.ru/kursk/clinics/molekula-v-pereulke-zapolnom-2-m/#responses' },
{ id: '2gis', label: '2Gis', rating: '5.0', platformLogo: '/icons/2gis.svg', avatarColor: 'blue', url: 'https://2gis.ru/kursk/firm/70000001038494280/tab/reviews?add-review=true' },
{ id: 'zoon', label: 'Zoon', rating: '5.0', platformLogo: '/icons/zoon.svg', avatarColor: 'blue', url: 'https://zoon.ru/kursk/medical/klinika_vrachebnoj_kosmetologii_molekula/?add-review=true' },
{ id: 'prodoctorov', label: 'ПроДокторов', rating: '5.0', platformLogo: '/icons/prodoctorov.png', avatarColor: 'blue', url: 'https://prodoctorov.ru/kursk/lpu/68180-molekula/otzivi/#tab-content' },
{ id: 'flamp', label: 'Flamp', rating: '5.0', platformLogo: '/icons/flamp.svg', avatarColor: 'blue', url: 'https://kursk.flamp.ru/firm/molekula_ooo_klinika_vrachebnojj_kosmetologii-70000001038494280#reviews?add-review=true' },
{ id: 'yell', label: 'Yell', rating: '5.0', platformLogo: '/icons/yell.svg', avatarColor: 'blue', url: 'https://www.yell.ru/kursk/com/klinika-vrachebnoj-kosmetologii-molekula_13660453/reviews' },
{ id: 'doctu', label: 'ДОКТУ', rating: '5.0', platformLogo: '/icons/doctu.svg', avatarColor: 'blue', url: 'https://doctu.ru/kursk/clinic/kosmetologija-molekula/reviews' },
{ id: 'myreviews', label: 'Отзывы на сайте', rating: '5.0', platformLogo: '/icons/myreviews.png', avatarColor: 'blue', url: '/reviews/' },
{ id: 'google', label: 'Google', rating: '5.0', platformLogo: '/icons/go_maps.svg', avatarColor: 'peach', url: 'https://www.google.ru/maps/place/%D0%9C%D0%9E%D0%9B%D0%95%D0%9A%D0%A3%D0%9B%D0%90/@51.7404753,36.1489961,17z/data=!4m14!1m7!3m6!1s0x412f02546031ca37:0x39889509ab80f63f!2z0JzQntCb0JXQmtCj0JvQkA!8m2!3d51.7404753!4d36.151571!16s%2Fg%2F11fr3l1mkh!3m5!1s0x412f02546031ca37:0x39889509ab80f63f!8m2!3d51.7404753!4d36.151571!16s%2Fg%2F11fr3l1mkh?entry=ttu&g_ep=EgoyMDI1MDYxMS4wIKXMDSoASAFQAw%3D%3D' },
];

export const reviewsData: ReviewItem[] = [

// ЯНДЕКС
  {
    id: 1,
   target: ['home','otzyvy',],
    name: 'Виктория Б.',
    initial: 'В',
    platform: 'yandex',
    dateIso: '2026-10-28',
    text: `Хочу поделиться своим восторгом! Давно присматривалась к фотоомоложению, и наконец решилась — и ни капли не пожалела. Уже после первой процедуры результат просто потрясающий: кожа будто светится, тон выровнялся, а лицо выглядит свежим и отдохнувшим,а самое главное начала осветляться моя пигментация .Это тот самый эффект «вау», который хочется показывать всем близким! Отдельно хочу отметить процедуры с витаминами для волос — делаю их уже не первый раз. Чувствую, что волосы стали крепче, меньше выпадают, и появляется новые волоски ,что очень радует .Видно, что специалист подбирает всё индивидуально и точно знает ,что делает. В этой косметологии чувствуешь себя в надёжных руках: всё объясняют, не навязывают лишнего, атмосфера очень спокойная.
     Отдельное спасибо Дарье Сергеевне за правильно подобранное лечения.`,
    rating: 5,
    tags: ['результат', 'врач', 'клиника', 'атмосфера',]
  },
  {
    id: 2,
   target: ['home','otzyvy',],
    name: 'Лилия П.',
    initial: 'Л',
    platform: 'yandex',
    dateIso: '2026-06-27',
    text: `Добрый день! После Медассиста подбирала себе косметолога очень тщательно. Чтобы непременно доктор был, а не девочка с курсами… Нашла своего специалиста именно в Молекуле❤️ Спасибо за профессионализм и внимательный подход к каждому!`,
    rating: 5,
    tags: ['результат', 'персонал']
  },
  {
    id: 3,
    target: ['sumina'],
    name: 'Ольга М.',
    initial: 'О',
    platform: 'yandex',
    dateIso: '2026-06-01',
  text: `Дарья Сергеевна просто волшебница: более 10 лет в её заботливых и нежных руках. Красивая, внимательная, отзывчивая, при этом профессионал своего дела, постоянно совершенствующий свое мастерство! Спасибо Вам 🤗 `,
    rating: 5,
    tags: ['результат', 'врач']
  },
  {
    id: 6,
   target: ['sumina'],
    name: 'Татьяна Х.',
    initial: 'Т',
    platform: 'yandex',
    dateIso: '2026-02-27',
     text: `Хочу выразить огромную благодарность моему косметологу Дарье Сергеевне за профессионализм и волшебные руки. С той проблемой с которой я обратилась и пришла просто (ужас) . Дарья Сергеевна подобрала комплекс процедур подходящих именно мне, без навязывания не нужных. Администратор доброжелательная, да и сама атмосфера очень приятная и уютная. Дарья Сергеевна-просто ФЕЯ, спасибо Вам большое!!! `,
    rating: 5,
    tags: ['результат', 'врач', 'персонал','профессионализм']
  },
  {
    id: 7,
    target: ['home','otzyvy',],
    name: 'Слава Успешный',
    initial: 'С',
    platform: 'yandex',
    dateIso: '2026-01-08',
     text: `Одна из лучших клиник косметологии в городе! Грамотные специалисты и отличный сервис. Здесь Вы будите погружены в атмосферу комфорта и высокого профессионализма! Индивидуальный подход! Однозначно рекомендую!`,
    rating: 5,
    tags: ['атмосфера', 'персонал', 'клиника']
  },
  {
    id: 8,
    target: ['home','otzyvy',],
    name: 'Маргарита Д.',
    initial: 'М',
    platform: 'yandex',
    dateIso: '2025-08-25',
     text: `Ходим всей семьей на процедуры,опытные,грамотные и вежливые сотрудники,профессионалы в своем деле!Все процедуры выполняются качественно,эффективно и ни разу не было негативных последствий! Рекомендую,лучшая клиника!`,
    rating: 5,
    tags: ['профессионализм', 'врач',]
  },

  // 2ГИС
  {
    id: 9,
    target: ['home','otzyvy',],
    name: 'Живая вода',
    initial: 'Ж',
    platform: '2gis',
    dateIso: '2023-03-06',
    text: `Качество предоставляемых услуг, внимательный персонал, Дарья Сергеевна очень приятная девушка и грамотный специалист`,
    rating: 5,
    tags: ['персонал', 'врач']
  },

    // НАПОПРАВКУ
  {
    id: 10,
    target: ['home','otzyvy',],
    name: 'ant....@....ru',
    initial: 'А',
    platform: 'popravku',
    dateIso: '2025-03-15',
    text: `Хочу выразить огромную благодарность клинике косметологии Молекула за профессионализм, внимательное отношение и потрясающие результаты! С первого визита ощутила атмосферу заботы и комфорта. Персонал очень доброжелательный, всегда готов ответить на все вопросы и подобрать индивидуальный подход.
</br></br>
Особое спасибо Дарье Сергеевне за высокий уровень мастерства и чуткость. Процедуры проходят безболезненно, а результат превосходит все ожидания! Кожа стала заметно свежее, ухоженнее, а мелкие недостатки исчезли. Все рекомендации даются четко и понятно, без навязывания лишних услуг.
</br></br>
Клиника оснащена современным оборудованием, кабинеты чистые и уютные. Цены вполне адекватные для такого уровня сервиса. Всем, кто ищет качественную косметологию, рекомендую именно эту клинику! Спасибо за вашу работу!`,
    rating: 5,
    tags: ['персонал', 'врач','клиника']
  },


  {
    id: 11,
    target: ['home','otzyvy',],
    name: 'Пациент +7 910 27XXXXX',
    initial: 'П',
    platform: 'prodoctorov',
    dateIso: '2024-05-23',
    text: `Дважды прошла процедуру лазерное удаление сосудов в клинике "Молекула". Очень хороший результат, профессиональная консультация, индивидуальный подход к пациенту, новейшее оборудование, широкий спектр услуг, демократичные цены. Помещение светлое, уютное, вежливый и доброжелательный персонал. Хочу сказать большое спасибо Дарье Сергеевне за ее золотые руки! `,
    rating: 5,
    tags: ['клиника', 'результат']
  },
  {
    id: 12,
    target: ['home','otzyvy','sumina'],
    name: 'Пациент +7 960 69XXXXX',
    initial: 'П',
    platform: 'prodoctorov',
    dateIso: '2023-06-08',
    text: `Я в восторге от клиники и от врача. Мне были оказаны профессиональные услуги с потрясающими результатами. Врач Сумина Дарья Сергеевна грамотный врач. Ответила на все мои вопросы, дала рекомендации. Отговорила от ненужных процедур. :) Я очень довольна и рекомендую данную клинику. 💯 `,
    rating: 5,
    tags: ['клиника', 'врач', 'профессионализм']
  },

  {
    id: 13,
    target: ['home','otzyvy','sumina'],
    name: 'Анастасия',
    initial: 'А',
    platform: 'zoon',
    dateIso: '2025-03-15',
    text: `Огромное спасибо клинике Молекула за профессиональный подход и отличный сервис! Атмосфера уютная, персонал внимательный и доброжелательный. Особенно хочется отметить косметолога Дарьи Сергеевны — настоящий мастер своего дела! Все процедуры прошли комфортно, а результат превзошел ожидания: кожа сияет, выглядит здоровой и ухоженной. Рекомендую эту клинику всем, кто ценит качество и заботу о клиентах!`,
    rating: 5,
    tags: ['клиника', 'врач', 'результат', 'внимательность']
  },

    {
    id: 14,
    target: ['home','otzyvy','sumina'],
    name: 'Пациент +7 920 73XXXXX',
    initial: 'П',
    platform: 'prodoctorov',
    dateIso: '2024-05-16',
    text: `Я обратилась к доктору в 2022 году с проблемой выпадения волос​. Состояние моральное было ужасное. Доктор успокоила, провела полный курс обследования. После первых шагов лечения отмечалось улучшение результата. Далее разработала схему амбулаторного лечения и ухода за волосами. Доктор подобрала отличные препараты, что немаловажно, относительно бюджетные. Волосы вернулись к былой густоте, стали ухоженные и живые. Раз в 6 месяцев прихожу к доктору на профосмотр и коррекцию уходовых процедур.`,
    rating: 5,
    tags: ['клиника', 'врач', 'подход']
  },
      {
    id: 15,
    target: ['home','otzyvy','sumina'],
    name: 'Пациент +7 906 57XXXXX',
    initial: 'П',
    platform: 'prodoctorov',
    dateIso: '2023-04-08',
    text: `Я посещаю этого доктора не первый год. Она всегда внимательно разбирает все проблемы, назначает необходимые обследования и процедуры, не навязывает лишних услуг. Все манипуляции проходят максимально безболезненно и комфортно. Доктор очень грамотная, всем своим знакомым советую только ее`,
    rating: 5,
    tags: ['клиника', 'врач', 'персонал', 'профессионализм']
  },
        {
    id: 16,
    target: ['home','otzyvy'],
    name: 'Наталья',
    initial: 'Н',
    platform: 'myreviews',
    dateIso: '2026-10-30',
    text: `Всегда профессиональный подход и очень доброжелательное отношение!!! Везде идеальная стерильность и очень интересный дизайн)))) В итоге получаешь не только красоту, но и удовольствие от посещения замечательного специалиста!!!! `,
    rating: 5,
    tags: ['клиника', 'врач', 'атмосфера']
  },
          {
    id: 17,
    target: ['sumina','otzyvy'],
    name: 'Зинаида',
    initial: 'З',
    platform: 'myreviews',
    dateIso: '2026-08-21',
    text: `Огромная благодарность Дарье Сергеевне за высокий профессионализм и деликатный подход к каждой проблеме! Благодаря правильно назначенному лечению у сына-подростка чистая кожа без постакне. После процедуры иннофила моя проблемная возрастная кожа выглядит более здоровой и подтянутой. Желаю клинике дальнейшего процветания! `,
    rating: 5,
    tags: ['клиника', 'врач', 'профессионализм', 'результат', 'внимательность']
  },
            {
    id: 18,
    target: ['pantuhova'],
    name: 'аноним3348',
    initial: 'А',
    platform: 'myreviews',
    dateIso: '2026-05-08',
    text: `Была на процедуре эпиляции, очень довольна, волос стало значительно меньше. Виктория отличный специалист. Вернусь ещё и буду всем советовать ! `,
    rating: 5,
    tags: ['профессионализм', 'результат',]
  },
];

// Функция сортировки: от новых к старым (по полю dateIso)
const sortByDate = (a: ReviewItem, b: ReviewItem) => new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime();

// Экспортируем сразу отсортированные массивы ПО ДАТЕ
export const homeReviews = reviewsData.filter(r => r.target.includes('home')).sort(sortByDate);
export const otzyvyReviews = reviewsData.filter(r => r.target.includes('otzyvy')).sort(sortByDate);
export const suminaReviews = reviewsData.filter(r => r.target.includes('sumina')).sort(sortByDate);
export const allReviewsSorted = [...reviewsData].sort(sortByDate);