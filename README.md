# Даниил Васильевич — сайт-портфолио «вайбкодера»

Тёмный кинематографичный одностраничник: Next.js (App Router) + TypeScript + Tailwind CSS v4 + GSAP ScrollTrigger + Framer Motion + Lenis.

## Что внутри

- **Прелоадер** — счётчик 0→100%, «ЗАГРУЖАЮ ВАЙБ...», шторка вверх.
- **Hero** — гигантское имя посимвольно, canvas-поле золотых частиц, реагирующих на курсор, параллакс.
- **Бегущие строки** — услуги под hero и стек технологий перед футером.
- **Манифест** — построчный reveal, 4 анимированных счётчика, фото-заглушка с глитчем.
- **«Почему я»** — противопоставление «просто нейросеть» vs «Даниил + нейросеть» (золото/свечение).
- **Услуги** — 5 tilt-карточек + карточка-CTA; клик открывает модалку с кейсами услуги.
- **Кейсы** — 18 карточек в группах по услугам; генеративные градиент-плейсхолдеры; hover-превью следует за курсором; клик — модалка кейса.
- **Процесс** — 4 шага с линией прогресса (scrub).
- **Что получаешь / Отзывы / FAQ** — аккордеон, горизонтальная лента отзывов.
- **Футер** — «ДАВАЙ СДЕЛАЕМ», магнитные кнопки контактов.
- Плюс: кастомный курсор, магнитные кнопки, noise-оверлей, кнопка «наверх», пасхалка в консоли (ASCII-арт + контакты).

## Как запускать

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit

# Статическая сборка для GitHub Pages (user site) — сайт в корне, пишется в out/
npm run build
npm run preview    # http://localhost:4173/ — эмуляция GitHub Pages

# Опционально: эмуляция project site под /<repo>/
NEXT_PUBLIC_BASE_PATH=/PortFolio npm run build
PREVIEW_BASE_PATH=/PortFolio npm run preview  # http://localhost:4173/PortFolio/
```

В PowerShell: `$env:NEXT_PUBLIC_BASE_PATH="/PortFolio"; npm run build`.
`npm run build` — это `next build` с `output: "export"`: сервер не нужен,
`next start` не используется.

## Деплой на GitHub Pages

- Репозиторий: `https://github.com/AI-Vasilevich/AI-Vasilevich.github.io`
  (user site; переименован из `PortFolio`, аккаунт — из `volkkodav905`)
- Сайт: `https://ai-vasilevich.github.io/` — корень, без `basePath`;
  project-site путь `/PortFolio/` после переименования не существует
- Ветка деплоя: `mobile-adaptation` (push + ручной `workflow_dispatch`).
- Workflow: `.github/workflows/deploy.yml` — `configure-pages` для user site
  отдаёт пустой `base_path`, сборка идёт с корневым `NEXT_PUBLIC_BASE_PATH`,
  артефакт `out/` уходит в Pages.
- Перед первым деплоем включи **Settings → Pages → Source: GitHub Actions**.
  Без этого шаг `configure-pages` падает с ошибкой «Get Pages site failed».
- В **Settings → Environments → github-pages → Deployment branches and tags**
  добавь правило для `mobile-adaptation`: по умолчанию там разрешена только
  `main`, и `deploy`-job падает без шагов (ветка не допущена к окружению).
- Демо лежат в `public/works/<slug>/index.html` и попадают в `out/works/...`.
  На Pages голый `/works/<slug>` редиректит на `/works/<slug>/` (directory
  index) — это ожидаемая особенность хостинга; в `next dev` он по-прежнему 404.

## Где менять контент (без правки компонентов)

| Что | Файл |
| --- | --- |
| **Контакты (плейсхолдеры — заменить тут)** | `config/contacts.ts` |
| Имя, статусы, фразы, метаданные | `config/site.ts` |
| Услуги (5 карточек) | `data/services.ts` |
| Кейсы (18 карточек: задача → решение, теги) | `data/projects.ts` |
| Отзывы | `data/reviews.ts` |
| FAQ | `data/faq.ts` |
| Процесс (4 шага) | `data/process.ts` |
| Условия «Что ты получаешь» | `data/advantages.ts` |
| Манифест и счётчики | `data/manifest.ts` |
| Блок «Просто нейросеть vs Я» | `data/comparison.ts` |
| Бегущая строка технологий | `data/tech.ts` |
| Палитра градиент-заглушек | `lib/gradients.ts` |

## Контакты (заполнены)

- Telegram: `@Player_42NK`
- MAX: профиль по ссылке (`config/contacts.ts`)
- Телефон: `+7 (905) 958-87-46`
- Все три живут в `config/contacts.ts` — правки только там.
- Фото: заглушка «ФОТО СКОРО» в `components/ManifestSection.tsx` — вставь `<Image>` вместо блока-заглушки, когда будет фото.

## TODO / задел на будущее

- [ ] **Звук при кликах** (лёгкий клик, переключатель вкл/выкл, по умолчанию выключен) — заложено, не реализовано.
- [ ] Заменить демо-проекты на реальные кейсы по мере их появления (`data/projects.ts`).

## Технические заметки

- Анимации — только `transform`/`opacity`; все GSAP-контексты и слушатели чистятся в `useEffect`-cleanup.
- На мобильных отключены: canvas-частицы активнее дрейфуют без мыши, hover-эффекты и превью-курсор — только на `hover: hover`.
- Плавный скролл — Lenis, синхронизирован с ScrollTrigger через `gsap.ticker`.
- Reduced motion уважается: прелоадер ускоряется, marquee и глитч отключаются через CSS.
- Шрифты — Google Fonts (Unbounded / Manrope / JetBrains Mono), подключаются в `app/layout.tsx`.
