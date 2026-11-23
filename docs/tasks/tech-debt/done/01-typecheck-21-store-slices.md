# 21. Мелкие срезы стора и вход

**Статус: закрыт** (2026-11-23).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

143 ошибок в 39 файлах. Чаще всего: параметр без типа (73), неиспользуемый импорт или переменная (28), у модуля нет файла типов (19), индекс не сходится с типом объекта (7).

Маленькие срезы (`brush`, `line`, `tool`, `color`, `hotkeys`, `language`, `position`, `changing`), проекты, `projectAutosave`, `main.tsx`. 19 ошибок из 143 — нет типов у `redux-actions` и соседей, их снимает [01](01-typecheck-01-module-types.md) и в файлах не дублировать. Оставшееся — параметры экшенов без типа.

| Ошибок | Файл |
|-------:|------|
| 14 | `src/store/projects/actions.ts` |
| 10 | `src/store/changing/actions.ts` |
| 10 | `src/store/position/index.ts` |
| 8 | `src/store/projects/reducer.ts` |
| 7 | `src/store/activePattern/index.ts` |
| 7 | `src/store/changingValues/actions.ts` |
| 7 | `src/store/hotkeys/reducer.ts` |
| 6 | `src/store/brush/helpers.ts` |
| 6 | `src/store/index.ts` |
| 5 | `src/storage/projectAutosave.ts` |
| 5 | `src/store/change/reducer.ts` |
| 5 | `src/store/fullscreen/index.ts` |
| 5 | `src/store/language/index.ts` |
| 5 | `src/store/tool/selectors.ts` |
| 4 | `src/main.tsx` |
| 4 | `src/store/language/helpers.ts` |
| 4 | `src/store/tool/actions.ts` |
| 3 | `src/store/hotkeys/label-formatters.ts` |
| 2 | `src/store/brush/actions.ts` |
| 2 | `src/store/changing/reducer.ts` |
| 2 | `src/store/changingValues/reducer.ts` |
| 2 | `src/store/color/helpers.ts` |
| 2 | `src/store/color/selectors.ts` |
| 2 | `src/store/line/actions.ts` |
| 2 | `src/store/tutorial/index.ts` |
| 1 | `src/App.tsx` |
| 1 | `src/store/brush/reducer.ts` |
| 1 | `src/store/changeFunctionsHighlights/index.ts` |
| 1 | `src/store/color/reducer.ts` |
| 1 | `src/store/color/types.ts` |
| 1 | `src/store/compositeOperations/index.ts` |
| 1 | `src/store/dependencies/index.ts` |
| 1 | `src/store/line/helpers.ts` |
| 1 | `src/store/line/reducer.ts` |
| 1 | `src/store/optimization/index.ts` |
| 1 | `src/store/projects/hydrateEditor.ts` |
| 1 | `src/store/test/index.ts` |
| 1 | `src/store/tool/reducer.ts` |
| 1 | `src/store/tool/types.ts` |

## Сделать

В этих файлах было 135 ошибок (снимок писал 143). Прогон был 536, стал 401. `tsc` молчит на каждом файле из таблицы. Автосейв и старт приложения в браузере не проверял.

Где пропуск вместо падения:
- нет `#root` — приложение не монтируется
- нет поля в экшене среза — этот срез не меняется
- нет id позиции — это значение функции изменения не двигается
- нет координаты — в функцию изменения уходит 0
- нет имени подсветки — подсветка гаснет
- нет паттерна у кисти — в выборе пусто, штамп не рисуется
- нет паттерна у линии — линия паттерном не рисуется
- нет данных подписи хоткея — в подписи только текст. Нет типа кнопки — ставится button, нет списка данных — пустой список
- пустой список зависимости — ключ стирается
- нет записи в списке изменений — активность не пишется. Нет диапазона — значение не пишется

## Готово когда

`tsc` молчит на этих файлах. Автосейв проекта и старт приложения живы.
