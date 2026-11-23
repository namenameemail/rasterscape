# 02. Мёртвые файлы убрать из проверки

**Статус: закрыт** (2026-11-20).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

224 ошибок в 13 файлах. Чаще всего: имени нет в области видимости (41), неиспользуемый импорт или переменная (39), параметр без типа (33), этим значением нельзя индексировать объект (26).

Эти файлы шумят в typecheck, но чинить их по ошибке значит типизировать то, что уже решено убрать или починить в другом пункте.

- `App.test.tsx` забирал пункт 2. Пункт закрыт: тесты в `src/utils/path.test.ts`, текст убран из списка.
- `src/components/Area/Draw` забирает [пункт 5](../05-old-draw/README.md): живое рисование идёт через `PatternToolService`. Папка удалена 23 ноября 2026.
- `src/Day9` и `EmccVideoModule_deprecated` забирает [пункт 8](../08-dead-deps/README.md). Обе папки удалены 23 ноября 2026.

| Ошибок | Файл |
|-------:|------|
| 41 | `src/App.test.tsx` |
| 35 | `src/Day9/as/index.as.ts` |
| 27 | `src/store/patterns/_service/patternServices/PatternVideoService/EmccVideoModule_deprecated/EmccVideoModule.ts` |
| 25 | `src/components/Area/Draw/tools/lineTrailingPattern.tsx` |
| 24 | `src/components/Area/Draw/tools/lineSolidPattern.tsx` |
| 21 | `src/components/Area/Draw/tools/lineSolid.tsx` |
| 14 | `src/components/Area/Draw/tools/cursors.tsx` |
| 13 | `src/components/Area/Draw/tools/brushPattern.tsx` |
| 12 | `src/components/Area/Draw/tools/brushSelect.tsx` |
| 4 | `src/components/Area/Draw/tools/brushForm.tsx` |
| 3 | `src/Day9/Day9.tsx` |
| 3 | `src/components/Area/Draw/index.tsx` |
| 2 | `src/components/Area/Draw/tools/types.ts` |

## Сделать

1. Типы в этих файлах не ставить.
2. Пока пункты 2, 5 и 8 не удалили файлы, прописать пути в `exclude` у `tsconfig.app.json`.
3. Когда файлы исчезнут из `src`, строки `exclude` убрать.

`exclude` пуст: `src/Day9` и `EmccVideoModule_deprecated` удалены 23 ноября 2026. Семь `Area/Draw/tools/*.tsx` удалены 23 ноября 2026 вместе с папкой `tools`. `App.test.tsx` из проверки убран 23 ноября 2026: тесты переехали в `src/utils/path.test.ts`. Из `App.tsx` убран импорт `Day9`: на экран он не попадал, без этого `exclude` папку не отпускает.

`Area/index.tsx` рисует `Draw`. `Draw/index.tsx` импортирует `tools/types.ts`. Эти два файла проверка тянет вместе с областью. 23 ноября 2026 в них убраны пять неиспользуемых имён, прогон на них молчит. `exclude` на них не ставился. Оболочку по-прежнему снимает пункт 5.

## Готово когда

`tsc -p tsconfig.app.json --noEmit` больше не пропускает `EmccVideoModule_deprecated`: папка удалена 23 ноября 2026. `Day9`, `App.test.tsx` и `tools/*.tsx` к этому моменту удалены или вынесены. Кисть и линия на мониторе идут через `CanvasEventsService`. Оболочка `Draw` снята 23 ноября 2026.
