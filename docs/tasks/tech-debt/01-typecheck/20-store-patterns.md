# 20. Остальные экшены паттерна

Группа из [оглавления typecheck](README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

131 ошибок в 30 файлах. Чаще всего: неиспользуемый импорт или переменная (44), параметр без типа (43), значение может быть пустым (13), в функцию пришёл не тот тип (9).

Экшены и хелперы паттерна, которые не вошли в видео, комнату, выделение, функции изменения и инструменты. Крупные файлы: `pattern/actions.ts`, `patterns/helpers.ts`, `patterns/actions.ts`. Три ошибки модуля закрывает [01](../done/01-typecheck-01-module-types.md).

| Ошибок | Файл |
|-------:|------|
| 22 | `src/store/patterns/pattern/actions.ts` |
| 18 | `src/store/patterns/helpers.ts` |
| 15 | `src/store/patterns/actions.ts` |
| 11 | `src/store/patterns/platformer/actions.ts` |
| 9 | `src/store/patterns/mask/actions.ts` |
| 6 | `src/store/patterns/repeating/helpers.ts` |
| 5 | `src/store/patterns/history/actions.ts` |
| 5 | `src/store/patterns/import/actions.ts` |
| 4 | `src/store/patterns/_service/patternServices/PatternStoreService.ts` |
| 4 | `src/store/patterns/demonstration/actions.ts` |
| 4 | `src/store/patterns/history/helpers.ts` |
| 4 | `src/store/patterns/mask/reducers.ts` |
| 3 | `src/store/patterns/blur/actions.ts` |
| 2 | `src/store/patterns/history/reducers.ts` |
| 2 | `src/store/patterns/import/reducers.ts` |
| 2 | `src/store/patterns/reducer.ts` |
| 2 | `src/store/patterns/selectors.ts` |
| 1 | `src/store/patterns/_service/index.ts` |
| 1 | `src/store/patterns/_service/patternServices/PatternPlatformerService/index.ts` |
| 1 | `src/store/patterns/_service/patternServices/PatternPreviewService.ts` |
| 1 | `src/store/patterns/demonstration/reducers.ts` |
| 1 | `src/store/patterns/mask/helpers.ts` |
| 1 | `src/store/patterns/mask/types.ts` |
| 1 | `src/store/patterns/pattern/helpers.ts` |
| 1 | `src/store/patterns/pattern/reducers.ts` |
| 1 | `src/store/patterns/pattern/types.ts` |
| 1 | `src/store/patterns/repeating/actions.ts` |
| 1 | `src/store/patterns/repeating/helpers.test.ts` |
| 1 | `src/store/patterns/rotating/actions.ts` |
| 1 | `src/store/patterns/store/helpers.ts` |

## Сделать

1. Payload в `pattern/actions`, `patterns/actions`, `mask`, `history`, `import`, `platformer`.
2. `helpers.ts` — функции, которые собирают стейт паттерна, без `any` на аргументе.
3. Файлы с одной ошибкой в конце таблицы закрыть тем же приёмом, не откладывать.
4. Где лежит картинка, не переносить: в стейте по-прежнему размер, пиксели в буфере.

## Готово когда

`tsc` молчит на этих файлах. Смена ширины паттерна и история кадра на месте.
