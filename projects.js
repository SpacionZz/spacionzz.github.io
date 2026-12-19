// Preview width and height, then optional full-size width and file extension.
const frameSizes = {
  mancars: [[1800,1280,2880],[1800,1280,2880],[1800,1280,2880],[1800,2620,2880],
            [1800,3854,2880],[1800,2771,2880],[1800,2471,2880],[1800,3706,2170,'webp'],
            [1800,1096],[1800,1380,3680,'webp'],[1800,1199,3680,'webp'],[1800,976,2966]],
  pulse: Array(4).fill([1800,1280,2880]),
  golden: [...Array(4).fill([1800,1078,2078]),[1643,1245,1643]],
  investify: Array(6).fill([1800,1280,2880]),
  thailand: [[1800,1350],[1800,1350],[1800,1350],[1800,1350],[1434,4100],[1434,4100]],
  forma: [[735,927],[539,781],[789,628],[662,1425],[723,1315],[550,583],[805,1514],
          [900,1125],[900,1125],[900,1125],[827,932],[708,685],[4930,7355]]
    .flatMap(([desktop, mobile]) => [[1440,desktop,2160,'png'],[520,mobile,780,'png']])
};

// Desktop and mobile screenshots share a section title and design rationale.
const formaScreens = [
  ['Первый экран','First impression',
    'Тем, кто выбирает уход, я предложил начать с расчёта. Для тех, кто уже определился, оставил запись в шапке. На телефоне основную кнопку перенёс под машину.',
    'The main action leads to an estimate. Returning visitors can jump straight to booking from the header. On phones, I placed the main button just below the car.'],
  ['Услуги и цены','Services and pricing',
    'На карточке видна начальная цена. Нажатие на плюс открывает этапы и срок работ. Все цены для трёх классов авто можно сравнить в одной таблице.',
    'Each card shows a starting price. The plus button reveals the steps and duration. One price list compares all three vehicle classes.'],
  ['До и после','Before and after',
    'Я совместил кадры по контуру фары. Когда двигаешь разделитель, видно, как меняются блики на лаке. Сравнением можно управлять и с клавиатуры.',
    'I lined up the shots along the headlight so the changing reflections stand out. The divider works with a pointer, touch or the keyboard.'],
  ['Примеры работ','Project gallery',
    'В карточке Porsche можно посмотреть, какие части кузова защитили плёнкой. Кнопка переносит весь набор услуг и класс авто в калькулятор.',
    'The Porsche project shows which panels received protective film. One button sends the selected services and vehicle class to the calculator.'],
  ['Калькулятор','Estimate',
    'Класс автомобиля выбирают один, а услуг может быть несколько. Поэтому для класса я использовал силуэты с рамкой, для услуг — галочки. Сумма обновляется сразу.',
    'Only one vehicle class can be selected, but visitors can combine services. I used outlined silhouettes for the class and checkboxes for services. The estimate updates instantly.'],
  ['Отзывы','Customer reviews',
    'Рядом с именем указана модель машины. На широком экране помещаются три отзыва, на телефоне один. Автопрокрутку я не использовал, чтобы не прерывать чтение.',
    'Each review includes the vehicle model. Three reviews fit on desktop, one on mobile. The carousel stays still until the reader chooses to move on.'],
  ['Запись и контакты','Booking and contacts',
    'Из калькулятора в форму попадают услуги и предварительная сумма. Если открыть запись сразу, можно выбрать осмотр. После проверки поля доступны для редактирования.',
    'The form carries over the selected services and price estimate. Visitors who skip the calculator can request an inspection. The details remain editable after validation.'],
  ['Состав услуги','Service details'], ['Прайс-лист','Price list'],
  ['Проект Porsche 911','Porsche 911 project'], ['Запись с расчётом','Booking with an estimate'],
  ['Проверка заявки','Request summary'], ['Вся страница','Full page']
];

