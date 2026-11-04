export interface ServiceItem {
  title: string;
  hoverText?: string;
  href: string;
  image: string;
  direction: string | string[];
  problems: string[];
  diseases?: string[];
  // Новые поля для SEO:
  description?: string;
  price?: string;
  duration?: string;
  bodyLocation?: string;
}

export const allServices: ServiceItem[] = [
  // ================= АППАРАТНАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Микроигольчатый RF-лифтинг',
    hoverText: 'Микроигольчатый RF-лифтинг',
    href: '/uslugi/apparatnaya-cosmetologia/lifting-inus/',
    image: '/images/services/04.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: [ 'dryanlost', 'dryablost', 'morshiny', 'ubrat-morsciny', 'oval-lica', 'uluchit-oval-lica', 'ubrat-podborodok', 'podtyanut-podborodok', 'suzit-pory', 'ubrat-postakne', 'rubcy', 'podtyanut-lico', 'podtyanut-kozhu', 'korreczia-nosogubki', 'tusclyi-cvet-lica', 'ubrat-pyatna', 'morshiny-vokrug-glaz', 'meshki-glaza', 'posle-operacii', 'ugrevaya-bolezn', 'ugrevaya-syp', 'pryschi', ],
    // SEO-данные:
    description: 'Процедура для подтяжки кожи, повышения её эластичности и омоложения. Устраняет дряблость, морщины, рубцы постакне.',
    price: '16000',
    duration: 'PT60M',
    bodyLocation: 'Лицо, шея, декольте',
  },
  {
    title: 'Ультразвуковая чистка лица',
    href: '/uslugi/apparatnaya-cosmetologia/uz-chistka-liza/',
    image: '/images/services/01.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: [ 'ochistit', 'suzit-pory', 'uvlazhnit', 'osvezhit', 'tusclyi-cvet-lica', 'ugrevaya-syp', 'ugrevaya-bolezn', 'pryschi', 'ubrat-postakne', 'ubrat-suhost', ],
    diseases: ['acne'],
    // SEO-данные:
    description: 'Атравматичное аппаратное очищение кожи ультразвуком. Удаляет ороговевшие клетки, комедоны и избыток кожного сала, сужает поры и улучшает цвет лица.',
    price: '4500',
    duration: 'PT45M',
    bodyLocation: 'Лицо, шея, декольте',
  },
  {
    title: 'Микротоковая терапия',
    href: '/uslugi/apparatnaya-cosmetologia/microtoki/',
    image: '/images/services/03.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: [ 'snyatie-otechnosti', 'otechnost', 'meshki-glaza', 'morshiny', 'ubrat-morsciny', 'morshiny-vokrug-glaz', 'dryanlost', 'dryablost', 'oval-lica', 'uluchit-oval-lica', 'ubrat-podborodok', 'podtyanut-podborodok', 'ubrat-postakne', 'rubcy', 'tusclyi-cvet-lica', 'posle-operacii', 'ugrevaya-bolezn', 'ugrevaya-syp', 'pryschi', 'korreczia-nosogubki', 'osvezhit', ],
    diseases: ['acne','oval-liza'], 
    // SEO-данные:
    description: 'Воздействие слабыми импульсными токами для улучшения микроциркуляции и лимфотока. Снимает отёчность, укрепляет сосуды, повышает тонус и разглаживает мелкие морщины.',
    price: '2000',
    duration: 'PT30M',
    bodyLocation: 'Лицо, шея, область вокруг глаз',
  },
  {
    title: 'Аппаратный лимфодренаж',
    href: '/uslugi/apparatnaya-cosmetologia/limfodrenage/',
    image: '/images/services/05.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: [ 'snyatie-otechnosti', 'otechnost', 'posle-operacii', 'meshki-glaza', 'dryanlost', 'dryablost', 'uluchit-oval-lica', 'podtyanut-kozhu', 'tusclyi-cvet-lica', 'pastoznost', ],
    // SEO-данные:
    description: 'Аппаратная методика отведения лишней жидкости и стимуляции лимфотока. Уменьшает отёки лица и тела, улучшает контур и повышает упругость кожи.',
    price: '2000',
    duration: 'PT45M',
    bodyLocation: 'Лицо, шея, тело (живот, бёдра, ягодицы)',
  },
  {
    title: 'Фототерапия акне',
    href: '/uslugi/apparatnaya-cosmetologia/fototerapiya-akne/',
    image: '/images/services/06.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: [ 'ugrevaya-syp', 'ugrevaya-bolezn', 'pryschi', 'ubrat-postakne', 'rubcy', 'suzit-pory', 'tusclyi-cvet-lica', ], 
    // SEO-данные:
    description: 'Лечение воспалительных элементов акне импульсным светом. Подавляет активность бактерий, уменьшает покраснения и нормализует выработку кожного сала.',
    price: '1000',
    duration: 'PT20M',
    bodyLocation: 'Лицо (лоб, щёки, подбородок)',
  },
  {
    title: 'Инвазивный RF-лифтинг',
    href: '/uslugi/apparatnaya-cosmetologia/invazivnyj-rf-lifting/',
    image: '/images/services/07.jpg',
    direction: 'apparatnaya-cosmetologia',
    problems: [ 'dryanlost', 'dryablost', 'morshiny', 'ubrat-morsciny', 'oval-lica', 'uluchit-oval-lica', 'ubrat-podborodok', 'podtyanut-podborodok', 'meshki-glaza', 'rubcy', 'ubrat-postakne', 'ubrat-suhost', 'suzit-pory', 'ubrat-pyatna', 'podtyanut-lico', 'podtyanut-kozhu', 'podtyanut-vokrug-glaz', 'korreczia-nosogubki', ],
    // SEO-данные:
    description: 'Микроигольчатое радиочастотное воздействие на глубокие слои кожи. Запускает синтез коллагена, подтягивает овал, уменьшает морщины и улучшает текстуру кожи.',
    price: '10000',
    duration: 'PT60M',
    bodyLocation: 'Лицо, шея, область вокруг глаз',
  },

  // ================= ИНЪЕКЦИОННАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Биоревитализация',
    href: '/uslugi/ineczionnaya-cosmetologia/biorevitalizacia/',
    image: '/images/services/02.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'uvlazhnit', 'ubrat-suhost', 'morshiny', 'ubrat-morsciny', 'dryanlost', 'dryablost', 'oval-lica', 'uluchit-oval-lica', 'tusclyi-cvet-lica', 'ubrat-postakne', 'ubrat-pyatna', 'korreczia-nosogubki', 'morshiny-vokrug-glaz', 'osvezhit', ],
    diseases: ['korrekzia-morscin', 'suhost-kogi', 'pyatna','nosogubnie-skladki'],
    // SEO-данные:
    description: 'Инъекционное введение гиалуроновой кислоты для глубокого увлажнения и восстановления кожи. Устраняет сухость, повышает тургор и разглаживает мелкие морщины.',
    price: '10500',
    duration: 'PT45M',
    bodyLocation: 'Лицо, шея, декольте, кисти рук',
  },
  {
    title: 'Мезотерапия',
    href: '/uslugi/ineczionnaya-cosmetologia/mezoterapia/',
    image: '/images/services/08.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'ubrat-pyatna', 'oval-lica', 'uluchit-oval-lica', 'morshiny', 'ubrat-morsciny', 'dryanlost', 'dryablost', 'ubrat-podborodok', 'podtyanut-podborodok', 'snyatie-otechnosti', 'otechnost', 'udalit-rosazea', 'ubrat-suhost', 'ugrevaya-bolezn', 'ugrevaya-syp', 'pryschi', 'ubrat-postakne', 'tusclyi-cvet-lica', 'rubcy', 'korreczia-nosogubki', 'morshiny-vokrug-glaz', 'suzit-pory', 'podtyanut-lico', 'osvezhit', 'pastoznost', ],
    diseases: ['korrekzia-morscin', 'suhost-kogi', 'komedons','pyatna','nosogubnie-skladki'],
    // SEO-данные:
    description: 'Внутрикожные микроинъекции витаминных коктейлей для питания и восстановления кожи. Улучшает цвет лица, уменьшает пигментацию и повышает упругость.',
    price: '3000',
    duration: 'PT30M',
    bodyLocation: 'Лицо, шея, декольте, волосистая часть головы',
  },
  {
    title: 'Биорепарация',
    href: '/uslugi/ineczionnaya-cosmetologia/bioreparazia/',
    image: '/images/services/10.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'morshiny', 'ubrat-morsciny', 'dryanlost', 'dryablost', 'ubrat-suhost', 'uvlazhnit', 'ubrat-pyatna', 'suzit-pory', 'ubrat-postakne', 'rubcy', 'meshki-glaza', 'morshiny-vokrug-glaz', 'tusclyi-cvet-lica', 'osvezhit', 'korreczia-nosogubki', ],
    diseases: ['suhost-kogi','pyatna','nosogubnie-skladki'],
    // SEO-данные:
    description: 'Инъекции биорепарантов для восстановления структуры кожи и стимуляции собственных клеток. Разглаживает морщины, улучшает тон и уменьшает следы постакне.',
    price: '15000',
    duration: 'PT40M',
    bodyLocation: 'Лицо, шея, декольте, область вокруг глаз',
  },
  {
    title: '3D-моделирование лица',
    href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika/',
    image: '/images/services/14.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'oval-lica', 'uluchit-oval-lica', 'ubrat-podborodok', 'podtyanut-podborodok', 'korreczia-nosogubki', 'morshiny', 'ubrat-morsciny', 'podtyanut-sheki', 'podtyanut-lico', 'dryanlost', 'dryablost', 'omolodit', ],
    diseases: ['korrekzia-morscin','oval-liza','nosogubnie-skladki'],
    // SEO-данные:
    description: 'Контурная пластика филлерами для восстановления объёмов и моделирования овала лица. Корректирует носогубные складки, скулы и подбородок.',
    price: '15500',
    duration: 'PT45M',
    bodyLocation: 'Лицо (скулы, подбородок, носогубные складки)',
  },
  {
    title: 'Бланширование',
    href: '/uslugi/ineczionnaya-cosmetologia/blanshirovanie/',
    image: '/images/services/15.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'morshiny', 'ubrat-morsciny', 'morshiny-vokrug-glaz', 'korreczia-nosogubki', 'dryanlost', 'podtyanut-kozhu', ],
    // SEO-данные:
    description: 'Инъекционное разглаживание поверхностных морщин и заломов с помощью мягких филлеров. Убирает кисетные морщины и подтягивает кожу без операции.',
    price: '3000',
    duration: 'PT30M',
    bodyLocation: 'Лицо (область вокруг рта, щёки, лоб)',
  },
  {
    title: 'Интралипотерапия',
    hoverText: 'Липолитики для лица и тела',
    href: '/uslugi/ineczionnaya-cosmetologia/intralipoterapia/',
    image: '/images/services/16.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'ubrat-podborodok', 'podtyanut-podborodok', 'podtyanut-zhivot', 'podtyanut-yagodicy', 'podtyanut-ruki', 'oval-lica', 'uluchit-oval-lica', 'podtyanut-sheki', 'omolodit', ],
    diseases: ['oval-liza'],
    // SEO-данные:
    description: 'Инъекции липолитиков для разрушения локальных жировых отложений. Уменьшает второй подбородок, живот и бёдра, моделируя контуры тела.',
    price: '3000',
    duration: 'PT30M',
    bodyLocation: 'Лицо (подбородок), тело (живот, бёдра, ягодицы, руки)',
  },
  {
    title: 'Нитевой лифтинг',
    href: '/uslugi/nitevoi-lifting/',
    image: '/images/services/09.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'podtyanut-lico', 'podtyanut-kozhu', 'oval-lica', 'uluchit-oval-lica', 'podtyanut-sheki', 'podtyanut-podborodok', 'ubrat-podborodok', 'korreczia-nosogubki', 'morshiny', 'ubrat-morsciny', 'dryanlost', 'dryablost', 'podtyanut-vokrug-glaz', 'morshiny-vokrug-glaz', ],
    diseases: ['korrekzia-morscin','oval-liza','nosogubnie-skladki'],
    // SEO-данные:
    description: 'Армирование кожи рассасывающимися нитями для создания каркаса и подтяжки. Возвращает чёткий овал лица, уменьшает брыли и носогубные складки.',
    price: '40000',
    duration: 'PT45M',
    bodyLocation: 'Лицо (овал, щёки, брови), шея',
  },
  {
    title: 'Контурная пластика губ',
    href: '/uslugi/ineczionnaya-cosmetologia/konturnaya-plastika-gub/',
    image: '/images/services/11.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'tonkie-guby', 'assimetriya-gub', 'opushchenie-ugolkov-rta', 'suhost-gub', 'ubrat-morsciny', 'korreczia-nosogubki', ],
    diseases: ['objem-gub'],
    // SEO-данные:
    description: 'Увеличение объёма и коррекция формы губ филлерами на основе гиалуроновой кислоты. Устраняет асимметрию, сухость и поднимает уголки рта.',
    price: '15500',
    duration: 'PT30M',
    bodyLocation: 'Губы, периоральная область',
  },
  {
    title: 'Ботулинотерапия',
    hoverText: 'Коррекция морщин ботулотоксином',
    href: '/uslugi/ineczionnaya-cosmetologia/botox/',
    image: '/images/services/12.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'morshiny', 'ubrat-morsciny', 'morshiny-vokrug-glaz', 'korreczia-nosogubki', ],
    diseases: ['korrekzia-morscin', 'komedons'],
    // SEO-данные:
    description: 'Инъекции ботулотоксина для расслабления мимических мышц. Разглаживает морщины лба, межбровья и «гусиные лапки», предотвращая их углубление.',
    price: '100',
    duration: 'PT20M',
    bodyLocation: 'Лицо (лоб, межбровье, область вокруг глаз)',
  },
  {
    title: 'PRP-терапия',
    href: '/uslugi/ineczionnaya-cosmetologia/plazmoterapia/',
    image: '/images/services/13.jpg',
    direction: 'ineczionnaya-cosmetologia',
    problems: [ 'omolodit', 'morshiny', 'ubrat-morsciny', 'rubcy', 'ubrat-postakne', 'ubrat-suhost', 'uvlazhnit', 'tusclyi-cvet-lica', 'osvezhit', 'dryanlost', 'dryablost', ],
    diseases: ['komedons'],
    // SEO-данные:
    description: 'Инъекции обогащённой тромбоцитами плазмы для стимуляции регенерации кожи. Улучшает текстуру, уменьшает рубцы и замедляет возрастные изменения.',
    price: '5000',
    duration: 'PT45M',
    bodyLocation: 'Лицо, шея, декольте, волосистая часть головы',
  },
  {
    title: 'Лечение гипергидроза',
    href: '/uslugi/esteticheskaya-cosmetologia/hyperhydrosis/',
    image: '/images/services/17.jpg',
    direction: ['ineczionnaya-cosmetologia', 'esteticheskaya-cosmetologia'],
    problems: ['ghyperhidroz'],
    // SEO-данные:
    description: 'Инъекции ботулотоксина в зоны повышенного потоотделения. Блокирует передачу нервных импульсов к потовым железам, снижая потоотделение на 6–12 месяцев.',
    price: '8000',
    duration: 'PT30M',
    bodyLocation: 'Подмышечные впадины, ладони, стопы',
  },

  // ================= ЛАЗЕРНАЯ КОСМЕТОЛОГИЯ =================
  {
    title: 'Лазерная эпиляция',
    hoverText: 'Александритовый лазер',
    href: '/uslugi/lazernaya-cosmetologia/epilyacziya/',
    image: '/images/services/18.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['hegelat-volosy'],
    // SEO-данные:
    description: 'Удаление нежелательных волос лазерным излучением. Разрушает фолликулы на глубине, обеспечивая стойкий результат на любых участках тела.',
    price: '1000',
    duration: 'PT30M',
    bodyLocation: 'Лицо, ноги, руки, подмышечные впадины, зона бикини, спина, грудь',
  },
  {
    title: 'Фотоомоложение',
    href: '/uslugi/lazernaya-cosmetologia/fotoomolozhenie/',
    image: '/images/services/19.jpg',
    direction: ['lazernaya-cosmetologia', 'apparatnaya-cosmetologia'],
    problems: [ 'ubrat-pyatna', 'morshiny', 'ubrat-morsciny', 'dryanlost', 'dryablost', 'oval-lica', 'uluchit-oval-lica', 'udalit-rosazea', 'udalit-sosud-star', 'ugrevaya-bolezn', 'ugrevaya-syp', 'ubrat-postakne', 'suzit-pory', 'tusclyi-cvet-lica', 'osvezhit', 'morshiny-vokrug-glaz', ],
    // SEO-данные:
    description: 'Омоложение кожи импульсным светом. Уменьшает пигментацию и сосудистые звёздочки, выравнивает тон и улучшает текстуру без длительной реабилитации.',
    price: '3000',
    duration: 'PT30M',
    bodyLocation: 'Лицо, шея, декольте, кисти рук',
  },
  {
    title: 'Фотоэпиляция',
    href: '/uslugi/lazernaya-cosmetologia/fotoepilyacziya/',
    image: '/images/services/24.jpg',
    direction: ['lazernaya-cosmetologia', 'apparatnaya-cosmetologia'],
    problems: ['hegelat-volosy'],
    // SEO-данные:
    description: 'Удаление волос импульсным светом высокой интенсивности. Воздействует на меланин в фолликуле, сокращая количество волос на лице и теле.',
    price: '1000',
    duration: 'PT20M',
    bodyLocation: 'Лицо, ноги, руки, подмышечные впадины, зона бикини, тело',
  },
  {
    title: 'Карбоновый пилинг',
    href: '/uslugi/lazernaya-cosmetologia/karbonovyj-piling/',
    image: '/images/services/20.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: [ 'ochistit', 'suzit-pory', 'ugrevaya-syp', 'ugrevaya-bolezn', 'pryschi', 'ubrat-pyatna', 'morshiny', 'ubrat-morsciny', 'dryanlost', 'dryablost', 'tusclyi-cvet-lica', 'ubrat-postakne', 'rubcy', 'osvezhit', ],
    // SEO-данные:
    description: 'Лазерное очищение кожи с наноуглеродной маской. Глубоко очищает поры, уменьшает жирность, выравнивает рельеф и сужает поры.',
    price: '5000',
    duration: 'PT30M',
    bodyLocation: 'Лицо (Т-зона, щёки, подбородок)',
  },
  {
    title: 'Удаление татуировок',
    href: '/uslugi/lazernaya-cosmetologia/udalenie-tatuirovok/',
    image: '/images/services/21.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['udalit-tatu'],
    // SEO-данные:
    description: 'Лазерное разрушение пигмента татуировки на микрочастицы. Постепенно выводит краситель из кожи, не повреждая окружающие ткани.',
    price: '1000',
    duration: 'PT30M',
    bodyLocation: 'Любые участки кожи с татуировкой',
  },
  {
    title: 'Удаление мелких сосудов',
    hoverText: 'Удаление сосудистых звездочек',
    href: '/uslugi/lazernaya-cosmetologia/udalenie-melkih-sosudov/',
    image: '/images/services/22.jpg',
    direction: ['lazernaya-cosmetologia', 'apparatnaya-cosmetologia'],
    problems: ['zazhivlenie', 'reabilitaciya', 'snyatie-otechnosti'],
    // SEO-данные:
    description: 'Лазерная коагуляция расширенных капилляров и сосудистых звёздочек. Устраняет купероз и сосудистые сеточки на лице и теле.',
    price: '1000',
    duration: 'PT20M',
    bodyLocation: 'Лицо (нос, щёки), тело (ноги)',
  },
  {
    title: 'Удаление перманентного макиияжа',
    href: '/uslugi/lazernaya-cosmetologia/udalenie-permanentnogo-makiyazha-lazerom/',
    image: '/images/services/23.jpg',
    direction: 'lazernaya-cosmetologia',
    problems: ['udalit-sosud-star', 'udalit-rosazea', 'snyatie-otechnosti'],
    // SEO-данные:
    description: 'Лазерное осветление и удаление пигмента перманентного макияжа. Разрушает краситель в коже, возвращая естественный вид бровям, губам и векам.',
    price: '1000',
    duration: 'PT20M',
    bodyLocation: 'Брови, губы, веки (зоны перманентного макияжа)',
  },

  // ================= ЭСТЕТИЧЕСКАЯ КОСМЕТОЛОГИЯ (Уходовые) =================
  {
    title: 'Косметологическая чистка лица',
    href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/',
    image: '/images/services/25.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: [ 'ochistit', 'suzit-pory', 'ugrevaya-syp', 'ugrevaya-bolezn', 'pryschi', 'ubrat-postakne', 'tusclyi-cvet-lica', ],
    diseases: ['komedons'],
    // SEO-данные:
    description: 'Глубокая механическая и аппаратная чистка лица. Удаляет загрязнения из пор, комедоны и избыток себума, улучшая рельеф и цвет кожи.',
    price: '4500',
    duration: 'PT60M',
    bodyLocation: 'Лицо, шея, декольте',
  },
  {
    title: 'Химические пилинги',
    href: '/uslugi/esteticheskaya-cosmetologia/pilingi/',
    image: '/images/services/26.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: [ 'ochistit', 'omolodit', 'osvezhit', 'morshiny', 'ubrat-morsciny', 'ubrat-pyatna', 'ubrat-postakne', 'ugrevaya-bolezn', 'ugrevaya-syp', 'suzit-pory', 'dryanlost', 'dryablost', 'rubcy', 'tusclyi-cvet-lica', 'pryschi', ],
    diseases: ['korrekzia-morscin', 'komedons','pyatna'],
    // SEO-данные:
    description: 'Химическое отшелушивание поверхностных слоёв кожи кислотами. Обновляет рельеф, уменьшает пигментацию, постакне и мелкие морщины.',
    price: '3000',
    duration: 'PT30M',
    bodyLocation: 'Лицо, шея, декольте, кисти рук',
  },
  {
    title: 'Чистка лица COMODEX',
    href: '/uslugi/esteticheskaya-cosmetologia/chistka-liza/chistka-liza-comodex/',
    image: '/images/services/27.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: [ 'ochistit', 'suzit-pory', 'ugrevaya-bolezn', 'ugrevaya-syp', 'pryschi', 'ubrat-postakne', 'tusclyi-cvet-lica', 'osvezhit', 'rubcy', ],
    // SEO-данные:
    description: 'Комбинированная чистка по протоколу Comodex для проблемной кожи. Глубоко очищает поры, уменьшает воспаления и корректирует следы постакне.',
    price: '4500',
    duration: 'PT90M',
    bodyLocation: 'Лицо (Т-зона, щёки, подбородок)',
  },
  {
    title: 'Уходовые процедуры',
    hoverText: 'Профессиональные уходовые процедуры для лица и тела',
    href: '/uslugi/esteticheskaya-cosmetologia/uhod/',
    image: '/images/services/28.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: [ 'morshiny', 'ubrat-morsciny', 'dryanlost', 'dryablost', 'podtyanut-lico', 'podtyanut-kozhu', 'ubrat-pyatna', 'udalit-rosazea', 'udalit-sosud-star', 'ugrevaya-bolezn', 'ugrevaya-syp', 'pryschi', 'ubrat-postakne', 'ubrat-suhost', 'uvlazhnit', 'suzit-pory', 'tusclyi-cvet-lica', 'osvezhit', 'snyatie-otechnosti', 'otechnost', 'pastoznost', 'morshiny-vokrug-glaz', 'korreczia-nosogubki', ],
    diseases: ['suhost-kogi', 'komedons'],
    // SEO-данные:
    description: 'Профессиональные уходовые программы для лица и тела. Подбираются под тип кожи, решают задачи увлажнения, очищения, лифтинга и улучшения тона.',
    price: '1000',
    duration: 'PT60M',
    bodyLocation: 'Лицо, шея, декольте, тело',
  },
  {
    title: 'Криотерапия',
    hoverText: 'Криотерапия жидким азотом',
    href: '/uslugi/esteticheskaya-cosmetologia/krioterapia/',
    image: '/images/services/29.jpg',
    direction: 'esteticheskaya-cosmetologia',
    problems: [ 'ugrevaya-bolezn', 'ugrevaya-syp', 'pryschi', 'udalit-rosazea', 'alopeciya', 'dryanlost', 'dryablost', 'morshiny', 'ubrat-morsciny', 'suzit-pory', 'snyatie-otechnosti', 'technost', ],
    diseases: ['komedons'],
    // SEO-данные:
    description: 'Воздействие жидким азотом для сужения сосудов и активизации обмена веществ. Уменьшает воспаления, отёчность и повышает тонус кожи.',
    price: '1500',
    duration: 'PT15M',
    bodyLocation: 'Лицо, шея, волосистая часть головы',
  },
  {
    title: 'Комплексное лечение акне',
    href: '/uslugi/esteticheskaya-cosmetologia/ugrevaya-bolezn/',
    image: '/images/services/30.jpg',
    direction: ['dermatologiya', 'esteticheskaya-cosmetologia'],
    problems: [ 'ugrevaya-syp', 'ugrevaya-bolezn', 'pryschi', 'ubrat-postakne', 'rubcy', ],
    // SEO-данные:
    description: 'Комплексная терапия акне с использованием аппаратных и уходовых методик. Устраняет воспаления, нормализует работу сальных желез и предотвращает рубцы.',
    price: '4500',
    duration: 'PT45M',
    bodyLocation: 'Лицо, спина, грудь',
  },

  // ================= ТРИХОЛОГИЯ =================
  {
    title: 'PRP-терапия для волос',
    href: '/uslugi/trihologia/prp-terapiya/',
    image: '/images/services/33.jpg',
    direction: 'trihologia',
    problems: ['alopeciya'],
    // SEO-данные:
    description: 'Инъекции плазмы, обогащённой тромбоцитами, в кожу головы. Стимулирует кровообращение и пробуждает спящие фолликулы, уменьшая выпадение волос.',
    price: '5000',
    duration: 'PT45M',
    bodyLocation: 'Волосистая часть головы',
  },
  {
    title: 'Мезотерапия головы',
    hoverText: 'Мезотерапия волосистой части головы',
    href: '/uslugi/trihologia/mezoterapiya-dlya-volos/',
    image: '/images/services/34.jpg',
    direction: 'trihologia',
    problems: ['alopeciya'],
    // SEO-данные:
    description: 'Внутрикожные инъекции витаминных коктейлей в кожу головы. Улучшает питание фолликулов, укрепляет корни и стимулирует рост волос.',
    price: '5000',
    duration: 'PT30M',
    bodyLocation: 'Волосистая часть головы',
  },
  {
    title: 'Трихокопия',
    href: '/uslugi/trihologia/trihoskopiya/',
    image: '/images/services/32.jpg',
    direction: 'trihologia',
    problems: ['alopeciya'],
    // SEO-данные:
    description: 'Компьютерная диагностика состояния волос и кожи головы с многократным увеличением. Позволяет оценить плотность, толщину волос и выявить причины выпадения.',
    price: '5000',
    duration: 'PT30M',
    bodyLocation: 'Кожа головы (лобная, теменная, затылочная зоны)',
  },

  // ================= ДЕРМАТОЛОГИЯ =================
  {
    title: 'Дерматоскопия',
    href: '/uslugi/dermatologiya/dermatoskopiya/',
    image: '/images/services/31.jpg',
    direction: 'dermatologiya',
    problems: ['diagnostika-novoobrazovaniy', 'melanoma', 'rodinki'],
    // SEO-данные:
    description: 'Исследование новообразований кожи с помощью дерматоскопа. Позволяет оценить структуру родинок и заподозрить меланому на ранней стадии.',
    price: '5000',
    duration: 'PT20M',
    bodyLocation: 'Кожа всего тела (по показаниям)',
  },

  // ================= КОРРЕКЦИЯ ФИГУРЫ =================
  {
    title: 'Антицеллюлитная инъекционная косметология',
    href: '/uslugi/korrektsiya-figury/anticellyulitnaya-kosmetologiya/',
    image: '/images/services/35.jpg',
    direction: 'korrektsiya-figury',
    problems: [ 'podtyanut-zhivot', 'podtyanut-yagodicy', 'podtyanut-kozhu', 'dryanlost', 'dryablost', 'snyatie-otechnosti', 'technost', 'rubcy', ],
    // SEO-данные:
    description: 'Инъекционные методики против целлюлита и локальных жировых отложений. Улучшает микроциркуляцию, уменьшает «апельсиновую корку» и подтягивает кожу.',
    price: '10000',
    duration: 'PT30M',
    bodyLocation: 'Живот, бёдра, ягодицы, руки',
  },
  {
    title: 'Медицинский массаж',
    href: '/blog/massage/',
    image: '/images/services/36.jpg',
    direction: 'korrektsiya-figury',
    problems: [ 'posle-operacii', 'reabilitaciya-posle-travm', 'bolevoy-sindrom', 'myshechnye-spazmy', 'osteohondroz', 'snyatie-otechnosti', 'technost', ],
    // SEO-данные:
    description: 'Лечебный массаж по медицинским показаниям. Снимает мышечные спазмы и болевой синдром, ускоряет реабилитацию после травм и операций.',
    price: '3000',
    duration: 'PT45M',
    bodyLocation: 'Спина, шея, поясница, конечности (по назначению врача)',
  },

];

// Хелпер: получить услуги по направлению (с поддержкой массивов)
export const getServicesByDirection = (slug: string): ServiceItem[] =>
  allServices.filter((s) => {
    if (Array.isArray(s.direction)) {
      return s.direction.includes(slug);
    }
    return s.direction === slug;
  });