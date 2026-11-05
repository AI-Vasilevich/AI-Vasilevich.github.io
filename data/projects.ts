// Кейсы портфолио. Сами проекты вымышленные, но реалистичные.
// accentIndex — индекс градиентной палитры из lib/gradients.ts (0..7).

import type { ServiceId } from "./services";

export interface Project {
  id: string;
  serviceId: ServiceId;
  title: string;
  /** Формат: задача → решение */
  summary: string;
  tags: string[];
  accentIndex: number;
}

export const PROJECTS: Project[] = [
  // ─── Сайты под ключ ──────────────────────────────────────────────
  {
    id: "nova-coffee",
    serviceId: "sites",
    title: "NOVA Coffee",
    summary:
      "Сети кофеен нужен был единый витринный сайт → сделал лендинг с онлайн-меню, картой точек и бронью столиков; заявки пошли с органики.",
    tags: ["Next.js", "GSAP", "Tailwind", "Maps API"],
    accentIndex: 0,
  },
  {
    id: "siberia-legal",
    serviceId: "sites",
    title: "Siberia Legal",
    summary:
      "Юридической фирме нужно было выглядеть дорого в глазах клиентов → тёмный премиальный сайт с кейсами, командой и формой консультации.",
    tags: ["Next.js", "Framer Motion", "TypeScript"],
    accentIndex: 1,
  },
  {
    id: "fitpulse-gym",
    serviceId: "sites",
    title: "FitPulse Gym",
    summary:
      "Фитнес-клубу нужно было продавать абонементы с сайта → промо-страница с анимированным расписанием и формой записи на пробную тренировку.",
    tags: ["Next.js", "GSAP ScrollTrigger", "Telegram API"],
    accentIndex: 2,
  },
  {
    id: "aurora-realty",
    serviceId: "sites",
    title: "Aurora Realty",
    summary:
      "Агентству недвижимости нужен был каталог с фильтрами → сайт с подбором объектов, карточками ЖК и записью на показ в два клика.",
    tags: ["Next.js", "Server Actions", "PostgreSQL"],
    accentIndex: 3,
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
