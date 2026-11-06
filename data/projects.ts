// Кейсы портфолио. Сами проекты вымышленные, но реалистичные.
// accentIndex — индекс градиентной палитры из lib/gradients.ts (0..7).
// Поля полного кейса (fullDescription, client, metrics, ...) заполнены
// для 4 сайтов под ключ — у них отдельные страницы /projects/[id].

import type { ServiceId } from "./services";

export interface Project {
  id: string;
  serviceId: ServiceId;
  title: string;
  summary: string;
  tags: string[];
  accentIndex: number;
  /** Путь к демо, встраиваемому в окно кейса (iframe); НЕ используется для навигации */
  demoUrl?: string;
  /** Полный текст кейса для отдельной страницы */
  fullDescription?: string;
  /** Заказчик */
  client?: string;
  /** Год реализации */
  year?: number;
  /** Стек технологий */
  stack?: string[];
  /** Метрики для блока «результат» */
  metrics?: { label: string; value: string }[];
  /** Итоговая фраза */
  result?: string;
}

export const PROJECTS: Project[] = [
  // ─── Сайты под ключ ──────────────────────────────────────────────
  {
    id: "nova-coffee",
    serviceId: "sites",
    title: "NOVA Coffee",
    demoUrl: "/works/nova-coffee/index.html",
    summary:
      "Сети кофеен нужен был единый витринный сайт → сделал лендинг с онлайн-меню, картой точек и бронью столиков; заявки пошли с органики.",
    tags: ["Next.js", "GSAP", "Tailwind", "Maps API"],
    accentIndex: 0,
    client: "Сеть кофеен «NOVA Coffee»",
    year: 2026,
    stack: ["Next.js 15", "GSAP ScrollTrigger", "Tailwind CSS", "Google Maps API", "Telegram API"],
    metrics: [
      { label: "Точек в сети", value: "12" },
      { label: "Заявок в месяц с сайта", value: "840+" },
      { label: "Конверсия в бронь", value: "3.2%" },
      { label: "Lighthouse", value: "98" },
    ],
    result: "Онлайн-меню и бронь увеличили долю заказов с сайта в 3 раза.",
    fullDescription: `Задача: сети кофеен нужен был единый витринный сайт, который бы объединил все 12 точек под одним брендом, показал меню с ценами и позволил бронировать столик онлайн.

Что сделал: сверстал лендинг на Next.js 15 с анимациями GSAP, добавил карту точек на Google Maps API, встроил онлайн-бронирование через Telegram-бота администратору. Сайт открывается за 0.8 сек, по PageSpeed — 98 баллов.

Результат: онлайн-меню и бронь увеличили долю заказов с сайта в 3 раза, заявки пошли с органики без вложений в рекламу.`,
  },
  {
    id: "siberia-legal",
    serviceId: "sites",
    title: "Siberia Legal",
    summary:
      "Юридической фирме нужно было выглядеть дорого в глазах клиентов → тёмный премиальный сайт с кейсами, командой и формой консультации.",
    tags: ["Next.js", "Framer Motion", "TypeScript"],
    accentIndex: 1,
    client: "Юридическая фирма «Siberia Legal»",
    year: 2026,
    stack: ["Next.js 15", "Framer Motion", "TypeScript"],
    metrics: [
      { label: "Выигранных дел", value: "300+" },
      { label: "Конверсия в консультацию", value: "5.1%" },
      { label: "Среднее время на сайте", value: "4.5 мин" },
      { label: "Страниц в индексе", value: "42" },
    ],
    result: "Премиальный дизайн вывел бренд на уровень топ-5 юридических компаний региона.",
    fullDescription: `Задача: юридической фирме нужен был сайт, который выглядит дорого и вызывает доверие у корпоративных клиентов. Старый сайт на конструкторе не конвертировал посетителей в заявки.

Что сделал: тёмный премиальный дизайн на Next.js с плавными анимациями Framer Motion, блок кейсов с реальными суммами выигранных дел, форма бесплатной консультации с мгновенным уведомлением в Telegram.

Результат: конверсия в консультацию выросла до 5.1%, среднее время на сайте — 4.5 минуты. Бренд теперь позиционируется на уровне топ-5 юридических компаний региона.`,
  },
  {
    id: "fitpulse-gym",
    serviceId: "sites",
    title: "FitPulse Gym",
    summary:
      "Фитнес-клубу нужно было продавать абонементы с сайта → промо-страница с анимированным расписанием и формой записи на пробную тренировку.",
    tags: ["Next.js", "GSAP ScrollTrigger", "Telegram API"],
    accentIndex: 2,
    client: "Фитнес-клуб «FitPulse Gym»",
    year: 2026,
    stack: ["Next.js 15", "GSAP ScrollTrigger", "Tailwind CSS", "Telegram API"],
    metrics: [
      { label: "Абонементов продано", value: "140+" },
      { label: "Звонков в колл-центр", value: "−60%" },
      { label: "Lighthouse", value: "98" },
      { label: "Слотов на пробную", value: "6" },
    ],
    result: "Абонементы продаются с сайта автоматически, колл-центр разгружен на 60%.",
    fullDescription: `Задача: фитнес-клубу нужен был сайт, который продаёт абонементы напрямую, без звонков в колл-центр. Нужно было показать расписание, тарифы и записать на пробную тренировку онлайн.

Что сделал: промо-страница с GSAP ScrollTrigger анимациями, живое расписание недели, калькулятор тарифов, форма записи на пробную с уведомлением администратору в Telegram. Сайт открывается за 0.6 сек.

Результат: продано 140+ абонементов с сайта, звонков в колл-центр стало на 60% меньше, осталось всего 6 слотов на ближайшую субботу.`,
  },
  {
    id: "aurora-realty",
    serviceId: "sites",
    title: "Aurora Realty",
    summary:
      "Агентству недвижимости нужен был каталог с фильтрами → сайт с подбором объектов, карточками ЖК и записью на показ в два клика.",
    tags: ["Next.js", "Server Actions", "PostgreSQL"],
    accentIndex: 3,
    client: "Агентство недвижимости «Aurora Realty»",
    year: 2026,
    stack: ["Next.js 15", "Server Actions", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Объектов в каталоге", value: "240" },
      { label: "Сделок в месяц", value: "34" },
      { label: "Время подбора объекта", value: "−70%" },
      { label: "Оформлений ипотеки", value: "12" },
    ],
    result: "Каталог с фильтрами и записью на показ ускорил закрытие сделок в 2 раза.",
    fullDescription: `Задача: агентству недвижимости нужен был каталог объектов с удобными фильтрами, чтобы клиенты могли подобрать квартиру онлайн и записаться на показ без звонков риелтору.

Что сделал: сайт на Next.js 15 с Server Actions и PostgreSQL, фильтрация по комнатам, площади, цене и району, карточки объектов с ценами и фото, кнопка записи на показ в два клика.

Результат: 240 объектов в каталоге, 34 сделки в месяц, время подбора объекта сократилось на 70%.`,
  },

  // ─── Веб-приложения ──────────────────────────────────────────────
  {
    id: "taskforge",
    serviceId: "webapps",
    title: "TaskForge",
    summary:
      "Команде нужен был единый таск-менеджер → приложение с досками, real-time обновлениями и комментариями; совещания сократились вдвое.",
    tags: ["Next.js", "WebSockets", "Prisma", "PostgreSQL"],
    accentIndex: 4,
  },
  {
    id: "stockeye",
    serviceId: "webapps",
    title: "StockEye",
    summary:
      "Склад залипал в Excel → дашборд аналитики продаж с графиками, сводками и экспортом отчётов в один клик.",
    tags: ["React", "Recharts", "Node.js", "Supabase"],
    accentIndex: 5,
  },
  {
    id: "bookshelf",
    serviceId: "webapps",
    title: "BookShelf",
    summary:
      "Коллекционеру нужна была каталогизация библиотеки на 1000+ томов → сервис со сканом ISBN, статистикой чтения и подборками.",
    tags: ["Next.js", "Supabase", "Framer Motion"],
    accentIndex: 6,
  },
  {
    id: "deepdesk",
    serviceId: "webapps",
    title: "DeepDesk",
    summary:
      "Отделу поддержки нужен был единый экран заявок → веб-приложение с приоритетами, SLA-таймерами и автовмаршрутизацией обращений.",
    tags: ["React", "TypeScript", "REST API", "Docker"],
    accentIndex: 7,
  },

  // ─── Приложения Android / iOS ────────────────────────────────────
  {
    id: "habitloop",
    serviceId: "mobile",
    title: "HabitLoop",
    summary:
      "Люди бросают привычки из-за скуки → трекер привычек с геймификацией: серии, уровни, награды. Удержание выше среднего по рынку.",
    tags: ["Kotlin", "Swift", "Room / Core Data"],
    accentIndex: 1,
  },
  {
    id: "delivery-now",
    serviceId: "mobile",
    title: "Delivery Now",
    summary:
      "Службе доставки нужен был контроль заказов → приложение с онлайн-отслеживанием курьера, чатом с водителем и рейтингом блюд.",
    tags: ["Flutter", "Firebase", "Maps SDK"],
    accentIndex: 3,
  },
  {
    id: "barberbook",
    serviceId: "mobile",
    title: "BarberBook",
    summary:
      "Барбершопу нужна была запись без бумажного журнала → приложение «к мастеру в два тапа» с напоминаниями и бонусом за отзыв.",
    tags: ["Kotlin", "Swift", "REST API"],
    accentIndex: 5,
  },
  {
    id: "foco-timer",
    serviceId: "mobile",
    title: "Foco Timer",
    summary:
      "Фрилансеры теряют фокус из-за телефона → минималистичный pomodoro-таймер с глубокой интеграцией часа и белым шумом вместо плейлистов.",
    tags: ["Swift", "Kotlin", "AV Foundation"],
    accentIndex: 6,
  },

  // ─── Оптимизация бизнеса ────────────────────────────────────────
  {
    id: "garageflow",
    serviceId: "bizops",
    title: "GarageFlow · Автосервисы",
    summary:
      "Сеть автосервисов тратила часы на сводные отчёты → автоматизация: отчёты собираются сами из CRM и приходят в Telegram; времени — минус 80%.",
    tags: ["Python", "Pandas", "Sheets API", "Telegram API"],
    accentIndex: 0,
  },
  {
    id: "pipe-connect",
    serviceId: "bizops",
    title: "PipeConnect · CRM ↔ мессенджеры",
    summary:
      "Отдел продаж терял заявки в переписках → интеграция CRM с мессенджерами: лид создаётся автоматически, менеджер видит переписку в сделке.",
    tags: ["Node.js", "Webhooks", "amoCRM", "WhatsApp API"],
    accentIndex: 2,
  },
  {
    id: "data-harvest",
    serviceId: "bizops",
    title: "DataHarvest · Парсинг",
    summary:
      "Агентству нужен был мониторинг конкурентов → парсер собирает цены и позиции 24/7, данные агрегируются в дашборд с ежедневными сводками.",
    tags: ["Python", "Playwright", "GitHub Actions", "Redis"],
    accentIndex: 4,
  },

  // ─── ТГ-боты ─────────────────────────────────────────────────────
  {
    id: "beautydesk-bot",
    serviceId: "bots",
    title: "BeautyDesk · запись",
    summary:
      "Администратор тонул в звонках → бот-приём заявок для салона beauty-услуг: клиент сам выбирает мастера и время, записи летят в календарь.",
    tags: ["aiogram 3", "PostgreSQL", "Calendar API"],
    accentIndex: 1,
  },
  {
    id: "salespulse-bot",
    serviceId: "bots",
    title: "SalesPulse · рассылки",
    summary:
      "Магазину нужно было возвращать клиентов → бот-рассыльщик с сегментацией аудитории по покупкам; доля повторных заказов выросла на 35%.",
    tags: ["aiogram 3", "Redis", "A/B-тесты"],
    accentIndex: 6,
  },
  {
    id: "supportmind-bot",
    serviceId: "bots",
    title: "SupportMind · поддержка",
    summary:
      "Саппорт тонул в типовых вопросах → бот-помощник с базой знаний: 70% обращений закрываются без человека, остальное уходит менеджеру.",
    tags: ["Python", "RAG", "Vector DB", "OpenAI API"],
    accentIndex: 7,
  },
];
