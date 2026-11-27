# Мёртвые зависимости и папки

Пункт закрыт, запись в [оглавлении техдолга](../../README.md#закрыто).

Пакеты без импорта удалены. Папок `src/Day9`, `EmccVideoModule_deprecated` и `src/store/rooms` нет.

Комната паттерна — другой код: экран `Pattern/Room` и `src/store/patterns/room`. Её не удалять.

Версии `i18next` и `react-i18next` здесь не сводить. Это отдельный заход, когда трогаешь переводы.

## Словарь

| В тексте | В коде |
|----------|--------|
| четыре пакета | `p5`, `style-loader`, `url-loader`, `redux-logger` |
| опыт Day9 | `src/Day9` |
| старый видеомодуль | `PatternVideoService/EmccVideoModule_deprecated` |
| список комнат | `src/store/rooms`, сокет на `localhost:3000` |
| комната паттерна | `src/store/patterns/room`, экран `Pattern/Room` |

## Порядок

1. [01](done/01-packages.md) — **закрыт**. Четыре пакета.
2. [02](done/02-day9.md) — **закрыт**. Опыт Day9.
3. [03](done/03-emcc.md) — **закрыт**. Старый видеомодуль.
4. [04](done/04-rooms.md) — **закрыт**. Список комнат.
5. [05](done/05-more-packages.md) — **закрыт**. Ещё пакеты без импорта.

## Задачи

| # | Задача | Что сделать |
|---|--------|-------------|
| 01 | [Четыре пакета](done/01-packages.md) | **закрыт** — `p5`, `style-loader`, `url-loader`, `redux-logger` удалены |
| 02 | [Опыт Day9](done/02-day9.md) | **закрыт** — папка `src/Day9` удалена |
| 03 | [Старый видеомодуль](done/03-emcc.md) | **закрыт** — папка удалена, живое видео на `ShaderVideoModule` |
| 04 | [Список комнат](done/04-rooms.md) | **закрыт** — клиента списка нет, комната паттерна на месте |
| 05 | [Ещё пакеты без импорта](done/05-more-packages.md) | **закрыт** — `clipboard`, `react-hot-keys`, `@reduxjs/toolkit`, `reduce-reducers` |
