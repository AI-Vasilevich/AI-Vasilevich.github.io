// Центральный конфиг сайта: имя, позиционирование, ключевые фразы.

export const SITE = {
  name: "Даниил Васильевич",
  nameLines: ["ДАНИИЛ", "ВАСИЛЬЕВИЧ"],
  initials: "ДТ",
  status: "ВАЙБКОДЕР • ИНЖЕНЕР • СОЗДАТЕЛЬ ЦИФРОВЫХ ПРОДУКТОВ",
  hook: "Делаю руками. Усиливаю нейросетями. Отвечаю за результат.",
  utp: "БАЗА + ИИ = РЕЗУЛЬТАТ, а не просто ИИ.",
  cta: "ОБСУДИТЬ ПРОЕКТ",
  footerTagline: "Сделано руками. Усилено нейросетями.",
  metaTitle: "Даниил Васильевич — вайбкодер, инженер цифровых продуктов",
  metaDescription:
    "Создаю сайты, веб- и мобильные приложения, ТГ-боты и автоматизации. Техническая база СибГУТИ + нейросети = результат, за который отвечаю лично.",
};

/** Общие подписи секций */
export const SECTIONS = {
  about: { id: "about", label: "МАНИФЕСТ" },
  why: { id: "why", label: "ПОЧЕМУ Я" },
  services: { id: "services", label: "УСЛУГИ" },
  portfolio: { id: "portfolio", label: "КЕЙСЫ" },
  process: { id: "process", label: "ПРОЦЕСС" },
  advantages: { id: "advantages", label: "ЧТО ТЫ ПОЛУЧАЕШЬ" },
  reviews: { id: "reviews", label: "ОТЗЫВЫ" },
  faq: { id: "faq", label: "ВОПРОСЫ" },
  contacts: { id: "contacts", label: "КОНТАКТЫ" },
} as const;
