# 16. Комната

**Статус: закрыт** (2026-11-23).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

136 ошибок в 17 файлах. Чаще всего: неиспользуемый импорт или переменная (29), параметр без типа (21), такого поля нет (21), в переменную кладётся не тот тип (15).

Чат и сообщения комнаты на экране и экшены комнаты в сторе. В экшен приходит не тот тип, у части полей значение может быть пустым. Две ошибки модуля закрывает [01](../done/01-typecheck-01-module-types.md). Клиент списка комнат на localhost сюда не входил. Его снял [пункт 8](../08-dead-deps/README.md). Здесь только типы комнаты паттерна.

| Ошибок | Файл |
|-------:|------|
| 20 | `src/store/patterns/room/actions.ts` |
| 20 | `src/store/patterns/room/reducers.ts` |
| 15 | `src/components/Pattern/Room/messages/ChannelData.tsx` |
| 12 | `src/components/Pattern/Room/RoomControls.tsx` |
| 12 | `src/components/Pattern/Room/messages/ChannelPublicData.tsx` |
| 11 | `src/components/Pattern/Room/Chat.tsx` |
| 11 | `src/store/patterns/room/service.ts` |
| 9 | `src/store/patterns/room/helpers.ts` |
| 5 | `src/components/Pattern/Room/messages/helpers.tsx` |
| 4 | `src/components/Pattern/Room/messages/ChannelScoresTable.tsx` |
| 4 | `src/components/Pattern/Room/messages/SignScoresTable.tsx` |
| 3 | `src/components/Pattern/Room/messages/Help.tsx` |
| 3 | `src/components/Pattern/Room/messages/index.tsx` |
| 3 | `src/store/patterns/room/types.ts` |
| 2 | `src/store/rooms/reducer.ts` |
| 1 | `src/components/Pattern/Room/messages/Link.tsx` |
| 1 | `src/components/Pattern/Room/messages/UCImageSent.tsx` |

## Сделать

В папках комнаты было 132 ошибки (снимок писал 136). Прогон был 1161, стал 1023. `tsc` молчит на `Pattern/Room`, `store/patterns/room` и `store/rooms`. Список сообщений в браузере не открывал.

Выход из комнаты по-прежнему пишет `value: null`. Текст сообщений не менял.

Где пропуск вместо падения:
- нет комнаты в паттерне — экшен не пишет стейт
- нет списка сообщений — непрочитанное не сбрасывается
- нет данных канала, таблицы, справки или ключа перевода — это сообщение не рисуется
- нет сокета — сообщение не уходит и поле не очищается
- слишком большая картинка — поле очищается
- нет картинки на холсте — текст уходит без кадра. Отдельная отправка кадра тоже берёт холст: поля `current` в стейте уже нет, раньше вызов падал
- нет id сокета — команда ящика не уходит, флаг в стейте пишется
- кривой список комнат не записывается, остаётся прежний
- нет левой части подписи — в строку попадает только текст

## Готово когда

`tsc` молчит на `Pattern/Room`, `store/patterns/room` и `store/rooms`. Список сообщений открывается.
