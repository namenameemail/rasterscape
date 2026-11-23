# 23. Повтор по плоской сетке

Группа из [оглавления typecheck](README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

64 ошибок в 3 файлах. Чаще всего: значение может быть пустым (30), параметр без типа (11), неиспользуемый импорт или переменная (7), индекс не сходится с типом объекта (6).

`FlatGridPrimary`, `FlatGridSecondary` и панель `RepeatingControls`. Та же пустая точка, что у сетки Безье, только на прямой сетке. SVG-копия повторов в [24](24-repeat-svg-copies.md).

| Ошибок | Файл |
|-------:|------|
| 39 | `src/components/Pattern/Repeating/FlatGrid/FlatGridPrimary.tsx` |
| 20 | `src/components/Pattern/Repeating/FlatGrid/FlatGridSecondary.tsx` |
| 5 | `src/components/Pattern/Repeating/RepeatingControls.tsx` |

## Сделать

1. Тип ячейки взять тот, что уже получился у сетки Безье в [22](../done/01-typecheck-22-repeat-bezier.md), если он общий. Иначе завести свой рядом с плоской сеткой.
2. В `FlatGridPrimary` не читать ячейку, которой нет.
3. Панель `RepeatingControls` — только её короткие ошибки, пороги повтора не менять.

## Готово когда

`tsc` молчит на этих трёх файлах. Плоская сетка двигает копии как раньше.
