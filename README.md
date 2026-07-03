# Dmitrii Barabanov — Portfolio

Мини-портфолио на Next.js 14 (App Router), сверстанное в духе референса
mishanaer.com, но со своей визуальной идеей: тёмный фон, тёплый
акцент, серифный дисплейный шрифт + моно-таймкоды в стиле видеоредактора
(намёк на профессию — motion/VFX).

## Запуск локально

```bash
npm install
npm run dev
```

Открой http://localhost:3000

## Деплой на Vercel

```bash
npm install -g vercel
vercel
```

Или через сайт vercel.com → Import Project → выбрать эту папку/репозиторий.
Всё соберётся автоматически, доп. настройки не нужны.

## Что стоит поправить перед публикацией

- `app/page.tsx`:
  - блок `SOCIALS` — вставь реальные ссылки на Instagram/Telegram/Vimeo и почту
  - блок `REEL` — замени 4 карточки на свои реальные проекты (`href` на
    YouTube/Vimeo, `title`, `tag`, `duration`)
  - кнопка Contact и футер — сейчас ведут на `mailto:hello@example.com`
- `public/avatar.jpg` — можно заменить на другое фото того же кадрирования
  (квадрат ~1:1, лицо в центре)
- `app/layout.tsx` — метатеги `title`/`description` для SEO и превью в соцсетях

## Структура

```
app/
  layout.tsx      — шрифты (self-hosted, без обращений к Google Fonts) + метатеги
  page.tsx         — вся страница: hero, reel, footer
  globals.css      — дизайн-токены и стили
public/
  avatar.jpg       — фото
```
