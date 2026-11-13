// Контакты — единственное место правки, дальше они подтягиваются по всему сайту.

export const CONTACTS = {
  telegram: {
    label: "Telegram",
    handle: "@Player_42NK",
    url: "https://t.me/Player_42NK",
  },
  max: {
    label: "MAX",
    handle: "@Player_42NK",
    url: "https://max.ru/u/f9LHodD0cOIBHZnJs1_y_YeHvo6xsSSpZ0gmbbQobQUsXBWdLb5rkonkbI4",
  },
  phone: {
    label: "Телефон",
    handle: "+7 (905) 958-87-46",
    url: "tel:+79059588746",
  },
} as const;

/** Основная кнопка продаж — «НАПИСАТЬ В ТЕЛЕГРАМ» */
export const PRIMARY_CTA = {
  label: "НАПИСАТЬ В ТЕЛЕГРАМ",
  url: CONTACTS.telegram.url,
};
