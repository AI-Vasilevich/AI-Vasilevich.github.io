# NOVA Coffee — живая вёрстка кофейни (пример работы)

Демо для проекта №1 в портфолио — пример оформления услуги «Сайт под ключ» (Next.js + GSAP вариант, собранный на чистом стеке для мгновенного просмотра).

## Где живёт рабочая версия

Демо показывается **только в окне кейса**: страница `/projects/nova-coffee` встраивает его в iframe рамки браузера, прокрутка внутри окна. Отдельной полностекстовой страницы демо нет.

- Источник iframe: статическая копия `public/works/nova-coffee/` (Next.js отдаёт статику только из `public/`).
- Путь: `demoUrl` в `data/projects.ts` → `/works/nova-coffee/index.html` (используется только как src iframe, не для навигации).

После правок в этой папке обнови копию одной командой (из корня репозитория):

```powershell
Copy-Item "Works\Nova Coffe\index.html","Works\Nova Coffe\styles.css","Works\Nova Coffe\script.js" -Destination "public\works\nova-coffee" -Force
Copy-Item "Works\Nova Coffe\img" -Destination "public\works\nova-coffee" -Recurse -Force
```

Источником истины остаётся эта папка.

## Состав

- **`index.html` / `styles.css` / `script.js`** — одностраничный сайт кофеен NOVA Coffee.
- Внутри: прелоадер с чашкой, посимвольный заголовок, чашка с анимированным паром, меню с шестью позициями и ценами, счётчики, живые бейджи «открыто/закрыто до 23:00», модалка бронирования столика с валидацией и экраном успеха.

## Как посмотреть отдельно от сайта

Просто открыть `index.html` этой папки в браузере (без сборки и зависимостей) или `http://localhost:3000/works/nova-coffee/index.html` при запущенном dev-сервере.
