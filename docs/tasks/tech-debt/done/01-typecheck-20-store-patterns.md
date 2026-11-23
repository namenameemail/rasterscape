# 20. Остальные экшены паттерна

**Статус: закрыт** (2026-11-23).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

131 ошибок в 30 файлах. Чаще всего: неиспользуемый импорт или переменная (44), параметр без типа (43), значение может быть пустым (13), в функцию пришёл не тот тип (9).

Экшены и хелперы паттерна, которые не вошли в видео, комнату, выделение, функции изменения и инструменты. Крупные файлы: `pattern/actions.ts`, `patterns/helpers.ts`, `patterns/actions.ts`. Три ошибки модуля закрывает [01](01-typecheck-01-module-types.md).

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

В этих файлах было 131 ошибка, снимок тоже 131. Прогон был 669, стал 536. `tsc` молчит на каждом файле из таблицы. Ширину и историю кадра в браузере не проверял. Картинку не переносил: в стейте размер, пиксели в буфере. Пустой store по-прежнему `null`.

Где пропуск вместо падения:
- нет конфига при создании — паттерн 400×400, флаги пустые
- нет флага маски — маска выключена
- нет конфига в правке — конфиг не пишется
- нет маски в стейте — параметры маски не пишутся
- нет флага инверсии — инверсия выключена
- нет импорта — параметры загрузки не пишутся
- нет холста — png не скачивается
- нет картинки — блюр не пишется
- нет истории или кадра — откат не идёт, размер паттерна не меняется
- нет списка паттернов — замена не пишется, остаётся прежний список
- нет id у экшена слайса — паттерн не меняется
- нет точек кривой Безье — одна точка
- форма кисти читается из `paramsByType`. Эти методы пока никто не вызывает

## Готово когда

`tsc` молчит на этих файлах. Смена ширины паттерна и история кадра на месте.