// The first four frames are the UX/UI study. Rows group the mockups that follow.
const projects = [
  {
    id: 'mancars', name: ['ManCars', 'ManCars'], kind: ['Веб-дизайн', 'Web design'],
    sector: ['Аренда авто', 'Car rental'],
    intro: ['Аренда премиальных автомобилей — от выбора модели до заявки на бронь.', 'A premium car rental experience, from browsing the fleet to requesting a booking.'],
    story: ['На примере Li Auto L9 я собрал путь арендатора. Из каталога он попадает в карточку автомобиля, сравнивает характеристики, читает условия и отправляет заявку. Условия аренды я вынес в отдельные блоки над кнопкой бронирования.', 'I used the Li Auto L9 to map out a rental journey. From the catalogue, drivers open the car details, compare specifications, review the terms and request a booking. I placed the rental terms in short blocks just above the booking button.'],
    demo: ['Карточка Li Auto L9 на четырёх устройствах. Выбери экран и рассчитай стоимость аренды.', 'Explore the Li Auto L9 across four devices and estimate the rental cost.'],
    rows: [2, 2, 2, 2],
    frames: [
      [4,'Задача и контекст','Project brief','Концепт в Figma. На примере одной модели показан полный путь от каталога до заявки.','A concept designed in Figma. A single vehicle illustrates the journey from browsing to a booking request.'],[5,'Путь арендатора и вайрфреймы','Rental journey and wireframes','После просмотра характеристик пользователь видит условия аренды. Один призыв к действию ведёт к заявке.','After reviewing the specifications, the driver sees the rental terms. A single booking action leads to the request.'],
      [6,'Визуальная система','Visual system','Шрифт Jost, синие акценты и набор компонентов объединяют каталог, вкладки и плитки характеристик.','Jost typography, blue accents and shared components connect catalogue cards, tabs and specification tiles.'],[7,'Адаптивные макеты','Responsive layouts','На телефоне фото и характеристики выстраиваются в колонку. Условия и бронирование сохраняют приоритет на каждом экране.','On mobile, the photo and specifications stack vertically. Rental terms and booking stay prominent on every screen.'],
      [12,'Первый экран','Home page hero'],[1,'Карточка автомобиля на двух экранах','Car details on two screens'],
      [2,'Каталог автомобилей','Fleet catalogue'],[3,'Главная страница','Landing page'],
      [8,'Карточка на телефоне','Mobile car details'],
      [9,'Каталог на ноутбуке','Desktop catalogue'],[10,'Характеристики на планшете','Tablet specifications'],
      [11,'Характеристики на ноутбуке','Desktop specifications']
    ]
  },
  {
    id: 'pulse', name: ['Pulse', 'Pulse'], kind: ['Мобильный UI', 'Mobile UI'], sector: ['Музыка', 'Music'],
    intro: ['Музыкальный плеер с подборками, плейлистами и быстрым доступом к любимым трекам.', 'A music player built around discovery, playlists and easy access to favourite tracks.'],
    story: ['В тёмном интерфейсе цвет задают обложки альбомов. Крупные плитки помогают выбрать подборку, а компактный список треков оставляет место для названия и исполнителя.', 'Album artwork brings colour to the dark interface. Large tiles make collections easy to browse, while compact track rows leave room for both the title and the artist.'],
    demo: ['От поиска по звуку до плеера. Исследуй приложение и послушай короткое демо.', 'From sound search to playback. Explore the app and listen to a short demo.'],
    rows: [2,2],
    frames: [
      ['brief','Задача и контекст','Project brief','Как объединить поиск новой музыки и быстрый доступ к любимым трекам.','Bringing new music and familiar favourites together.'],
      ['flow','Поиск по звуку','Sound search','От кнопки в строке поиска до экрана найденной композиции.','From the waveform in the search bar to the track screen.'],
      ['ui','Визуальная система','Visual system','Обложки различают подборки, а малиновый цвет выделяет управление плеером.','Cover art distinguishes collections. Raspberry highlights playback controls.'],
      ['detail','Библиотека и плейлист','Library and playlist','Сетка помогает узнать подборку по обложке. В списке удобнее искать по названию.','Recognise a collection by its cover, then scan track names in a list.'],
      [2,'Подборки и библиотека','Collections and library'],[1,'Главный экран и рекомендации','Home and recommendations'],[3,'Плеер и избранное','Player and favourites'],[4,'Плейлист и список треков','Playlist and track list']]
  },
  {
    id: 'golden', name: ['Golden Shop','Golden Shop'], kind: ['Мобильный UI','Mobile UI'], sector: ['Интернет-магазин','E-commerce'],
    intro: ['Мобильный магазин одежды и обуви с тёплой палитрой и крупными карточками товаров.', 'A mobile fashion shop with a warm palette and prominent product cards.'],
    story: ['В поиске сразу видны цена и доступные размеры. В карточке кроссовок я собрал размер, количество и кнопку корзины в одном месте. Перед оплатой покупатель может проверить состав заказа и увидеть, как доставка влияет на итог.', 'Search results show prices and available sizes at a glance. I grouped the size selector, quantity and cart button at the bottom of the product screen. Before paying, shoppers can review their order and see how delivery affects the total.'],
    demo: ['От поиска до оплаты · Интерактивный сценарий','From search to payment · Interactive demo'],
    rows: [2, 3],
    frames: [
      ['brief','Задача и контекст','Project brief','Покупателю важно увидеть наличие нужного размера ещё в каталоге.','Shoppers want to check size availability while browsing.'],
      ['flow','Сценарий покупки','Shopping journey','Одна пара кроссовок проходит через поиск, выбор размера, корзину и оплату.','Follow one pair from search through size selection, cart and payment.'],
      ['ui','Визуальная система','Visual system','Тёплый фон объединяет фотографии, золотой акцент выделяет цены и кнопки.','A warm backdrop unifies the photography. Gold highlights prices and actions.'],
      ['detail','Оформление заказа','Checkout','Стоимость доставки и итог видны до перехода к оплате.','The cart shows the delivery cost and total before checkout.'],
      [1,'Витрина магазина','Storefront'],[2,'Каталог и карточка товара','Catalogue and product details'],[3,'Корзина и оформление','Cart and checkout'],[4,'Выбор города','City selection'],[5,'Мобильный интерфейс','Mobile interface']]
  },
  {
    id: 'investify', name: ['Investify','Investify'], kind: ['Мобильный UI','Mobile UI'], sector: ['Финтех','Fintech'],
    intro: ['Инвестиционный портфель, баланс и динамика активов в одном мобильном интерфейсе.', 'A mobile dashboard for a portfolio, account balance and asset performance.'],
    story: ['Баланс занимает верхнюю часть экрана, ниже — портфель из отдельных карточек. На экране актива график и переключатели периода помогают проследить изменения стоимости.', 'The balance sits at the top of the dashboard, with holdings arranged in cards below. An asset detail view pairs a chart with time ranges to show how its value changes.'],
    demo: ['Открой карточку Li Auto в портфеле и сравни два состояния графика.', 'Open Li Auto in the portfolio and compare two chart views.'],
    rows: [2,2,2],
    frames: [
      ['brief','Задача и контекст','Project brief','Баланс и состав портфеля читаются на разных уровнях одного экрана.','A single screen separates the balance from individual holdings.'],
      ['flow','От обзора к деталям','From overview to detail','Два пути к карточке компании — из портфеля и из недавних просмотров.','A holding opens from either the portfolio or recently viewed items.'],
      ['ui','Визуальная система','Visual system','Монохромная основа, цветовые акценты и единая структура карточек.','A monochrome base, colour accents and consistent card layouts.'],
      ['detail','Периоды графика','Chart intervals','При смене периода название, цена и переключатель сохраняют свои позиции.','Name, price and interval control stay in place when the chart changes.'],
      [6,'Обзор портфеля','Portfolio overview'],[2,'Баланс и активы','Balance and holdings'],[3,'Динамика актива','Asset performance'],[5,'Список активов','Asset list'],[1,'Настройки приложения','App settings'],[4,'Экран запуска','Launch screen']]
  },
  {
    id: 'thailand', name: ['Таиланд и Турция','Thailand & Turkey'], kind: ['Веб-дизайн','Web design'], sector: ['Путешествия','Travel'],
    intro: ['Сайт авторских путешествий по Таиланду и Турции с картой маршрута и расписанием походов.', 'A travel site for guided trips in Thailand and Turkey, with a route map and a hiking schedule.'],
    story: ['Полноэкранные фотографии открывают разделы путеводителя. Карта маршрута и короткие текстовые блоки сменяются расписанием походов на фоне пейзажа. На телефоне эта история складывается в одну колонку.', 'Full-width photography opens each part of the guide. A route map and short passages lead into a hiking schedule set against a landscape. On mobile, the story unfolds in a single column.'],
    demo: ['Выбери обложку путешествия и пролистай путеводитель до расписания походов.', 'Switch the destination cover and explore the guide down to the hiking schedule.'],
    rows: [2,2,2],
    frames: [
      ['brief','Задача и контекст','Project brief','Пейзаж знакомит с направлением, карта и календарь помогают спланировать поездку.','Landscapes introduce the destination. A map and calendar support planning.'],
      ['flow','Структура путеводителя','Guide structure','От обложки через карту и знакомство с проводниками к датам походов.','From the cover to a route map, guide profiles and hiking dates.'],
      ['ui','Визуальная система','Visual system','Крупные названия и даты задают ритм длинной странице.','Oversized names and dates anchor a long scroll.'],
      ['detail','Адаптивные макеты','Responsive layouts','На узком экране карта и описание выстраиваются в одну колонку.','The map and description stack vertically on narrow screens.'],
      [3,'Путеводитель на телефоне','Mobile guide'],[2,'Расписание походов на планшете','Hiking schedule on a tablet'],[1,'Карта маршрута','Route map'],[4,'Путеводитель на ноутбуке','Desktop guide'],[5,'Страница целиком','Full landing page'],[6,'Вариант первого экрана','Alternative opening layout']]
  },
  {
    id: 'forma', featured: true, name: ['FORMA Detailing', 'FORMA Detailing'],
    kind: ['Веб-дизайн', 'Web design'], sector: ['Детейлинг', 'Car detailing'],
    intro: ['Лендинг студии детейлинга со сравнением до и после, калькулятором и записью.',
      'A responsive detailing studio website with a before-and-after slider, live estimates and a booking form.'],
    demo: ['Концепт сайта для студии детейлинга в Петербурге. Переключись на «До и после» и проведи по фото, чтобы увидеть результат полировки.',
      'A website concept for a detailing studio in Saint Petersburg. Preview the two layouts or try the before-and-after slider.'],
    story: ['Я хотел, чтобы владелец машины мог оценить стоимость ухода ещё до звонка в студию. Для этого связал примеры работ с калькулятором. Например, можно взять набор услуг для Porsche 911 и поменять купе на кроссовер. Сумма изменится с 89 000 до 104 000 ₽, а выбор сохранится в форме записи.',
      'I wanted drivers to be able to estimate the cost of detailing before calling the studio. I connected the project gallery to the calculator. For example, visitors can take the Porsche 911 treatment and switch from a coupé to a crossover. The estimate changes from ₽89,000 to ₽104,000, and the form keeps their selection.'],
    frames: [
      ['brief','Задача и контекст','Project brief','Что важно узнать о студии на первом экране.','What drivers need to know at first glance.'],
      ['flow','От примера к записи','From project to booking','Как рассчитать цену такого же ухода для своего автомобиля.','Reusing a treatment and updating its price for a different car.'],
      ['ui','Цвет и компоненты','Colour and components','Как выделить действия на фоне тёмных фотографий.','Making actions stand out against dark photography.'],
      ['detail','Услуги на двух экранах','Services across devices','Как сохранить цены и названия в компактной сетке.','Keeping names and prices legible in a smaller grid.'],
      ...formaScreens.flatMap(([ru,en],i) => [
        [i*2+1,ru + ' · ПК',en + ' · Desktop'],
        [i*2+2,ru + ' · Телефон',en + ' · Mobile']
      ])
    ]
  }
];
