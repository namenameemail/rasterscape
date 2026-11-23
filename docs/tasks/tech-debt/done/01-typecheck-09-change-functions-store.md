# 09. Функции изменения в сторе

**Статус: закрыт** (2026-11-21).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

114 ошибок в 10 файлах. Чаще всего: поле в аргументе без типа (52), параметр без типа (26), неиспользуемый импорт или переменная (21), значение может быть пустым (6).

Расчёт fxy, волны и глубины. В `fxy.ts` и `_helpers.ts` аргументы разобраны по полям без типа. Две ошибки `redux-actions` закрывает [01](01-typecheck-01-module-types.md).

| Ошибок | Файл |
|-------:|------|
| 44 | `src/store/changeFunctions/functions/fxy.ts` |
| 23 | `src/store/changeFunctions/functions/_helpers.ts` |
| 14 | `src/store/changeFunctions/functions/depth.ts` |
| 13 | `src/store/changeFunctions/functions/wave.ts` |
| 6 | `src/store/changeFunctions/actions.ts` |
| 6 | `src/store/changeFunctions/factory.ts` |
| 3 | `src/store/changeFunctions/reducer.ts` |
| 3 | `src/store/changeFunctions/selectors.ts` |
| 1 | `src/store/changeFunctions/helpers.ts` |
| 1 | `src/store/changeFunctions/types.ts` |

## Сделать

Вход функции подписан: параметры, диапазон, стартовое значение, время, позиция. `fxy`, `wave`, `depth` и помощники его принимают. `actions` и `factory` тоже. `as` нет.

Формулы синуса, пилы, шума, параболоида, sq и sis2 те же, пока параметры на месте. Чужой или пустой объект не считается: число не выдаётся.

## Готово когда

`tsc` молчит на `src/store/changeFunctions`. Ползунок, который крутится такой функцией, даёт прежнее число.
