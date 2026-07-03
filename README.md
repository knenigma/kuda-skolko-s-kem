# Куда, сколько и с кем?

> Найди простой план на сегодня.

MVP веб-приложения (mobile-first) по [PRD](./PRD%20приложение.txt): по анкете (город, настроение,
энергия, время, бюджет, формат, помещение/улица) генерируются 3 плана на день/вечер. Вся логика —
rule-based на статических данных, без бэкенда, авторизации и AI API. Сохранённые планы хранятся в
`localStorage` браузера.

## Стек

Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn-стиль UI-компоненты (написаны вручную,
без CLI) · без базы данных.

## Структура проекта

```
app/                 страницы (App Router): /, /quiz, /results, /saved, /about
components/          переиспользуемые React-компоненты
components/ui/       низкоуровневые UI-примитивы (Button, Card, Badge, Progress)
lib/types.ts         все TypeScript-типы предметной области
lib/data/            справочники: активности, ориентиры по городам, 24 шаблона планов, опции анкеты
lib/recommendation/  rule-based движок рекомендаций (UserPreferences → Plan[])
lib/storage/         обёртки над sessionStorage/localStorage
```

Бизнес-логика (`lib/recommendation/engine.ts`) не зависит от React и DOM — работает только с
данными, поэтому в будущем её можно заменить вызовом AI API, не переписывая UI.

## Запуск локально

Требуется Node.js 18.18+ (рекомендуется LTS 20.x) и npm.

```bash
npm install
npm run dev
```

Приложение будет доступно на [http://localhost:3000](http://localhost:3000).

## Продакшн-сборка

```bash
npm run build
npm run start
```

## Деплой на Vercel

Проще всего — импортировать репозиторий на [vercel.com/new](https://vercel.com/new):
Framework Preset определится автоматически как **Next.js**, переменные окружения не нужны.

Через CLI:

```bash
npm install -g vercel
vercel
```

## Известные ограничения MVP

- Названия мест — общие городские ориентиры и предположения, а не проверенные в реальном времени
  данные (часы работы, наличие мест и т.п. не гарантируются).
- Все данные хранятся только в браузере пользователя (sessionStorage/localStorage), без синхронизации
  между устройствами.
