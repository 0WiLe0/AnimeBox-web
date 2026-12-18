# AnimeBox

Статический фронтенд аниме-сервиса: HTML, CSS, vanilla JS. Бэкенда нет — прогресс и оценки хранятся в `localStorage`.

## Запуск

```bash
npm install
npm start
```

Сайт: http://localhost:8080 (`index.html`).

Тесты: `npx playwright install chromium`, затем `npm test`.

## Ветки

| Ветка | Назначение |
|---|---|
| `main` | Текущая работа. Сюда коммитить. |
| `audit-responsive` | Архив: аудит, критические правки, адаптив. Не развивать. |

Старые ветки на GitHub (`Frontend_Side`, `backend`) — исходный прототип, не использовать.

## Страницы

`index` → `welcome` → `login` / `register` → `main` → `anime` → `player`, плюс `profile`.

Навигация собирается из `tools/nav.html`: `python tools/build-nav.py`.

## Документы

- [UX_STRUCTURE.md](UX_STRUCTURE.md) — структура редизайна
- [ROADMAP.md](ROADMAP.md) — что сделано и что дальше
- [AUDIT.md](AUDIT.md), [UX_AUDIT.md](UX_AUDIT.md), [RESPONSIVE_AUDIT.md](RESPONSIVE_AUDIT.md)
