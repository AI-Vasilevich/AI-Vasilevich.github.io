// TODO: ЗАМЕНИ ПЛЕЙСХОЛДЕРЫ НА РЕАЛЬНЫЕ КОНТАКТЫ — только этот файл, дальше они подтянутся по всему сайту.

export const CONTACTS = {
  telegram: {
    label: "Telegram",
    handle: "@PLACEHOLDER",
    url: "https://t.me/PLACEHOLDER",
  },
  max: {
    label: "MAX",
    handle: "PLACEHOLDER",
    url: "https://max.ru/PLACEHOLDER",
  },
  phone: {
    label: "Телефон",
    handle: "+7 (___) ___-__-__",
    url: "tel:+70000000000",
  },
} as const;

/** Основная кнопка продаж — «НАПИСАТЬ В ТЕЛЕГРАМ» */
export const PRIMARY_CTA = {
  label: "НАПИСАТЬ В ТЕЛЕГРАМ",
  url: CONTACTS.telegram.url,
};
