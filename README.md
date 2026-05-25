# Мария Иванова — лендинг фотографа

Статический лендинг (HTML + CSS + JS, без сборки). Жанры: свадебная, семейная, предметная съёмка.

## Запуск

Откройте `index.html` двойным кликом — этого достаточно. Для лучшей работы кэша/fetch можно поднять локальный сервер:

```
# Node
npx serve .

# Python
python -m http.server 8000
```

## Структура

```
index.html   — разметка, метаданные, JSON-LD (Person + Photograph)
styles.css   — монохромная палитра, Cormorant Garamond + Inter
script.js    — слайдер, lightbox, фильтры, lazy-load, форма
```

## Заглушки фото

Сейчас используется `picsum.photos` с фиксированными `seed` — каждый URL стабильно отдаёт одну и ту же картинку. Это надёжнее, чем случайные ссылки на Unsplash для прототипа.

### Как заменить на свои фото

1. **Hero-слайдер.** В `index.html` найдите блоки `<div class="hero__slide">` и поменяйте `src`/`srcset` на свои файлы. Картинки нужны минимум 1920×1280.
2. **Портфолио.** В `script.js`, массив `PORTFOLIO` — каждый объект описывает фото:
   ```js
   { seed: 'wed-1', cat: 'wedding', w: 1200, h: 1500, title: 'Аркадий и Полина' }
   ```
   Замените функцию `imgUrl()` на возврат пути к вашим файлам, например:
   ```js
   const imgUrl = (item, w) => `images/${item.seed}-${w}.webp`;
   ```
   И положите файлы в `images/` (по три ширины: 400/800/1200 — для srcset).
3. **About-портрет.** Блок `.about__photo img` — замените `src`/`srcset` на свой портрет.
4. **Instagram-сетка.** Шесть `.ig__cell img` внизу — замените на свежие квадратные кадры.

### Чтобы реально перейти на WebP + AVIF

Сложите изображения в трёх размерах и форматах и используйте `<picture>`:

```html
<picture>
  <source type="image/avif" srcset="images/wed-1-800.avif 800w, images/wed-1-1200.avif 1200w" sizes="...">
  <source type="image/webp" srcset="images/wed-1-800.webp 800w, images/wed-1-1200.webp 1200w" sizes="...">
  <img src="images/wed-1-800.jpg" alt="...">
</picture>
```

Конвертация (одной командой через `cwebp` / `avifenc` / `sharp-cli`):

```
npx sharp-cli -i ./src/wed-1.jpg -o ./images/wed-1-1200.webp --resize 1200 --format webp
```

## Технические детали

- **Палитра:** монохром (`#0a0a0a` / `#f6f4f1` / белый), цветной акцент `#c8a26a` только на CTA-кнопках и активных состояниях.
- **Шрифты:** Cormorant Garamond (300/400/500) для заголовков, Inter (300/400/500/600) для UI.
- **Hero-слайдер:** ручная навигация (точки + swipe). Автоплея нет — намеренно (раздражает, ломает доступность, мешает screen reader).
- **Lightbox:** клавиши ← → Esc, swipe на тач-устройствах, preload соседних фото.
- **Lazy-load:** `loading="lazy"` для всех фото портфолио, кроме первого (preload в `<head>`).
- **Fade-in:** через `IntersectionObserver`, отключается при `prefers-reduced-motion`.
- **Форма:** клиентская валидация, `input type="date"` с минимумом «сегодня». Реальную отправку — подключите fetch на свой backend, Telegram Bot API или FormSpree.
- **JSON-LD:** `Person` + `Photograph` для SEO/поисковых сниппетов.

## Что обязательно поменять перед публикацией

- Имя, контакты, адрес студии в `index.html` и в JSON-LD.
- URL соцсетей (`https://t.me/...`, `https://instagram.com/...`).
- `https://mariaivanova.example/#person` — на реальный домен.
- E-mail и телефон в секции контактов.
- Тарифы и сроки — под себя.
- Все тексты в About и FAQ — на свои.
- Заглушки фото — на свои файлы.
